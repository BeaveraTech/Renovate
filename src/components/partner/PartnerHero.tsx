"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { useModal } from "@/components/modals/ModalProvider";
import { partnerContent } from "@/content/partner";

export function PartnerHero() {
  const { openPartnerPack } = useModal();
  return (
    <section className="bg-bgwhite py-[36px] md:py-[70px]">
      <Container className="grid items-center gap-gap lg:grid-cols-2">
        <div className="grid gap-stack-sm">
          <h1 className="max-w-prose text-[24px] md:text-[51px]">{partnerContent.hero.title}</h1>
          <p className="text-[16px] md:text-[24px]">{partnerContent.hero.description}</p>
          <Button variant="secondary" className="w-full" onClick={openPartnerPack}>
            {partnerContent.hero.buttonLabel}
          </Button>
        </div>
        <Image
          src={partnerContent.hero.mainImage.src}
          alt={partnerContent.hero.mainImage.alt}
          width={partnerContent.hero.mainImage.width}
          height={partnerContent.hero.mainImage.height}
          sizes="(min-width: 1024px) 384px, 100vw"
          className="mx-auto h-auto w-full max-w-sm"
          loading="eager"
        />
      </Container>
    </section>
  );
}
