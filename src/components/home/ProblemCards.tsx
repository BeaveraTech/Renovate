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
          className="mb-[24px] max-w-[753px] sm:mb-[30px] md:mb-[35px]"
        />
        <div className="flex flex-wrap justify-center gap-gap pb-stack-lg">
          {homeContent.problems.items.map((problem) => (
            <article
              key={problem.title}
              className="w-full shrink-0 rounded-large border-0 border-color2 bg-bgwhite p-[20px] text-center shadow-none sm:rounded-[28px] sm:p-[24px] md:basis-[calc((100%_-_var(--spacing-gap))_/_2)] md:border md:shadow-problem-card"
            >
              <div className="justify-content relative flex h-full flex-col gap-pad-xs rounded-large border-0 border-[#073B3A99] md:gap-0 md:border overflow-hidden">
                <div className="p:0 grid gap-[16px] text-center sm:p-pad-xs">
                  <h3 className="text-[24px] leading-[31px] font-semibold text-color2 md:text-[28px] md:leading-[36px] xl:text-[30.73px] xl:leading-[42px]">
                    {problem.title}
                  </h3>
                  <p className="text-[16px] leading-[25px] text-textdark md:text-[18px] md:leading-[28px] xl:text-[22px] xl:leading-[32px]">
                    {problem.description}
                  </p>
                </div>
                <div className="problem-curve relative mt-auto aspect-video overflow-hidden bg-bg1">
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
