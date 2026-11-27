import type { PartnerPackInput } from "./schema";

export interface PartnerPackResult {
  ok: boolean;
  message: string;
}

export async function submitPartnerPack(_input: PartnerPackInput): Promise<PartnerPackResult> {
  void _input;
  // TODO: Connect partner pack requests to the production email, CRM, or file delivery service.
  return { ok: false, message: "Partner pack submission is not configured yet." };
}
