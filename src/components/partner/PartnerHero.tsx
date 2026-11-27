"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { useModal } from "@/components/modals/ModalProvider";
import { partnerContent } from "@/content/partner";

export function PartnerHero() {
  const { openPartnerPack } = useModal();
  return (
    <section className="bg-bgwhite py-pad-lg">
      <Container className="grid items-start gap-pad-lg lg:grid-cols-2">
        <div className="grid gap-pad-xs">
          <h1 className="max-w-[250px] text-header">{partnerContent.hero.title}</h1>
          <p>{partnerContent.hero.description}</p>
          <Button variant="secondary" className="w-full" onClick={openPartnerPack}>
            {partnerContent.hero.buttonLabel}
          </Button>
        </div>
        <div
          className="grid grid-cols-3 items-center gap-pad-xs"
          aria-label={partnerContent.hero.portraitsAlt}
        >
          <div className="relative col-span-3 mx-auto w-full max-w-sm">
            <div className="grid grid-cols-3 gap-pad-xs">
              {Array.from({ length: 9 }, (_, index) => (
                <div
                  key={index}
                  role="img"
                  aria-label={`${partnerContent.hero.portraitsAlt}, tile ${index + 1}`}
                  className={`aspect-square rounded-medium ${index % 2 === 0 ? "bg-bg1" : "bg-textlight"}`}
                />
              ))}
            </div>
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-medium bg-bgwhite px-pad-xs py-pad-xs text-title font-semibold text-color2 shadow-card">
              {partnerContent.hero.wordmark}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
