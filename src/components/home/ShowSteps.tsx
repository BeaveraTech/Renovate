import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { NumberedCard } from "@/components/ui/NumberedCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";

export function ShowSteps() {
  return (
    <Section className="bg-bg2">
      <Container>
        <SectionHeading title={homeContent.steps.title} className="mb-pad-lg" />
        <div className="grid gap-pad-xs md:grid-cols-2 lg:grid-cols-3">
          {homeContent.steps.items.map((step) => (
            <NumberedCard
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
              className="items-center"
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
