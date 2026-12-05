import { beforeEach, describe, expect, it, vi } from "vitest";
import { handleTriageRequest } from "../triage-controller";
import { resetOpenAIClientCache } from "../openai-client";
import type { TriageResult } from "../schema";
import type { OpenAIChatClient } from "../openai-client";

function jsonRequest(body: unknown): Request {
  return new Request("http://localhost/api/support/triage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

function mockClientReturning(payload: TriageResult | string): OpenAIChatClient {
  const content = typeof payload === "string" ? payload : JSON.stringify(payload);
  return {
    chat: {
      completions: {
        create: vi.fn().mockResolvedValue({
          choices: [{ message: { content } }],
        }),
      },
    },
  } as unknown as OpenAIChatClient;
}

function mockClientRejecting(error: unknown): OpenAIChatClient {
  return {
    chat: {
      completions: {
        create: vi.fn().mockRejectedValue(error),
      },
    },
  } as unknown as OpenAIChatClient;
}

beforeEach(() => {
  resetOpenAIClientCache();
  vi.unstubAllEnvs();
  process.env.OPENAI_API_KEY = "test-key";
});

describe("POST /api/support/triage", () => {
  it("classifies billing issues", async () => {
    const client = mockClientReturning({
      intent: "billing",
      urgency: "high",
      summary: "Customer was charged twice for their subscription.",
      suggested_action:
        "Escalate the case to the billing team and investigate the duplicate charge.",
    });

    const res = await handleTriageRequest(
      jsonRequest({ message: "I was charged twice for my subscription last month!" }),
      { client },
    );
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.intent).toBe("billing");
    expect(body.urgency).toBe("high");
    expect(body.summary).toContain("charged twice");
    expect(body.suggested_action).toBeTruthy();
  });

  it("classifies technical issues", async () => {
    const client = mockClientReturning({
      intent: "technical",
      urgency: "medium",
      summary: "Customer cannot log into their account.",
      suggested_action:
        "Investigate the authentication issue and help restore account access.",
    });

    const res = await handleTriageRequest(
      jsonRequest({ message: "I cannot log into my account." }),
      { client },
    );
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.intent).toBe("technical");
    expect(body.urgency).toBe("medium");
  });

  it("classifies refund requests", async () => {
    const client = mockClientReturning({
      intent: "refund",
      urgency: "medium",
      summary: "Customer is requesting a refund for an unused subscription.",
      suggested_action: "Review refund eligibility and process if applicable.",
    });

    const res = await handleTriageRequest(
      jsonRequest({ message: "Please refund my unused subscription." }),
      { client },
    );
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.intent).toBe("refund");
  });

  it("classifies general inquiries", async () => {
    const client = mockClientReturning({
      intent: "general",
      urgency: "low",
      summary: "Customer asked about supported payment methods.",
      suggested_action: "Share the list of accepted payment methods.",
    });

    const res = await handleTriageRequest(
      jsonRequest({ message: "What payment methods do you accept?" }),
      { client },
    );
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.intent).toBe("general");
    expect(body.urgency).toBe("low");
  });

  it("handles high and critical urgency", async () => {
    const highClient = mockClientReturning({
      intent: "billing",
      urgency: "high",
      summary: "Customer reports an unexpected large charge.",
      suggested_action: "Prioritize billing review of the unexpected charge.",
    });

    const highRes = await handleTriageRequest(
      jsonRequest({ message: "There is a huge unexpected charge on my card!" }),
      { client: highClient },
    );
    expect((await highRes.json()).urgency).toBe("high");

    const criticalClient = mockClientReturning({
      intent: "technical",
      urgency: "critical",
      summary: "Customer reports a full production outage affecting all users.",
      suggested_action: "Page the on-call engineering team immediately.",
    });

    const criticalRes = await handleTriageRequest(
      jsonRequest({
        message: "Our entire production system is down for all users right now!",
      }),
      { client: criticalClient },
    );
    expect((await criticalRes.json()).urgency).toBe("critical");
  });

  it("rejects a missing message", async () => {
    const res = await handleTriageRequest(jsonRequest({}), { client: mockClientReturning({
      intent: "general",
      urgency: "low",
      summary: "unused",
      suggested_action: "unused",
    }) });
    const body = await res.json();

    expect(res.status).toBe(400);
    expect(body.error).toMatch(/missing/i);
  });

  it("rejects an empty or whitespace-only message", async () => {
    const emptyRes = await handleTriageRequest(jsonRequest({ message: "" }));
    expect(emptyRes.status).toBe(400);
    expect((await emptyRes.json()).error).toMatch(/empty/i);

    const whitespaceRes = await handleTriageRequest(
      jsonRequest({ message: "   \n\t  " }),
    );
    expect(whitespaceRes.status).toBe(400);
    expect((await whitespaceRes.json()).error).toMatch(/empty/i);
  });

  it("handles OpenAI API failures without exposing internals", async () => {
    const apiError = Object.assign(new Error("rate limited"), {
      name: "RateLimitError",
      status: 429,
    });
    const client = mockClientRejecting(apiError);

    const res = await handleTriageRequest(
      jsonRequest({ message: "Help with my account" }),
      { client },
    );
    const body = await res.json();

    expect(res.status).toBe(502);
    expect(body.error).toBe("Failed to analyze the support message");
    expect(JSON.stringify(body)).not.toContain("rate limited");
    expect(JSON.stringify(body)).not.toContain("test-key");
  });

  it("handles invalid or malformed AI responses", async () => {
    const malformedClient = mockClientReturning("not-json{{{");
    const malformedRes = await handleTriageRequest(
      jsonRequest({ message: "Something is broken" }),
      { client: malformedClient },
    );
    expect(malformedRes.status).toBe(502);
    expect((await malformedRes.json()).error).toBe(
      "Failed to analyze the support message",
    );

    const invalidShapeClient = mockClientReturning(
      JSON.stringify({ intent: "not-a-real-intent", urgency: "high" }),
    );
    const invalidRes = await handleTriageRequest(
      jsonRequest({ message: "Something is broken" }),
      { client: invalidShapeClient },
    );
    expect(invalidRes.status).toBe(502);
  });

  it("rejects non-string message types", async () => {
    const res = await handleTriageRequest(jsonRequest({ message: 123 }));
    expect(res.status).toBe(400);
    expect((await res.json()).error).toMatch(/string/i);
  });

  it("maps timeouts to 504", async () => {
    const timeoutError = Object.assign(new Error("Request timed out"), {
      name: "APIConnectionTimeoutError",
    });
    const res = await handleTriageRequest(
      jsonRequest({ message: "Need help urgently" }),
      { client: mockClientRejecting(timeoutError) },
    );
    expect(res.status).toBe(504);
  });
});
