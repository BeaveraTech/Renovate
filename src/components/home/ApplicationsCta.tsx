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
    <Section background="bg2" className="pb-gap" aria-labelledby="applications-heading">
      <Container>
        <div className="grid gap-gap rounded-large border border-color1 bg-bgwhite p-card lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.6fr)] lg:items-stretch">
          <div className="grid content-start gap-stack-sm">
            <p className="text-small font-semibold text-color1">{content.eyebrow}</p>
            <h2
              id="applications-heading"
              className="text-header font-semibold text-balance text-color2"
            >
              {content.title}
            </h2>
            <p className="text-body text-pretty">{content.description}</p>
            <p className="text-body text-pretty">{content.updates}</p>
            <p className="text-small text-color1">{content.disclaimer}</p>
          </div>
          <div className="flex flex-col gap-stack-sm md:flex-row lg:flex-col lg:justify-center">
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => openWaitlist("home")}
            >
              {content.familyLabel}
            </Button>
            <Button className="w-full" onClick={() => openWaitlist("designer")}>
              {content.designerLabel}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
