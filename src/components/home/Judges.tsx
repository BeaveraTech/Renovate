import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { homeContent } from "@/content/home";

export function Judges() {
  return (
    <>
      <div className="hidden h-stack-xl bg-bgwhite md:block"></div>
      <Section background="color2">
        <Container>
          <div className="mb-[24px] flex flex-col gap-stack-sm md:flex-row md:items-center md:justify-between">
            <h2 className="mb-[20px] text-[38px] leading-[47px] text-offwhite">
              {homeContent.judges.title}
            </h2>
            <p className="text-[16px] text-[#BEC4CB] md:max-w-prose">
              {homeContent.judges.description}
            </p>
          </div>
          <div className="mb-stack-lg flex flex-wrap justify-center gap-[16px] border-y border-divider-subtle py-[24px]">
            {homeContent.judges.items.map((judge) => {
              const imagePath = join(process.cwd(), "public", judge.image.src.replace(/^\/+/, ""));
              const imageExists = existsSync(imagePath);

              return (
                <article
                  key={judge.image.src}
                  className="relative w-full shrink-0 basis-[calc((100%_-_16px)_/_2)] md:basis-[calc((100%_-_32px)_/_3)] xl:basis-[calc((100%_-_64px)_/_5)]"
                >
                  <div className="relative mb-stack-sm aspect-judge-portrait overflow-hidden rounded-medium bg-color3">
                    {imageExists && judge.image.src ? (
                      <Image
                        src={judge.image.src}
                        alt={judge.image.alt}
                        fill
                        sizes="(max-width: 767px) 42vw, (max-width: 1279px) 45vw, 20vw"
                        className="object-cover"
                        loading="lazy"
                      />
                    ) : null}
                  </div>
                  <span
                    aria-hidden="true"
                    className="mb-stack-sm block w-pad-lg border-t border-color1"
                  />
                  {judge.name ? (
                    <h3 className="font-heading font-semibold text-bgwhite">{judge.name}</h3>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="mb-stack-sm block h-rule-thickness w-rule-small bg-color1"
                    />
                  )}
                  {judge.role ? (
                    <p className="text-textlight">{judge.role}</p>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="mb-stack-sm block h-rule-thickness w-rule-large bg-color1"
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
