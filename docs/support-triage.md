# Customer Support Triage API

AI-powered triage endpoint that classifies customer support messages using OpenAI (`gpt-4o`) and returns structured JSON for the support team.

## Installation

From the project root:

```bash
npm install
```

This installs the OpenAI Node.js SDK and Vitest (for unit tests).

## Environment variables

Add the following to `.env.local` (see `.env.example`):

| Variable | Required | Description |
|---|---|---|
| `OPENAI_API_KEY` | Yes (for triage) | OpenAI API key used by the server. Never expose this to the browser. |

Restart the Next.js dev server after changing env vars.

## API endpoint

### `POST /api/support/triage`

Analyzes a customer message and returns intent, urgency, summary, and a suggested support action.

#### Request

```http
POST /api/support/triage
Content-Type: application/json

{
  "message": "I cannot log into my account."
}
```

| Field | Type | Rules |
|---|---|---|
| `message` | `string` | Required. Non-empty after trimming whitespace. |

#### Success response (`200`)

```json
{
  "intent": "technical",
  "urgency": "medium",
  "summary": "Customer cannot log into their account.",
  "suggested_action": "Investigate the authentication issue and help restore account access."
}
```

| Field | Values |
|---|---|
| `intent` | `billing` \| `technical` \| `refund` \| `general` \| `null` |
| `urgency` | `low` \| `medium` \| `high` \| `critical` \| `null` |
| `summary` | One-sentence string, or `null` |
| `suggested_action` | Recommended action string, or `null` |

`null` is returned when the model cannot reliably determine a field. The service never invents customer details or claims an action was executed.

#### Error responses

| Status | When |
|---|---|
| `400` | Missing message, empty/whitespace message, wrong type, or invalid JSON |
| `502` | OpenAI API failure or malformed model response |
| `503` | `OPENAI_API_KEY` not configured |
| `504` | OpenAI request timed out |
| `500` | Unexpected server error |

Error bodies look like `{ "error": "human-readable message" }` and never include API keys or raw upstream details.

### Example (billing)

```bash
curl -X POST http://localhost:3000/api/support/triage \
  -H "Content-Type: application/json" \
  -d "{\"message\":\"I was charged twice for my subscription last month!\"}"
```

Example response:

```json
{
  "intent": "billing",
  "urgency": "high",
  "summary": "Customer was charged twice for their subscription.",
  "suggested_action": "Escalate the case to the billing team and investigate the duplicate charge."
}
```

## Architecture

| Module | Path | Responsibility |
|---|---|---|
| Route | `src/app/api/support/triage/route.ts` | Exposes `POST` |
| Controller | `src/lib/support/triage-controller.ts` | HTTP validation & status mapping |
| Service | `src/lib/support/triage-service.ts` | Triage business logic |
| OpenAI client | `src/lib/support/openai-client.ts` | SDK calls, system prompt, timeouts |
| Schema | `src/lib/support/schema.ts` | Types, JSON Schema, response validation |

## Running tests

Unit tests mock OpenAI and do not require a real API key:

```bash
npm test
```

Watch mode:

```bash
npm run test:watch
```

Coverage includes billing/technical/refund/general classification, high/critical urgency, missing/empty messages, OpenAI failures, and malformed AI responses.
