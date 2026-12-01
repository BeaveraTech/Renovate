import type { PartnerPackInput } from "./schema";

export interface PartnerPackResult {
  ok: boolean;
  message: string;
}

export async function submitPartnerPack(_input: PartnerPackInput): Promise<PartnerPackResult> {
  void _input;
  // TODO: Replace this UI prototype response with the production email, CRM, or file delivery submission.
  return { ok: true, message: "Partner pack request received." };
}
