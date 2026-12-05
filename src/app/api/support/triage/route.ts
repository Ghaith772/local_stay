import { handleTriageRequest } from "@/lib/support/triage-controller";

/** POST /api/support/triage — classify a customer support message. */
export async function POST(request: Request) {
  return handleTriageRequest(request);
}
