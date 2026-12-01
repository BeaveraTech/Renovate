"use client";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { useModal } from "@/components/modals/ModalProvider";
import { homeContent } from "@/content/home";

export function ApplicationsCta() {
  const { openWaitlist } = useModal();
  const content = homeContent.applications;

  return (
    <Section background="bg2">
      <Container>
        <div className="grid gap-pad-md rounded-large border border-color1 bg-bgwhite p-pad-md md:grid-cols-[1fr_auto] md:items-center">
          <div className="grid gap-pad-xs md:max-w-[650px]">
            <p className="font-semibold text-color1">{content.eyebrow}</p>
            <h2 className="text-cta-title">{content.title}</h2>
            <p>{content.description} </p>
            <span className="text-color1">{content.label}</span>
          </div>
          <div className="flex flex-col gap-pad-xs">
            <Button
              variant="secondary"
              className="w-full md:min-w-[382px]"
              onClick={() => openWaitlist("home")}
            >
              {content.familyLabel}
            </Button>
            <Button className="w-full md:min-w-[382px]" onClick={() => openWaitlist("designer")}>
              {content.designerLabel}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
