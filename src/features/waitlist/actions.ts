import type { WaitlistInput } from "./schema";

export interface WaitlistResult {
  ok: boolean;
  message: string;
}

export async function submitWaitlist(_input: WaitlistInput): Promise<WaitlistResult> {
  void _input;
  // TODO: Replace this UI prototype response with the production email, sheet, or CRM submission.
  return { ok: true, message: "Waitlist submission received." };
}
