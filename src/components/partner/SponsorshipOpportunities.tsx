import { ChartNoAxesColumnIncreasing, House } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { partnerContent } from "@/content/partner";

export function SponsorshipOpportunities() {
  return (
    <section className="bg-bg1 pb-pad-lg">
      <Container>
        <SectionHeading title={partnerContent.opportunities.title} className="mb-pad-md" />
        <div className="grid gap-pad-xs sm:grid-cols-2">
          {partnerContent.opportunities.items.map((item) => {
            const Icon = item.icon === "home" ? House : ChartNoAxesColumnIncreasing;
            return (
              <article
                key={item.title}
                className="grid content-start gap-pad-xs rounded-large bg-bgwhite p-pad-md shadow-card"
              >
                <span className="flex h-pad-lg w-pad-lg items-center justify-center rounded-medium bg-[#FF5A3633] text-color1">
                  <Icon aria-hidden="true" />
                </span>
                <h3 className="text-title">{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
