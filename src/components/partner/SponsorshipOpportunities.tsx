import { ChartNoAxesColumnIncreasing, House } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { partnerContent } from "@/content/partner";

export function SponsorshipOpportunities() {
  return (
    <section className="bg-bg1 py-[36px]">
      <Container>
        <p className="mb-[16px] block text-center text-[14px] font-regular text-color2 md:mb-[24px] md:hidden">
          Sponsorship Opportunity
        </p>
        <SectionHeading
          title={partnerContent.opportunities.title}
          className="mx-auto mb-pad-md w-fit border-b border-color1"
        />
        <div className="flex flex-wrap justify-center gap-gap">
          {partnerContent.opportunities.items.map((item) => {
            const Icon = item.icon === "home" ? House : ChartNoAxesColumnIncreasing;
            return (
              <article
                key={item.title}
                className="grid w-full shrink-0 content-start gap-stack-sm rounded-large bg-bgwhite p-card shadow-card md:basis-[calc((100%_-_var(--spacing-gap))_/_2)]"
              >
                <span className="flex size-pad-lg items-center justify-center rounded-medium bg-color1/20 text-color1">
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
