import Link from "next/link";
import { socialLinks } from "@/config/site";
import { watchContent } from "@/content/watch";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/icons";

const socialCards = [
  { ...socialLinks.instagram, Icon: InstagramIcon },
  { ...socialLinks.tiktok, Icon: TikTokIcon },
  { ...socialLinks.whatsapp, Icon: WhatsAppIcon },
];

export function SocialLinks() {
  return (
    <section className="rounded-large border border-color1 bg-bg1 p-[16px] md:p-card">
      <h2 className="sr-only">{watchContent.socialsTitle}</h2>
      <div className="flex flex-wrap justify-center gap-[12px] md:gap-[24px]">
        {socialCards.map(({ label, handle, href, Icon }) => {
          const contents = (
            <>
              <Icon className="size-5 text-color1" />
              <span className="font-semibold">{label}</span>
              <span className="break-words">{handle}</span>
            </>
          );
          const className =
            "grid min-h-control w-full shrink-0 content-center justify-items-center gap-stack-sm rounded-large bg-color2 p-card text-center text-bgwhite md:basis-[calc((100%_-_24px)_/_2)] lg:basis-[calc((100%_-_48px)_/_3)]";

          return href ? (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label}: ${handle} (opens in a new tab)`}
              className={`${className} transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none`}
            >
              {contents}
            </Link>
          ) : (
            <div
              key={label}
              role="group"
              aria-label={`${label}: ${handle} (link unavailable)`}
              aria-disabled="true"
              className={className}
            >
              {contents}
            </div>
          );
        })}
      </div>
    </section>
  );
}
