import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";

export function WhoIsOnTheShow() {
  return (
    <Section background="bgwhite">
      <Container>
        <SectionHeading title={homeContent.cast.title} className="mb-pad-lg" />
        <div className="grid grid-cols-2 gap-pad-xs lg:grid-cols-4">
          {homeContent.cast.roles.map((role) => (
            <article
              key={role.name}
              className="rounded-medium border border-textlight bg-bgwhite p-pad-xs text-center shadow-card"
            >
              <div className="relative mb-pad-xs aspect-video overflow-hidden rounded-small bg-bg1">
                <Image
                  src={role.image.src}
                  alt={role.image.alt}
                  width={role.image.width}
                  height={role.image.height}
                  sizes="(max-width: 1024px) 45vw, 25vw"
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-title">{role.name}</h3>
            </article>
          ))}
        </div>
        <div className="mt-[44px] flex items-center justify-center gap-pad-md">
          <div className="h-[1px] w-[80px] bg-textlight sm:w-[120px]"></div>
          <div className="flex items-center gap-hero-dot rounded-pill bg-[#F2F6F2] px-pad-md py-[12px]">
            <div className="min-h-[7px] min-w-[7px] rounded-full bg-color1"></div>
            <p className="text-center text-[10px]">{homeContent.cast.badge}</p>
          </div>
          <div className="h-[1px] w-[80px] bg-textlight sm:w-[120px]"></div>
        </div>
      </Container>
    </Section>
  );
}
