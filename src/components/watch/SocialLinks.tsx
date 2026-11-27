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
    <section className="rounded-large border border-color1 bg-bgwhite p-pad-xs sm:p-pad-md">
      <h2 className="sr-only">{watchContent.socialsTitle}</h2>
      <div className="grid gap-pad-xs lg:grid-cols-3">
        {socialCards.map(({ label, handle, href, Icon }) => {
          const contents = (
            <>
              <Icon className="size-5 text-color1" />
              <span className="font-semibold">{label}</span>
              <span className="break-words">{handle}</span>
            </>
          );
          const className =
            "grid min-h-32 content-center justify-items-center gap-pad-xs rounded-large bg-color2 p-pad-md text-center text-bgwhite";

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
