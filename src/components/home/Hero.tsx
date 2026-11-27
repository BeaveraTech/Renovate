"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { ShowBadgeBand } from "@/components/layout/ShowBadgeBand";
import { useModal } from "@/components/modals/ModalProvider";
import { homeContent } from "@/content/home";

export function Hero() {
  const { openWaitlist } = useModal();

  return (
    <section className="bg-[#24483D] pb-pad-lg">
      <div className="relative isolate md:min-h-[var(--height-home-hero)]">
        <div className="relative h-hero-mobile-image overflow-hidden md:absolute md:inset-0 md:h-auto">
          <Image
            src={homeContent.hero.backgroundImage.src}
            alt={homeContent.hero.backgroundImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "var(--object-position-home-hero)" }}
          />
          {/* <div
            aria-hidden="true"
            className="home-hero-overlay absolute inset-0 hidden md:block"
          /> */}
        </div>
        <Container className="relative z-10 py-pad-lg md:flex md:min-h-[var(--height-home-hero)] md:items-center">
          <div className="w-full space-y-pad-xs md:w-1/2">
            <div className="flex items-center gap-pad-xs text-color1">
              <span aria-hidden="true" className="h-px max-w-[80px] flex-1 bg-color1" />
              <p className="font-semibold">{homeContent.hero.eyebrow}</p>
              <span aria-hidden="true" className="h-px max-w-[80px] flex-1 bg-color1" />
            </div>
            <h1 className="font-display text-hero-mobile font-semibold text-bgwhite md:text-hero-tablet lg:text-hero">
              <span className="block">{homeContent.hero.headline.firstLine}</span>
              <span className="block text-color1">{homeContent.hero.headline.accentLine}</span>
              <span className="block">{homeContent.hero.headline.finalLine}</span>
            </h1>
            <div className="space-y-pad-xs text-textlight">
              {homeContent.hero.descriptions.map((description) => (
                <p key={description}>{description}</p>
              ))}
            </div>
            <div className="flex flex-col gap-pad-xs pt-pad-xs lg:flex-row">
              <Button className="min-h-11 w-full" onClick={() => openWaitlist()}>
                {homeContent.hero.joinLabel}
              </Button>
              <Link
                href="/partner"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-pill border border-bgwhite bg-color2 px-pad-lg py-pad-xs font-semibold text-bgwhite hover:opacity-90 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
              >
                {homeContent.hero.partnerLabel}
              </Link>
            </div>
          </div>
        </Container>
      </div>
      <ShowBadgeBand label={homeContent.hero.badge} />
    </section>
  );
}
