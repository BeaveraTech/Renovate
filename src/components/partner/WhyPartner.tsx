import { Heart, Megaphone, Users, Video } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { partnerContent } from "@/content/partner";

const icons = { megaphone: Megaphone, video: Video, users: Users, heart: Heart };

export function WhyPartner() {
  return (
    <section className="bg-bg1 py-[36px]">
      <Container>
        <div className="rounded-large border border-color1 bg-bgwhite p-[20px] md:p-card">
          <SectionHeading
            title={partnerContent.why.title}
            description={partnerContent.why.subtitle}
            className="mb-stack-lg"
          />
          <div className="flex flex-wrap justify-center gap-[16px] md:gap-[24px]">
            {partnerContent.why.items.map((item) => {
              const Icon = icons[item.icon];
              return (
                <article
                  key={item.title}
                  className="grid w-full shrink-0 justify-items-center gap-stack-sm rounded-large bg-color2 p-card text-center text-bgwhite md:basis-[calc((100%_-_24px)_/_2)] xl:basis-[calc((100%_-_48px)_/_3)]"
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
