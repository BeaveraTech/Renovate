import { Container } from "@/components/layout/Container";
import { CurvedSection } from "@/components/layout/CurvedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeContent } from "@/content/home";
import { Section } from "../layout/Section";

export function Solution() {
  return (
    <Section className="bg-bgwhite">
      <Container>
        <div className="relative top-[-90px] z-10 rounded-large border border-color2 bg-bgwhite p-[24px] p-pad-xs text-center shadow-card">
          <div className="rounded-large border border-[#073B3A99] bg-bgwhite p-pad-xs text-center">
            <h2 className="mb-pad-xs text-[30px]">{homeContent.solution.title}</h2>
            <p className="text-[22px] text-textdark">{homeContent.solution.description}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
