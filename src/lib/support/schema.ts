/** Intent categories for customer support triage. */
export const INTENTS = ["billing", "technical", "refund", "general"] as const;
export type Intent = (typeof INTENTS)[number];

/** Urgency levels for customer support triage. */
export const URGENCIES = ["low", "medium", "high", "critical"] as const;
export type Urgency = (typeof URGENCIES)[number];

export type TriageResult = {
  intent: Intent | null;
  urgency: Urgency | null;
  summary: string | null;
  suggested_action: string | null;
};

export type TriageRequest = {
  message: string;
};

/** JSON Schema used with OpenAI Structured Outputs (strict mode). */
export const triageResponseJsonSchema = {
  type: "object",
  properties: {
    intent: {
      anyOf: [
        { type: "string", enum: [...INTENTS] },
        { type: "null" },
      ],
      description:
        "Customer intent: billing, technical, refund, or general. Null if uncertain.",
    },
    urgency: {
      anyOf: [
        { type: "string", enum: [...URGENCIES] },
        { type: "null" },
      ],
      description:
        "Issue urgency based on severity and impact. Null if uncertain.",
    },
    summary: {
      anyOf: [{ type: "string" }, { type: "null" }],
      description: "One-sentence summary of the customer's issue. Null if unclear.",
    },
    suggested_action: {
      anyOf: [{ type: "string" }, { type: "null" }],
      description:
        "Recommended next step for the support team. Do not claim an action was executed. Null if unclear.",
    },
  },
  required: ["intent", "urgency", "summary", "suggested_action"],
  additionalProperties: false,
} as const;

function isIntent(value: unknown): value is Intent {
  return typeof value === "string" && (INTENTS as readonly string[]).includes(value);
}

function isUrgency(value: unknown): value is Urgency {
  return typeof value === "string" && (URGENCIES as readonly string[]).includes(value);
}

/**
 * Validates and normalizes a parsed AI response into TriageResult.
 * Throws if the payload shape is invalid.
 */
export function parseTriageResult(raw: unknown): TriageResult {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    throw new TriageSchemaError("AI response is not a JSON object");
  }

  const obj = raw as Record<string, unknown>;
  const requiredKeys = ["intent", "urgency", "summary", "suggested_action"] as const;

  for (const key of requiredKeys) {
    if (!(key in obj)) {
      throw new TriageSchemaError(`AI response missing field: ${key}`);
    }
  }

  const { intent, urgency, summary, suggested_action } = obj;

  if (intent !== null && !isIntent(intent)) {
    throw new TriageSchemaError("Invalid intent value");
  }
  if (urgency !== null && !isUrgency(urgency)) {
    throw new TriageSchemaError("Invalid urgency value");
  }
  if (summary !== null && typeof summary !== "string") {
    throw new TriageSchemaError("Invalid summary value");
  }
  if (suggested_action !== null && typeof suggested_action !== "string") {
    throw new TriageSchemaError("Invalid suggested_action value");
  }

  return {
    intent,
    urgency,
    summary: summary === null ? null : summary.trim() || null,
    suggested_action:
      suggested_action === null ? null : suggested_action.trim() || null,
  };
}

export class TriageSchemaError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TriageSchemaError";
  }
}

/**
 * Validates the HTTP request body. Returns the trimmed message or a validation error.
 */
export function validateTriageRequest(
  body: unknown,
): { ok: true; message: string } | { ok: false; error: string } {
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "Request body must be a JSON object" };
  }

  const { message } = body as Record<string, unknown>;

  if (message === undefined) {
    return { ok: false, error: "Missing required field: message" };
  }

  if (typeof message !== "string") {
    return { ok: false, error: "Field 'message' must be a string" };
  }

  const trimmed = message.trim();
  if (!trimmed) {
    return { ok: false, error: "Field 'message' must not be empty" };
  }

  return { ok: true, message: trimmed };
}
