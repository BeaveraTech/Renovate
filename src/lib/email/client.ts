import "server-only";

import { Resend } from "resend";

let resendClient: Resend | undefined;

export function getResendClient(apiKey: string): Resend {
  resendClient ??= new Resend(apiKey);
  return resendClient;
}
