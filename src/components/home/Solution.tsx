import { Container } from "@/components/layout/Container";
import { homeContent } from "@/content/home";
import { Section } from "../layout/Section";

export function Solution() {
  return (
    <Section className="bg-bgwhite">
      <Container>
        <div className="relative top-[-90px] z-10 rounded-large border border-color2 bg-bgwhite p-[24px] p-pad-xs text-center shadow-card">
          <div className="rounded-large border border-[#073B3A99] bg-bgwhite p-pad-xs text-center">
            <h2 className="mb-pad-xs text-section-title">{homeContent.solution.title}</h2>
            <p className="text-copy-22 text-textdark">{homeContent.solution.description}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
