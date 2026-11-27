import { Heart, Megaphone, Users, Video } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { partnerContent } from "@/content/partner";

const icons = { megaphone: Megaphone, video: Video, users: Users, heart: Heart };

export function WhyPartner() {
  return (
    <section className="bg-bg1 py-pad-lg">
      <Container>
        <div className="rounded-large border border-color1 bg-bgwhite p-pad-md sm:p-pad-lg">
          <SectionHeading
            title={partnerContent.why.title}
            description={partnerContent.why.subtitle}
            className="mb-pad-lg"
          />
          <div className="grid gap-pad-xs sm:grid-cols-2 lg:grid-cols-6">
            {partnerContent.why.items.map((item, index) => {
              const Icon = icons[item.icon];
              return (
                <article
                  key={item.title}
                  className={`grid justify-items-center gap-pad-xs rounded-large bg-color2 p-pad-md text-center text-bgwhite sm:col-span-1 lg:col-span-2 ${
                    index === 3 ? "lg:col-start-3" : ""
                  }`}
                >
                  <Icon aria-hidden="true" className="text-color1" />
                  <h3 className="text-title text-bgwhite">{item.title}</h3>
                  <p className="text-textlight">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
