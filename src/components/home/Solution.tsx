import { Container } from "@/components/layout/Container";
import { homeContent } from "@/content/home";
import { Section } from "../layout/Section";

export function Solution() {
  return (
    <Section className="bg-bg1 md:bg-bgwhite">
      <Container>
        <div className="relative z-10 -mt-[80px] rounded-large border-0 border-color2 bg-bgwhite p-[20px] text-center shadow-none sm:-mt-[80px] sm:rounded-[28px] sm:p-[24px] md:-mt-[90px] md:border md:shadow-problem-card">
          <div className="p:0 sm: rounded-large border-0 border-[#073B3A99] bg-bgwhite text-center md:border md:p-[20px]">
            <h2 className="mb-[12px] text-[24px] leading-[31px] font-semibold text-color2 sm:mb-[16px] sm:text-[28px] sm:leading-[36px] md:text-[30.73px] md:leading-[42px]">
              {homeContent.solution.title}
            </h2>
            <p className="text-[16px] leading-[25px] tracking-[2%] text-textdark sm:text-[18px] sm:leading-[28px] md:text-[22px] md:leading-[32px]">
              {homeContent.solution.description}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
