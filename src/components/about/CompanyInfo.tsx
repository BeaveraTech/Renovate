import { Container } from "@/components/layout/Container";
import { siteConfig } from "@/config/site";
import { aboutContent } from "@/content/about";

export function CompanyInfo() {
  const content = aboutContent.company;
  return (
    <section id="contact" className="bg-bg1 pb-pad-lg">
      <Container>
        <div className="grid gap-pad-md rounded-large bg-color2 p-pad-md text-bgwhite sm:p-pad-lg">
          <div className="grid gap-pad-xs">
            <h2 className="text-panel-title text-[#D6AE62]">{content.title}</h2>
            <p className="text-copy-24">{content.description}</p>
          </div>
          <dl className="grid gap-pad-md sm:grid-cols-2">
            <div className="text-copy-24">
              <dt className="font-semibold text-[#D6AE62]">{content.entityLabel}</dt>
              <dd>{content.entity}</dd>
            </div>
            <div className="text-copy-24">
              <dt className="font-semibold text-[#D6AE62]">{content.locationLabel}</dt>
              <dd>{siteConfig.contact.location}</dd>
            </div>
            <div className="text-copy-24 break-words">
              <dt className="font-semibold text-[#D6AE62]">{content.emailLabel}</dt>
              <dd>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="underline focus-visible:ring-2 focus-visible:ring-[#D6AE62] focus-visible:outline-none"
                >
                  {siteConfig.contact.email}
                </a>
              </dd>
            </div>
            <div className="text-copy-24 break-words">
              <dt className="font-semibold text-[#D6AE62]">{content.whatsappLabel}</dt>
              <dd>{siteConfig.contact.whatsapp}</dd>
            </div>
          </dl>
        </div>
      </Container>
    </section>
  );
}
