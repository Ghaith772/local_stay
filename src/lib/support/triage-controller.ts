import { NextResponse } from "next/server";
import { validateTriageRequest } from "./schema";
import { triageMessage, TriageServiceError } from "./triage-service";
import type { TriageServiceDeps } from "./triage-service";

/**
 * Handles POST /api/support/triage: validates input, runs triage, maps errors to HTTP.
 * Logs errors without including the customer message body.
 */
export async function handleTriageRequest(
  request: Request,
  deps: TriageServiceDeps = {},
): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const validation = validateTriageRequest(body);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    const result = await triageMessage(validation.message, deps);
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    return mapTriageError(error);
  }
}

function mapTriageError(error: unknown): NextResponse {
  if (error instanceof TriageServiceError) {
    switch (error.code) {
      case "CONFIG":
        console.error("[support/triage] configuration error:", error.message);
        return NextResponse.json(
          { error: "Support triage is temporarily unavailable" },
          { status: 503 },
        );
      case "TIMEOUT":
        console.error("[support/triage] upstream timeout");
        return NextResponse.json(
          { error: "Support triage timed out. Please try again." },
          { status: 504 },
        );
      case "UPSTREAM":
        console.error("[support/triage] upstream API failure:", safeErrorDetail(error.cause));
        return NextResponse.json(
          { error: "Failed to analyze the support message" },
          { status: 502 },
        );
      case "MALFORMED_RESPONSE":
        console.error("[support/triage] malformed AI response:", error.message);
        return NextResponse.json(
          { error: "Failed to analyze the support message" },
          { status: 502 },
        );
      default:
        console.error("[support/triage] unexpected service error:", error.message);
        return NextResponse.json(
          { error: "Internal server error" },
          { status: 500 },
        );
    }
  }

  console.error("[support/triage] unexpected error:", safeErrorDetail(error));
  return NextResponse.json({ error: "Internal server error" }, { status: 500 });
}

function safeErrorDetail(error: unknown): string {
  if (error instanceof Error) {
    return `${error.name}: ${error.message}`;
  }
  return "unknown";
}
