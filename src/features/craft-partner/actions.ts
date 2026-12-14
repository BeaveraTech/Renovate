"use server";

import { createElement } from "react";
import { craftPartnerContent } from "@/content/craft-partner";
import { craftPartnerEmail } from "@/content/emails";
import { CraftPartnerWelcome } from "@/emails/CraftPartnerWelcome";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { getFirstName } from "@/lib/email/names";
import { scheduleConfirmationEmail } from "@/lib/email/schedule";
import type { ActionResult } from "@/types/action-result";
import { craftPartnerSchema } from "./schema";

function getFieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  return Object.fromEntries(
    issues
      .filter((issue) => issue.path.length > 0)
      .map((issue) => [String(issue.path[0]), issue.message]),
  );
}

export async function registerCraftPartner(input: unknown): Promise<ActionResult> {
  const parsed = craftPartnerSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      code: "invalid",
      error: parsed.error.issues[0]?.message ?? craftPartnerContent.formError,
      fieldErrors: getFieldErrors(parsed.error.issues),
    };
  }

  if (parsed.data.company_website) return { ok: true };

  const elapsed = Date.now() - parsed.data.renderedAt;
  if (elapsed < 2000) return { ok: true };

  // TODO: add real rate limiting; an in-memory limiter is unreliable on serverless hosting.
  try {
    const supabase = createSupabaseAdminClient();
    const { data, error } = await supabase
      .from("craft_partner_registrations")
      .insert({
        name: parsed.data.name,
        contact_person: parsed.data.contactPerson,
        email: parsed.data.email,
        phone: parsed.data.phone,
        specialization: parsed.data.specialization,
        specialization_tags: parsed.data.specialization_tags,
        consent: parsed.data.consent,
      })
      .select("id")
      .single();

    if (error?.code === "23505") {
      return {
        ok: false,
        code: "duplicate",
        error: craftPartnerContent.duplicateError,
        fieldErrors: { email: craftPartnerContent.duplicateError },
      };
    }
    if (error) {
      console.error("Craft Partner insert failed.", { code: error.code });
      if (process.env.NODE_ENV === "development") {
        console.error("Craft Partner database error details.", {
          code: error.code,
          message: error.message,
          details: error.details,
        });
      }
      return { ok: false, code: "server", error: craftPartnerContent.submitError };
    }

    scheduleConfirmationEmail(supabase, "craft_partner_registrations", {
      to: parsed.data.email,
      subject: craftPartnerEmail.subject,
      react: createElement(CraftPartnerWelcome, {
        firstName: getFirstName(parsed.data.contactPerson),
      }),
      template: "craft-partner-welcome",
      rowId: data.id,
    });

    return { ok: true };
  } catch (error) {
    console.error("Craft Partner submission failed.", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    return { ok: false, code: "server", error: craftPartnerContent.submitError };
  }
}
