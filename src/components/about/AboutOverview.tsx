import { Container } from "@/components/layout/Container";
import { CurvedSection } from "@/components/layout/CurvedSection";
import { aboutContent } from "@/content/about";

export function AboutOverview() {
  return (
    <CurvedSection>
      <Container className="px-0 md:px-[80px]">
        <h2 className="mt-0 md:mt-[70px] mb-[28px] md:mb-[100px] text-center text-[28px] md:text-[48px] font-semibold">
          {aboutContent.overview.title}
        </h2>
        <div className="grid gap-[24px] md:gap-[32px] border-t border-divider-subtle md:grid-cols-2 xl:grid-cols-4">
          {aboutContent.overview.columns.map((column, index) => (
            <p
              key={index}
              className="border-t border-color2 pt-stack-md text-[16px] md:text-[18px] leading-relaxed text-color2"
            >
              {column}
            </p>
          ))}
        </div>
      </Container>
    </CurvedSection>
  );
}
