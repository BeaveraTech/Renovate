import { aboutContent } from "@/content/about";
import { Container } from "../layout/Container";

export function VisionMission() {
  return (
    <section className="grid md:grid-cols-2">
      {aboutContent.visionMission.map((item) => (
        <article
          key={item.title}
          className={`${item.background === "color2" ? "bg-color2" : "bg-color3"}`}
        >
          <div
            className={`grid max-w-[585px] content-center gap-pad-xs p-pad-lg text-bgwhite ${
              item.background === "color2" ? "ml-auto bg-color2" : "bg-color3"
            }`}
          >
            <h2 className="text-title text-bgwhite">{item.title}</h2>
            <p className="text-title text-[#D0D5DD]">{item.description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
