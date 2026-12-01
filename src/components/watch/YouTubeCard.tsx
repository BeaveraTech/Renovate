import Link from "next/link";
import { socialLinks } from "@/config/site";
import { watchContent } from "@/content/watch";
import { YouTubeIcon } from "@/components/icons";

export function YouTubeCard() {
  return (
    <section className="rounded-large bg-color2 px-pad-md py-pad-lg text-center text-bgwhite sm:px-pad-lg">
      <div className="mx-auto grid max-w-4xl justify-items-center gap-pad-md">
        <YouTubeIcon className="size-pad-lg text-color1" />
        <h2 className="text-channel-title text-bgwhite">{watchContent.channelTitle}</h2>
        <p className="text-channel-copy">{watchContent.channelDescription}</p>
        <Link
          href={socialLinks.youtube.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-pill bg-color1 px-pad-lg py-pad-xs font-semibold text-bgwhite hover:opacity-90 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
        >
          {watchContent.subscribeLabel}
        </Link>
      </div>
    </section>
  );
}
