import Link from "next/link";
import { socialLinks } from "@/config/site";
import { watchContent } from "@/content/watch";
import { YouTubeIcon } from "@/components/icons";

export function YouTubeCard() {
  return (
    <section className="rounded-large bg-color2 p-card text-center text-bgwhite">
      <div className="mx-auto grid max-w-4xl justify-items-center gap-[16px] md:gap-card">
        <YouTubeIcon className="size-[64px] md:size-[100px] text-color1" />
        <h2 className="text-[18px] md:text-[32px] font-bold text-bgwhite">{watchContent.channelTitle}</h2>
        <p className="text-[14px] md:text-[20px] text-textlight">{watchContent.channelDescription}</p>
        <Link
          href={socialLinks.youtube.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-control items-center justify-center rounded-pill bg-color1 px-pad-lg font-semibold text-bgwhite hover:opacity-90 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
        >
          {watchContent.subscribeLabel}
        </Link>
      </div>
    </section>
  );
}
