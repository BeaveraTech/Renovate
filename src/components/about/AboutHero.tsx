import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Container } from "@/components/layout/Container";
import { ShowBadgeBand } from "@/components/layout/ShowBadgeBand";
import { aboutContent } from "@/content/about";
import { homeContent } from "@/content/home";

export function AboutHero() {
  const mainImagePath = join(
    process.cwd(),
    "public",
    aboutContent.hero.mainImage.src.replace(/^\/+/, ""),
  );
  const stripImagePath = join(
    process.cwd(),
    "public",
    aboutContent.hero.stripImage.src.replace(/^\/+/, ""),
  );

  return (
    <div className="bg-[#24483D] pb-pad-lg">
      <section className="bg-[#F3E7D0] pt-pad-md pb-pad-lg">
        <Container>
          <h1 className="mb-pad-md font-heading text-[200px] leading-[100%] font-bold whitespace-nowrap text-color2">
            Renovate<span className="text-color1">.</span>
          </h1>
          <div className="grid gap-pad-md lg:grid-cols-2 lg:items-stretch">
            <div className="grid content-start gap-pad-xs">
              <div className="relative aspect-about-hero-main overflow-hidden rounded-[32px] bg-bg2">
                {existsSync(mainImagePath) ? (
                  <Image
                    src={aboutContent.hero.mainImage.src}
                    alt={aboutContent.hero.mainImage.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 560px"
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={aboutContent.hero.mainImage.alt}
                    className="absolute inset-0 bg-bg2"
                  />
                )}
              </div>
              <div className="relative aspect-about-hero-strip overflow-hidden rounded-[32px] bg-bg2">
                {existsSync(stripImagePath) ? (
                  <Image
                    src={aboutContent.hero.stripImage.src}
                    alt={aboutContent.hero.stripImage.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 560px"
                    className="object-cover"
                    style={{
                      objectPosition: "var(--object-position-about-hero-strip)",
                    }}
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={aboutContent.hero.stripImage.alt}
                    className="absolute inset-0 bg-bg2"
                  />
                )}
              </div>
            </div>
            <div className="flex items-center rounded-large bg-color2 p-pad-md text-[25px] text-textlight lg:p-pad-lg">
              <p>{aboutContent.hero.paragraph}</p>
            </div>
          </div>
        </Container>
      </section>
      <ShowBadgeBand label={homeContent.hero.badge} />
    </div>
  );
}
