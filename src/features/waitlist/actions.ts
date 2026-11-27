import type { WaitlistInput } from "./schema";

export interface WaitlistResult {
  ok: boolean;
  message: string;
}

export async function submitWaitlist(_input: WaitlistInput): Promise<WaitlistResult> {
  void _input;
  // TODO: Connect waitlist submission to the production email, sheet, or CRM service.
  return { ok: false, message: "Waitlist submission is not configured yet." };
}
