"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { useModal } from "@/components/modals/ModalProvider";
import { partnerContent } from "@/content/partner";

export function CraftPartnerCard() {
  const [imageAvailable, setImageAvailable] = useState(true);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { openPartnerPack } = useModal();
  const { title, description, buttonLabel, image } = partnerContent.craftPartner;

  return (
    <Section
      background="bgwhite"
      className="-mb-stack-sm pt-stack-lg"
      aria-labelledby="craft-partner-title"
    >
      <Container>
        <div className="mx-auto w-full rounded-large border border-color2 bg-bgwhite p-pad-xs shadow-problem-card md:w-11/12 md:p-pad-md">
          <div className="grid gap-stack-sm rounded-large border border-[#073B3A99] p-pad-xs sm:p-pad-md md:grid-cols-[30%_minmax(0,1fr)] md:gap-gap">
            <div className="relative aspect-[4/3] overflow-hidden rounded-medium bg-bg1 md:aspect-auto">
              {imageAvailable ? (
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className={`absolute inset-0 size-full object-cover object-[center_40%] ${
                    imageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageAvailable(false)}
                />
              ) : null}
              {!imageAvailable || !imageLoaded ? (
                <span
                  role="img"
                  aria-label={image.alt}
                  className="absolute inset-0 flex items-center justify-center bg-bg1 px-pad-md text-center text-small text-textdark"
                >
                  Craft Partner
                </span>
              ) : null}
            </div>
            <div className="flex flex-col items-start gap-stack-sm py-stack-sm md:py-pad-xs">
              <h2 id="craft-partner-title" className="text-title font-semibold text-color2">
                {title}
              </h2>
              <p className="text-body text-textdark">{description}</p>
              <Button
                variant="secondary"
                className="mt-auto w-full rounded-small"
                onClick={() => {
                  // TODO: replace with a dedicated Craft Partner registration form once designed.
                  openPartnerPack();
                }}
              >
                {buttonLabel}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
