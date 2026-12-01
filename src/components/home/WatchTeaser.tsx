"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { useModal } from "@/components/modals/ModalProvider";
import { homeContent } from "@/content/home";

export function WatchTeaser() {
  const { openWaitlist } = useModal();
  const content = homeContent.watch;

  return (
    <Section background="color2" className="text-bgwhite">
      <Container className="py-[70px]">
        <div className="mx-auto grid w-full min-w-0 grid-cols-1 gap-pad-xs text-center">
          <h2 className="min-w-0 text-header text-bgwhite">{content.title}</h2>
          <p className="mx-auto max-w-[1122px] text-body text-textlight sm:text-[18px]">
            {content.description}
          </p>
          <div
            role="img"
            aria-label={content.teaserImageAlt}
            className="mx-auto mt-pad-xs flex aspect-video w-full max-w-3xl flex-col justify-between rounded-large border border-color1 bg-color3 p-pad-md text-left"
          >
            <div className="grid justify-items-start gap-pad-xs">
              <span className="rounded-pill bg-color1 px-pad-xs py-pad-xs font-semibold text-bgwhite">
                {content.teaserBadge}
              </span>
              <p className="text-textlight">{content.teaserCaption}</p>
            </div>
            <Play aria-hidden="true" className="mx-auto h-pad-lg w-pad-lg text-color1" />
            <div className="flex justify-between gap-pad-xs text-textlight">
              <span>{content.teaserTitle}</span>
              <span>{content.channelName}</span>
            </div>
          </div>
          <div className="mt-pad-xs flex flex-col justify-center gap-pad-xs sm:flex-row">
            <Link
              href="/watch"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-pill bg-color1 px-pad-lg py-pad-xs font-semibold text-bgwhite hover:opacity-90 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none sm:w-auto"
            >
              {content.subscribeLabel}
            </Link>
            <Button
              variant="outline"
              className="w-full border-bgwhite text-bgwhite hover:bg-bgwhite hover:text-color2 sm:w-auto"
              onClick={() => openWaitlist()}
            >
              {content.notifyLabel}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
