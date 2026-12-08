import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Container } from "@/components/layout/Container";
import { ShowBadgeBand } from "@/components/layout/ShowBadgeBand";
import { Logo } from "@/components/ui/Logo";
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
    <div className="bg-forest pb-section">
      <section className="bg-cream-warm py-[20px] md:py-[48px]">
        <Container>
          <div className="grid gap-gap lg:grid-cols-2 lg:items-stretch">
            <div className="order-2 grid content-start gap-stack-sm lg:order-1">
              <div className="relative aspect-about-hero-main overflow-hidden rounded-hero bg-bg2">
                {existsSync(mainImagePath) ? (
                  <Image
                    src={aboutContent.hero.mainImage.src}
                    alt={aboutContent.hero.mainImage.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 560px"
                    className="h-[202px] object-cover"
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
              <div className="relative aspect-about-hero-strip overflow-hidden rounded-hero bg-bg2">
                {existsSync(stripImagePath) ? (
                  <Image
                    src={aboutContent.hero.stripImage.src}
                    alt={aboutContent.hero.stripImage.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 560px"
                    className="h-[77px] object-cover"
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
            <div className="order-2 flex items-center rounded-[32px] bg-color2 p-[24px] text-[16px] leading-[26px] text-textlight md:text-[20px] md:leading-[37px] lg:order-2">
              <p>{aboutContent.hero.paragraph}</p>
            </div>
          </div>
        </Container>
      </section>
      <ShowBadgeBand label={homeContent.hero.badge} />
    </div>
  );
}
