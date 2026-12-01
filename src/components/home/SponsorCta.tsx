"use client";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { useModal } from "@/components/modals/ModalProvider";
import { homeContent } from "@/content/home";

export function SponsorCta() {
  const { openPartnerPack } = useModal();
  const content = homeContent.sponsor;

  return (
    <Section background="bg2" className="pt-0 text-center">
      <Container>
        <div className="mx-auto grid justify-items-center gap-pad-xs">
          <p className="font-semibold text-color1">{content.eyebrow}</p>
          <h2 className="text-title sm:text-header">{content.title}</h2>
          <Button variant="secondary" onClick={openPartnerPack}>
            {content.buttonLabel}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
