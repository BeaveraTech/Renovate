import { Container } from "@/components/layout/Container";
import { aboutContent } from "@/content/about";

export function FounderQuote() {
  const founder = aboutContent.founder;
  return (
    <section className="bg-bg1 pb-[32px] md:pb-[64px]">
      <Container>
        <blockquote className="grid gap-stack-md rounded-large border border-textlight bg-bgwhite p-[20px] md:p-card">
          <div className="flex items-center gap-stack-sm">
            <span className="flex w-[54px] md:w-[90px] h-[54px] md:h-[90px] shrink-0 items-center justify-center rounded-full bg-color2 text-[24px] md:text-header text-bgwhite">
              {founder.initials}
            </span>
            <div>
              <h2 className="text-[16px] md:text-founder-name font-semibold">{founder.name}</h2>
              <p className="text-[12px] md:text-title text-color1">{founder.role}</p>
            </div>
          </div>
          <p className="border-l-4 border-color1 pl-pad-xs text-[16px] md:text-[20px] italic">
            {`“${founder.quote}”`}
          </p>
        </blockquote>
      </Container>
    </section>
  );
}
