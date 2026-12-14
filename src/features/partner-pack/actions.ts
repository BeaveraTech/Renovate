"use server";

import { createElement } from "react";
import { partnerPackSchema } from "./schema";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { partnerEmail } from "@/content/emails";
import { PartnerEnquiry } from "@/emails/PartnerEnquiry";
import { getFirstName } from "@/lib/email/names";
import { scheduleConfirmationEmail } from "@/lib/email/schedule";
import type { ActionResult } from "@/types/action-result";

const genericError = "We couldn't submit your request. Please try again later.";

function getFieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  return Object.fromEntries(
    issues
      .filter((issue) => issue.path.length > 0)
      .map((issue) => [String(issue.path[0]), issue.message]),
  );
}

export async function requestPartnerPack(input: unknown): Promise<ActionResult> {
  const parsed = partnerPackSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      code: "invalid",
      error: parsed.error.issues[0]?.message ?? "Please check the form and try again.",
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
      .from("partner_requests")
      .insert({
        company_name: parsed.data.companyName,
        contact_person: parsed.data.contactPerson,
        email: parsed.data.email,
        phone: parsed.data.phone,
        partnership_type: parsed.data.partnershipType,
      })
      .select("id")
      .single();

    if (error) {
      console.error("Partner request insert failed.", { code: error.code });
      return { ok: false, code: "server", error: genericError };
    }

    const { data: previousRequests, error: duplicateCheckError } = await supabase
      .from("partner_requests")
      .select("confirmation_email_sent_at")
      .eq("email", parsed.data.email)
      .order("created_at", { ascending: true });

    if (duplicateCheckError) {
      console.error("[email] Partner confirmation eligibility check failed.", {
        template: "partner-enquiry",
        rowId: data.id,
        name: duplicateCheckError.name,
        message: "Unable to check previous confirmation status.",
      });
    } else if (!previousRequests?.some((request) => request.confirmation_email_sent_at)) {
      scheduleConfirmationEmail(supabase, "partner_requests", {
        to: parsed.data.email,
        subject: partnerEmail.subject,
        react: createElement(PartnerEnquiry, {
          firstName: getFirstName(parsed.data.contactPerson),
          companyName: parsed.data.companyName,
        }),
        template: "partner-enquiry",
        rowId: data.id,
      });
    }

    return { ok: true };
  } catch (error) {
    console.error("Partner request submission failed.", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    return { ok: false, code: "server", error: genericError };
  }
}
