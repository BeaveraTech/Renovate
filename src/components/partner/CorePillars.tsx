import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { NumberedCard } from "@/components/ui/NumberedCard";
import { partnerContent } from "@/content/partner";

export function CorePillars() {
  return (
    <section className="bg-bg2 py-pad-lg">
      <Container>
        <SectionHeading title={partnerContent.pillars.title} className="mb-pad-md" />
        <div className="grid gap-pad-xs md:grid-cols-2 lg:grid-cols-3">
          {partnerContent.pillars.items.map((item) => (
            <NumberedCard key={item.number} {...item} className="items-center" />
          ))}
        </div>
      </Container>
    </section>
  );
}
