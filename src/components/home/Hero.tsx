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
    <section className="bg-gradient-to-r from-[#12392F] from-0% via-[#24483D] via-48% to-[#082B25] to-100% pb-section">
      <div className="home-hero relative isolate min-h-[693px] md:min-h-[var(--height-home-hero)]">
        <div className="relative h-[693px] overflow-hidden md:absolute md:inset-0 md:h-auto">
          <Image
            src={homeContent.hero.backgroundImage.src}
            alt={homeContent.hero.backgroundImage.alt}
            fill
            priority
            sizes="100vw"
            className="relative object-cover object-[calc(50%_-_80px)_35%] md:object-[var(--object-position-home-hero)]"
            // style={{ objectPosition: "var(--object-position-home-hero)" }}
          />
          <div className="absolute z-10 mt-[32px] flex w-full items-center justify-center gap-card text-color1 md:hidden">
            <span aria-hidden="true" className="w-[30px] border-t border-color1 md:w-[80px]" />
            <p className="font-semibold">{homeContent.hero.eyebrow}</p>
            <span aria-hidden="true" className="w-[30px] border-t border-color1 md:w-[80px]" />
          </div>
          <div aria-hidden="true" className="home-hero-overlay absolute inset-0 block" />
        </div>
        <Container className="home-hero-content absolute bottom-0 z-10 py-section md:relative md:top-0 md:flex md:min-h-[var(--height-home-hero)] md:items-center md:bg-transparent">
          {/* <div
            aria-hidden="true"
            className="home-hero-overlay absolute inset-0 z-10 block md:hidden"
          /> */}
          <div className="w-full max-w-[665px]">
            <div className="hidden items-center gap-card text-color1 md:mb-[24px] md:flex">
              <span aria-hidden="true" className="w-[30px] border-t border-color1 md:w-[80px]" />
              <p className="font-semibold">{homeContent.hero.eyebrow}</p>
              <span aria-hidden="true" className="w-[30px] border-t border-color1 md:w-[80px]" />
            </div>
            <h1 className="mb-pad-md text-hero font-[700] text-bgwhite md:mb-[32px]">
              <span className="font-heading text-[38px] tracking-[3%] sm:text-[48px] lg:text-[60px]">
                {homeContent.hero.headline.firstLine}
              </span>
            </h1>
            <div className="mb-[32px] text-[16px] text-textlight sm:text-[18px] md:mb-[48px] lg:text-[20px]">
              <p>{homeContent.hero.description}</p>
            </div>
            <div className="flex flex-col gap-[12px] pt-pad-xs sm:flex-row sm:gap-card">
              <Button
                className="h-[48px] w-full sm:max-w-[273px] lg:h-[60px]"
                onClick={() => openWaitlist()}
              >
                {homeContent.hero.joinLabel}
              </Button>
              <Link
                href="/partner"
                className="inline-flex h-[48px] w-full items-center justify-center rounded-pill border border-bgwhite bg-color2 px-pad-lg font-semibold text-bgwhite hover:opacity-90 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none sm:max-w-[273px] lg:h-[60px]"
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
