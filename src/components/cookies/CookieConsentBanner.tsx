"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { COOKIE_POLICY_PATH, cookieConsentContent } from "@/content/cookies";
import { useConsent } from "./ConsentProvider";

export function CookieConsentBanner() {
  const { status, ready, accept, reject, openPreferences } = useConsent();
  if (!ready || status !== "unknown") return null;

  const copy = cookieConsentContent.banner;

  return (
    <aside
      role="region"
      aria-label={copy.regionLabel}
      className="fixed inset-x-gutter bottom-0 z-40 pb-safe-bottom sm:inset-x-auto md:bottom-gutter md:left-gutter"
    >
      <div className="h-fit w-full max-w-md overflow-y-auto rounded-large border border-color2/20 bg-bgwhite p-[16px] shadow-card">
        <h2 className="text-title font-semibold text-color2">{copy.heading}</h2>
        <p className="mt-stack-sm text-small text-textdark">
          {copy.message}{" "}
          <Link
            href={COOKIE_POLICY_PATH}
            className="inline-flex items-center text-body font-semibold text-color2 underline underline-offset-4 focus-visible:rounded-small focus-visible:outline-2 focus-visible:outline-color1"
          >
            {copy.learnMore}
          </Link>
        </p>
        <div className="mt-stack-md grid grid-cols-1 gap-stack-sm md:grid-cols-2">
          <Button
            variant="secondary"
            onClick={accept}
            className="w-full text-body text-bgwhite md:col-span-2"
          >
            {copy.accept}
          </Button>
          <Button
            variant="outline"
            onClick={reject}
            className="w-full border-color2 text-body text-color2 hover:bg-color2 hover:text-bgwhite md:col-span-2"
          >
            {copy.reject}
          </Button>
          <Button
            variant="cream"
            onClick={openPreferences}
            className="w-full bg-transparent text-body text-color2 hover:bg-transparent md:col-span-2"
          >
            {copy.manage}
          </Button>
        </div>
      </div>
    </aside>
  );
}
