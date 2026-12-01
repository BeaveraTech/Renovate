"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SuccessModal, type SuccessVariant } from "@/components/modals/SuccessModal";

export default function SuccessPreviewPage() {
  const [variant, setVariant] = useState<SuccessVariant | null>(null);

  return (
    <main className="grid min-h-screen place-items-center gap-pad-md bg-bg1 p-pad-md md:min-w-[1748px]">
      <div className="grid gap-pad-xs">
        <h1 className="text-header text-color2">Success modal preview</h1>
        <div className="flex flex-wrap justify-center gap-pad-xs">
          <Button type="button" onClick={() => setVariant("waitlist")}>
            Waitlist success
          </Button>
          <Button type="button" variant="secondary" onClick={() => setVariant("partner")}>
            Partner success
          </Button>
        </div>
      </div>
      {variant ? (
        <SuccessModal
          open
          variant={variant}
          onClose={() => setVariant(null)}
          returnFocusElement={null}
        />
      ) : null}
    </main>
  );
}
