import { aboutContent } from "@/content/about";
import { Container } from "../layout/Container";

export function VisionMission() {
  return (
    <Container className="pl-0 pr-0 xl:pl-gutter xl:pr-gutter">
      <section className="grid md:grid-cols-2 mt-0 md:mt-[100px] text-center md:text-left">
        {aboutContent.visionMission.map((item) => (
          <article
            key={item.title}
            className={`${item.background === "color2" ? "bg-color2" : "bg-color3"}`}
          >
            <div
              className={`grid max-w-form content-center gap-stack-sm p-card text-bgwhite ${
                item.background === "color2" ? " bg-color2" : "bg-color3"
              }`}
            >
              <h2 className="text-[20px] md:text-[24px] text-bgwhite">{item.title}</h2>
              <p className="text-[16px] md:text-[20px] text-textlight">{item.description}</p>
            </div>
          </article>
        ))}
      </section>
    </Container>
  );
}
