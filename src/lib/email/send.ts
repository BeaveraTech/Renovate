import "server-only";

import { render } from "@react-email/components";
import type { ReactNode } from "react";
import { getResendClient } from "./client";
import type { EmailTemplateName } from "./links";

export interface SendEmailOptions {
  to: string;
  subject: string;
  react: ReactNode;
  template: EmailTemplateName;
  rowId: string;
}

export async function sendEmail({
  to,
  subject,
  react,
  template,
  rowId,
}: SendEmailOptions): Promise<{ ok: boolean }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim();
  const missing = [!apiKey && "RESEND_API_KEY", !from && "EMAIL_FROM"].filter(
    (value): value is string => Boolean(value),
  );

  if (missing.length) {
    const logger = process.env.NODE_ENV === "production" ? console.error : console.warn;
    logger("[email] Confirmation email skipped because configuration is missing.", {
      template,
      rowId,
      missing,
    });
    return { ok: false };
  }

  try {
    const text = await render(react, { plainText: true });
    const resend = getResendClient(apiKey as string);
    const environment = process.env.NODE_ENV === "production" ? "production" : "development";
    const { error } = await resend.emails.send(
      {
        from: from as string,
        to,
        subject,
        react,
        text,
        replyTo: process.env.EMAIL_REPLY_TO?.trim() || (from as string),
        tags: [
          { name: "template", value: template },
          { name: "environment", value: environment },
        ],
      },
      { idempotencyKey: `${template}/${rowId}` },
    );

    if (error) {
      logSendError(template, rowId, error.name, error.message, to);
      return { ok: false };
    }

    return { ok: true };
  } catch (error) {
    logSendError(
      template,
      rowId,
      error instanceof Error ? error.name : "UnknownError",
      error instanceof Error ? error.message : "Email send failed.",
      to,
    );
    return { ok: false };
  }
}

function logSendError(
  template: EmailTemplateName,
  rowId: string,
  name: string,
  message: string,
  to: string,
) {
  console.error("[email] Confirmation email failed.", {
    template,
    rowId,
    name,
    message: message.split(to).join("[recipient redacted]"),
  });
}
