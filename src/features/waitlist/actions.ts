"use server";

import { createElement } from "react";
import { waitlistSchema } from "./schema";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { waitlistEmail } from "@/content/emails";
import { WaitlistWelcome } from "@/emails/WaitlistWelcome";
import { getFirstName } from "@/lib/email/names";
import { scheduleConfirmationEmail } from "@/lib/email/schedule";
import type { ActionResult } from "@/types/action-result";

const genericError = "We couldn't submit your sign-up. Please try again later.";

function getFieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  return Object.fromEntries(
    issues
      .filter((issue) => issue.path.length > 0)
      .map((issue) => [String(issue.path[0]), issue.message]),
  );
}

export async function joinWaitlist(input: unknown): Promise<ActionResult> {
  const parsed = waitlistSchema.safeParse(input);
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
      .from("waitlist_signups")
      .insert({
        type: parsed.data.type,
        full_name: parsed.data.fullName,
        whatsapp: parsed.data.whatsapp,
        email: parsed.data.email,
        state: parsed.data.state,
        city: parsed.data.city,
        specialization: parsed.data.specialization,
        home_description: parsed.data.homeDescription,
        consent: parsed.data.consent,
      })
      .select("id")
      .single();

    if (error?.code === "23505") {
      return {
        ok: false,
        code: "duplicate",
        error: "You're already on the list.",
        fieldErrors: { email: "You're already on the list." },
      };
    }
    if (error) {
      console.error("Waitlist insert failed.", { code: error.code });
      return { ok: false, code: "server", error: genericError };
    }

    scheduleConfirmationEmail(supabase, "waitlist_signups", {
      to: parsed.data.email,
      subject: waitlistEmail.subject,
      react: createElement(WaitlistWelcome, {
        firstName: getFirstName(parsed.data.fullName),
      }),
      template: "waitlist-welcome",
      rowId: data.id,
    });

    return { ok: true };
  } catch (error) {
    console.error("Waitlist submission failed.", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    return { ok: false, code: "server", error: genericError };
  }
}
