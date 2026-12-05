import {
  createTriageCompletion,
  isOpenAIApiError,
  isOpenAITimeoutError,
  OpenAIConfigError,
  OpenAIResponseError,
  type OpenAIChatClient,
} from "./openai-client";
import {
  parseTriageResult,
  TriageSchemaError,
  type TriageResult,
} from "./schema";

export type TriageServiceDeps = {
  client?: OpenAIChatClient;
  createCompletion?: typeof createTriageCompletion;
};

export class TriageServiceError extends Error {
  readonly code:
    | "CONFIG"
    | "TIMEOUT"
    | "UPSTREAM"
    | "MALFORMED_RESPONSE"
    | "UNKNOWN";
  readonly cause?: unknown;

  constructor(
    code: TriageServiceError["code"],
    message: string,
    cause?: unknown,
  ) {
    super(message);
    this.name = "TriageServiceError";
    this.code = code;
    this.cause = cause;
  }
}

/**
 * Business logic for customer support triage via OpenAI.
 */
export async function triageMessage(
  message: string,
  deps: TriageServiceDeps = {},
): Promise<TriageResult> {
  const createCompletion = deps.createCompletion ?? createTriageCompletion;

  let rawContent: string;
  try {
    rawContent = await createCompletion({
      message,
      client: deps.client,
    });
  } catch (error) {
    if (error instanceof OpenAIConfigError) {
      throw new TriageServiceError("CONFIG", "AI service is not configured", error);
    }
    if (isOpenAITimeoutError(error)) {
      throw new TriageServiceError("TIMEOUT", "AI service timed out", error);
    }
    if (isOpenAIApiError(error) || error instanceof OpenAIResponseError) {
      throw new TriageServiceError("UPSTREAM", "AI service request failed", error);
    }
    throw new TriageServiceError("UNKNOWN", "Unexpected triage failure", error);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawContent);
  } catch (error) {
    throw new TriageServiceError(
      "MALFORMED_RESPONSE",
      "AI returned non-JSON content",
      error,
    );
  }

  try {
    return parseTriageResult(parsed);
  } catch (error) {
    if (error instanceof TriageSchemaError) {
      throw new TriageServiceError(
        "MALFORMED_RESPONSE",
        "AI returned an invalid triage payload",
        error,
      );
    }
    throw new TriageServiceError("UNKNOWN", "Unexpected triage failure", error);
  }
}
