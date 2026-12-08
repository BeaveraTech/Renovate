import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { buttonClassName } from "@/components/ui/Button";
import { homeContent } from "@/content/home";

export function PartnerCta() {
  const content = homeContent.partner;

  return (
    <Section background="bg2" className="pt-0" aria-labelledby="partner-cta-heading">
      <Container>
        <div className="home-partner-card-grid rounded-[24px] bg-color2 p-[24px] text-bgwhite">
          <p className="home-partner-card-eyebrow text-[13px] font-semibold tracking-track1 text-cream-warm">
            {content.eyebrow}
          </p>
          <h2
            id="partner-cta-heading"
            className="home-partner-card-heading text-[30px] md:text-[40px] xl:text-[47px] font-semibold text-balance text-bgwhite"
          >
            {content.title}
          </h2>
          <p className="home-partner-card-description text-[16px] text-pretty text-textlight">
            {content.description}
          </p>
          <ul className="home-partner-card-benefits grid gap-stack-sm md:gap-0 text-[15px] text-textlight">
            {content.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-stack-sm">
                <span
                  aria-hidden="true"
                  className="mt-[7px] w-[6px] h-[6px] shrink-0 rounded-pill bg-textlight"
                />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/partner"
            className={buttonClassName(
              "cream",
              "text-[14px] sm:text-[16px] md:text-[20px] w-full text-center lg:self-end",
            )}
          >
            {content.buttonLabel}
          </Link>
        </div>
      </Container>
    </Section>
  );
}
