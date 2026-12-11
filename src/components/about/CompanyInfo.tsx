import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/config/site";
import { aboutContent } from "@/content/about";

export function CompanyInfo() {
  const content = aboutContent.company;
  return (
    <section id="contact" className="bg-bg1 pb-[48px]">
      <Container>
        <div className="grid gap-stack-lg rounded-large bg-color2 p-card text-bgwhite">
          <div className="grid gap-stack-sm">
            <h2 className="text-[24px] md:text-[32px] text-gold">{content.title}</h2>
            <p className="text-[16px] md:text-[20px]">{content.description}</p>
          </div>
          <dl className="grid gap-gap md:grid-cols-2">
            <div className="text-[16px] md:text-[20px]">
              <dt className="font-semibold text-gold">{content.entityLabel}</dt>
              <dd>{content.entity}</dd>
            </div>
            <div className="text-[16px] md:text-[20px]">
              <dt className="font-semibold text-gold">{content.locationLabel}</dt>
              <dd>{siteConfig.contact.location}</dd>
            </div>
            <div className="text-[16px] md:text-[20px] break-words">
              <dt className="font-semibold text-gold">{content.emailLabel}</dt>
              <dd>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="underline focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
                >
                  {siteConfig.contact.email}
                </a>
              </dd>
            </div>
            <div className="text-[16px] md:text-[20px] break-words">
              <dt className="font-semibold text-gold">{content.whatsappLabel}</dt>
              <dd>{siteConfig.contact.whatsapp}</dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
