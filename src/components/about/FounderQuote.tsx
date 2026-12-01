import { Container } from "@/components/layout/Container";
import { aboutContent } from "@/content/about";

export function FounderQuote() {
  const founder = aboutContent.founder;
  return (
    <section className="bg-bg1 pb-pad-lg">
      <Container>
        <blockquote className="grid gap-pad-md rounded-large border border-textlight bg-bgwhite p-pad-md sm:p-pad-lg">
          <div className="flex items-center gap-pad-xs">
            <span className="flex h-[90px] w-[90px] shrink-0 items-center justify-center rounded-full bg-color2 text-header text-bgwhite">
              {founder.initials}
            </span>
            <div>
              <h2 className="text-founder-name font-semibold">{founder.name}</h2>
              <p className="text-title text-color1">{founder.role}</p>
            </div>
          </div>
          <p className="border-l-4 border-color1 pl-pad-xs text-founder-quote italic">
            {`“${founder.quote}”`}
          </p>
        </blockquote>
      </Container>
    </section>
  );
}
