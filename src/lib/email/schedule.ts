import "server-only";

import { after } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { sendEmail, type SendEmailOptions } from "./send";

export type ConfirmationEmailTable =
  "waitlist_signups" | "partner_requests" | "craft_partner_registrations";

export function scheduleConfirmationEmail(
  supabase: SupabaseClient,
  table: ConfirmationEmailTable,
  email: SendEmailOptions,
): void {
  const { template, rowId } = email;

  try {
    after(async () => {
      const result = await sendEmail(email);
      if (!result.ok) return;

      try {
        const { error } = await supabase
          .from(table)
          .update({ confirmation_email_sent_at: new Date().toISOString() })
          .eq("id", rowId);

        if (error) {
          console.error("[email] Confirmation timestamp update failed.", {
            template,
            rowId,
            name: error.name,
            message: "Unable to update confirmation_email_sent_at.",
          });
        }
      } catch (error) {
        console.error("[email] Confirmation timestamp update failed.", {
          template,
          rowId,
          name: error instanceof Error ? error.name : "UnknownError",
          message: "Unable to update confirmation_email_sent_at.",
        });
      }
    });
  } catch (error) {
    console.error("[email] Confirmation email scheduling failed.", {
      template,
      rowId,
      name: error instanceof Error ? error.name : "UnknownError",
      message: "Unable to schedule the confirmation email.",
    });
  }
}
