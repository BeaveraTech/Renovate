import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { CurvedSection } from "@/components/layout/CurvedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";

export function ProblemCards() {
  return (
    <CurvedSection>
      <Container>
        <SectionHeading
          title={homeContent.problems.title}
          description={homeContent.problems.description}
          className="mt-[66px] mb-pad-lg max-w-[753px]"
        />
        <div className="grid gap-pad-md pb-[40px] md:grid-cols-2">
          {homeContent.problems.items.map((problem) => (
            <article
              key={problem.title}
              className="rounded-large border border-color2 bg-bgwhite p-pad-xs text-center shadow-card"
            >
              <div className="relative rounded-medium border border-color2/60">
                <div className="grid gap-pad-xs px-pad-md pt-pad-xs text-center">
                  <h3 className="text-section-title font-semibold text-color2">{problem.title}</h3>
                  <p className="text-copy-22 text-textdark">{problem.description}</p>
                </div>
                <div className="relative mt-pad-xs aspect-video overflow-hidden rounded-t-full bg-bg1">
                  <Image
                    src={problem.image.src}
                    alt={problem.image.alt}
                    width={problem.image.width}
                    height={problem.image.height}
                    sizes="(max-width: 767px) calc(100vw - 4rem), (max-width: 1200px) 50vw, 560px"
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </CurvedSection>
  );
}
