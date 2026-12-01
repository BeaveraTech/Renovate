import { Container } from "@/components/layout/Container";
import { CurvedSection } from "@/components/layout/CurvedSection";
import { aboutContent } from "@/content/about";

export function AboutOverview() {
  return (
    <CurvedSection>
      <Container>
        <h2 className="mt-[70px] mb-pad-lg text-center text-about-overview font-semibold">
          {aboutContent.overview.title}
        </h2>
        <div className="grid gap-pad-md border-t border-divider-subtle pt-pad-lg sm:grid-cols-2 lg:grid-cols-4">
          {aboutContent.overview.columns.map((column, index) => (
            <p
              key={index}
              className="border-t border-color2 pt-[24px] text-title leading-relaxed text-color2"
            >
              {column}
            </p>
          ))}
        </div>
      </Container>
    </CurvedSection>
  );
}
