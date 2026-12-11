import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";

export function WhoIsOnTheShow() {
  return (
    <Section background="bgwhite">
      <Container>
        <SectionHeading title={homeContent.cast.title} className="mb-[24px]" />
        <div className="flex flex-wrap justify-center gap-gap">
          {homeContent.cast.roles.map((role) => (
            <article
              key={role.name}
              className="w-full shrink-0 basis-[calc((100%_-_var(--spacing-gap))_/_2)] rounded-medium border border-textlight bg-bgwhite p-[8px] shadow-card md:basis-[calc((100%_-_var(--spacing-gap)_-_var(--spacing-gap))_/_3)] xl:basis-[calc((100%_-_var(--spacing-gap)_-_var(--spacing-gap)_-_var(--spacing-gap))_/_4)]"
            >
              <Image
                src={role.image.src}
                alt={role.image.alt}
                width={role.image.width}
                height={role.image.height}
                // sizes="(max-width: 1024px) 45vw, 25vw"
                className="mb-[10px] h-[140px] w-full rounded-small object-cover md:h-[207px]"
                loading="lazy"
                style={{ objectPosition: "top" }}
              />
              <p className="text-[14px] text-color2 md:text-center md:text-[20px]">{role.name}</p>
            </article>
          ))}
        </div>
        <div className="mt-stack-xl flex items-center justify-center gap-stack-md">
          <div className="hidden w-rule-small border-t border-textlight md:block md:w-rule-large"></div>
          <div className="flex items-center gap-hero-dot rounded-[18px] bg-surface-soft p-pad-xs md:rounded-pill md:px-pad-md md:py-stack-sm">
            <div className="hidden size-hero-dot rounded-full bg-color1 md:block"></div>
            <p className="text-center text-[14px] md:text-badge">{homeContent.cast.badge}</p>
          </div>
          <div className="hidden w-rule-small border-t border-textlight md:block md:w-rule-large"></div>
        </div>
      </Container>
    </Section>
  );
}
