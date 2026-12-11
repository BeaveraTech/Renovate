import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { NumberedCard } from "@/components/ui/NumberedCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";

export function ShowSteps() {
  return (
    <Section className="bg-bg2">
      <Container>
        <SectionHeading title={homeContent.steps.title} className="mb-[24px] md:mb-[60px]" />
        <div className="flex flex-wrap justify-center gap-[24px]">
          {homeContent.steps.items.map((step) => (
            <NumberedCard
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
              className="shrink-0 basis-full items-center lg:basis-[calc((100%_-_48px)_/_3)]"
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
