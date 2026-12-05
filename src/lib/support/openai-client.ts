import OpenAI from "openai";
import { triageResponseJsonSchema } from "./schema";

const DEFAULT_TIMEOUT_MS = 30_000;

export const TRIAGE_SYSTEM_PROMPT = `You are a customer support triage assistant.
Analyze the customer's message and return structured triage data only.

Rules:
- Classify intent as one of: billing, technical, refund, general.
- Determine urgency as one of: low, medium, high, critical based on severity and impact.
- Write a concise one-sentence summary of the issue.
- Recommend an appropriate next action for the support team.
- Use null for any field you cannot reliably determine.
- Never invent customer details (names, account IDs, order numbers, etc.).
- Never claim that any action has already been executed.
- Do not include personal data beyond what is necessary for triage.`;

export type OpenAIChatClient = Pick<OpenAI, "chat">;

let cachedClient: OpenAI | null = null;

/** Returns a shared OpenAI client configured from OPENAI_API_KEY. */
export function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new OpenAIConfigError("OPENAI_API_KEY is not configured");
  }

  if (!cachedClient) {
    cachedClient = new OpenAI({
      apiKey,
      timeout: DEFAULT_TIMEOUT_MS,
      maxRetries: 1,
    });
  }

  return cachedClient;
}

/** Test helper to clear the cached client between tests. */
export function resetOpenAIClientCache(): void {
  cachedClient = null;
}

export type TriageCompletionInput = {
  message: string;
  client?: OpenAIChatClient;
  model?: string;
  timeoutMs?: number;
};

/**
 * Calls OpenAI Chat Completions with Structured Outputs for support triage.
 */
export async function createTriageCompletion(
  input: TriageCompletionInput,
): Promise<string> {
  const client = input.client ?? getOpenAIClient();
  const model = input.model ?? "gpt-4o";
  const timeoutMs = input.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  const completion = await client.chat.completions.create(
    {
      model,
      temperature: 0,
      messages: [
        { role: "system", content: TRIAGE_SYSTEM_PROMPT },
        { role: "user", content: input.message },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "support_triage",
          strict: true,
          schema: triageResponseJsonSchema as unknown as Record<string, unknown>,
        },
      },
    },
    { timeout: timeoutMs },
  );

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new OpenAIResponseError("Empty completion content from OpenAI");
  }

  return content;
}

export class OpenAIConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OpenAIConfigError";
  }
}

export class OpenAIResponseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OpenAIResponseError";
  }
}

export function isOpenAITimeoutError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as { name?: string; code?: string; status?: number; message?: string };
  if (err.name === "APIConnectionTimeoutError") return true;
  if (err.code === "ETIMEDOUT" || err.code === "ECONNABORTED") return true;
  if (typeof err.message === "string" && /timeout/i.test(err.message)) return true;
  return false;
}

export function isOpenAIApiError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as { status?: number; name?: string };
  return (
    typeof err.status === "number" ||
    err.name === "APIError" ||
    err.name === "RateLimitError" ||
    err.name === "AuthenticationError" ||
    err.name === "InternalServerError"
  );
}
