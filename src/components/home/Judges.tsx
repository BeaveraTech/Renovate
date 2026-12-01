import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { homeContent } from "@/content/home";

export function Judges() {
  return (
    <>
      <div className="h-[55px] bg-bgwhite"></div>
      <Section background="color2">
        <Container>
          <div className="mb-pad-lg flex flex-col gap-pad-xs pt-[30px] md:flex-row md:items-center md:justify-between">
            <h2 className="text-[28px] text-[#F6F3EB] sm:text-judge-heading">
              {homeContent.judges.title}
            </h2>
            <p className="text-small text-textlight md:max-w-[20%]">
              {homeContent.judges.description}
            </p>
          </div>
          <div className="scrollbar-hidden mx-pad-xs mb-pad-lg flex snap-x snap-mandatory gap-pad-md overflow-x-auto border-y border-divider-subtle px-pad-xs py-pad-lg sm:py-[90px] xl:mx-0 xl:grid xl:grid-cols-5 xl:overflow-visible xl:px-0">
            {homeContent.judges.items.map((judge) => {
              const imagePath = join(process.cwd(), "public", judge.image.src.replace(/^\/+/, ""));
              const imageExists = existsSync(imagePath);

              return (
                <article
                  key={judge.image.src}
                  className="relative w-judge-card-mobile shrink-0 snap-start md:w-judge-card-tablet xl:w-auto"
                >
                  {/* <div className="z-10 opacity-70 bg-color2 absolute top-0 left-0 w-full h-full"></div> */}
                  <div className="relative mb-pad-xs aspect-judge-portrait overflow-hidden rounded-medium bg-color3">
                    {imageExists && judge.image.src ? (
                      <Image
                        src={judge.image.src}
                        alt={judge.image.alt}
                        fill
                        sizes="(max-width: 767px) 60vw, (max-width: 1279px) 30vw, 20vw"
                        className="object-cover"
                        loading="lazy"
                      />
                    ) : null}
                  </div>
                  <span aria-hidden="true" className="mb-pad-xs block h-px w-pad-lg bg-color1" />
                  {judge.name ? (
                    <h3 className="font-heading font-semibold text-bgwhite">{judge.name}</h3>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="mb-pad-xs block h-[4px] w-[80px] bg-color1"
                    />
                  )}
                  {judge.role ? (
                    <p className="text-textlight">{judge.role}</p>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="mb-pad-xs block h-[4px] w-[120px] bg-color1"
                    />
                  )}
                </article>
              );
            })}
          </div>
        </Container>
      </Section>
    </>
  );
}
