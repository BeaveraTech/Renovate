"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cookieConsentContent } from "@/content/cookies";
import { Modal } from "@/components/ui/Modal";
import { useConsent } from "./ConsentProvider";
import { CookieSwitch } from "./CookieSwitch";

export function CookiePreferencesDialog() {
  const { preferencesOpen, analytics, accept, save, closePreferences } = useConsent();

  if (!preferencesOpen) return null;

  return (
    <CookiePreferencesDialogView
      analytics={analytics}
      onAccept={accept}
      onClose={closePreferences}
      onSave={save}
    />
  );
}

interface CookiePreferencesDialogViewProps {
  analytics: boolean;
  onAccept: () => void;
  onClose: () => void;
  onSave: (choice: { analytics: boolean }) => void;
}

function CookiePreferencesDialogView({
  analytics,
  onAccept,
  onClose,
  onSave,
}: CookiePreferencesDialogViewProps) {
  const [draftAnalytics, setDraftAnalytics] = useState(analytics);
  const necessaryIds = useId();
  const analyticsIds = useId();
  const copy = cookieConsentContent.preferences;

  return (
    <Modal
      open
      onClose={onClose}
      title={copy.title}
      description={copy.description}
      className="md:max-w-screen-sm"
    >
      <div className="flex flex-1 flex-col gap-stack-md overflow-y-auto pb-pad-xs text-left">
        <section className="gap-gap rounded-medium border border-color2/20 bg-bgwhite p-pad-md">
          <div className="flex w-full items-center">
            <h3 id={necessaryIds} className="flex-1 text-body font-semibold text-color2">
              {copy.necessaryTitle}
            </h3>
            <CookieSwitch
              checked
              disabled
              labelId={necessaryIds}
              descriptionId={`${necessaryIds}-description`}
            />
          </div>
          <p id={`${necessaryIds}-description`} className="text-small text-textdark">
            {copy.necessaryDescription} {copy.necessaryLocked}.
          </p>
        </section>

        <section className="gap-gap rounded-medium border border-color2/20 bg-bgwhite p-pad-md">
          <div className="flex w-full items-center">
            <h3 id={analyticsIds} className="flex-1 text-body font-semibold text-color2">
              {copy.analyticsTitle}
            </h3>
            <CookieSwitch
              checked={draftAnalytics}
              labelId={analyticsIds}
              descriptionId={`${analyticsIds}-description`}
              onChange={setDraftAnalytics}
            />
          </div>
          <p id={`${analyticsIds}-description`} className="text-small text-textdark">
            {copy.analyticsDescription}
          </p>
        </section>
      </div>

      <div className="mt-stack-md grid shrink-0 grid-cols-1 gap-stack-sm pb-pad-xs md:grid-cols-2">
        <Button
          variant="secondary"
          onClick={() => onSave({ analytics: draftAnalytics })}
          className="w-full text-body text-bgwhite"
        >
          {copy.save}
        </Button>
        <Button variant="outline" onClick={onAccept} className="w-full text-body">
          {copy.accept}
        </Button>
      </div>
    </Modal>
  );
}
