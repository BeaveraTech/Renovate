import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { NumberedCard } from "@/components/ui/NumberedCard";
import { partnerContent } from "@/content/partner";

export function CorePillars() {
  return (
    <section className="bg-bg2 py-[34px] md:py-[70px]">
      <Container>
        <SectionHeading title={partnerContent.pillars.title} className="mb-[34px]" />
        <div className="flex flex-wrap justify-center gap-gap">
          {partnerContent.pillars.items.map((item) => (
            <NumberedCard
              key={item.number}
              {...item}
              className="shrink-0 basis-full items-center lg:basis-[calc((100%_-_var(--spacing-gap)_-_var(--spacing-gap))_/_3)]"
              isWide={false}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
