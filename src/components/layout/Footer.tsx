"use client";

import Link from "next/link";
import { footerQuickLinks, footerSupportLinks, socialLinks, siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";
import { useModal } from "@/components/modals/ModalProvider";
import { Container } from "./Container";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
  WhatsAppIcon,
  YouTubeIcon,
  XIcon,
} from "@/components/icons";

const socialIconByPlatform = {
  facebook: FacebookIcon,
  twitter: XIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
  whatsapp: WhatsAppIcon,
  youtube: YouTubeIcon,
};

const footerSocialLinks = [
  socialLinks.facebook,
  socialLinks.twitter,
  socialLinks.linkedin,
  socialLinks.instagram,
  socialLinks.tiktok,
  socialLinks.whatsapp,
];

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const { openWaitlist } = useModal();

  return (
    <footer
      className={cn("bg-bgwhite py-pad-xs sm:px-pad-xs md:pt-[56px] md:pb-[50px]", className)}
    >
      <Container>
        <div className="mx-auto grid w-full max-w-screen-xl gap-pad-lg rounded-large border-b-4 border-color2 bg-color3 p-pad-xs text-bgwhite md:grid-cols-2 md:gap-pad-md md:p-pad-lg">
          <div className="col-span-1 max-w-[436px]">
            <Logo />

            <div
              className="mt-pad-xs flex flex-wrap gap-pad-xs"
              role="group"
              aria-label="Social media links"
            >
              {footerSocialLinks.map((social) => {
                const Icon = socialIconByPlatform[social.platform];
                const href: string = social.href;

                return href ? (
                  <Link
                    key={social.platform}
                    href={href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex text-textlight focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
                  >
                    <Icon className="size-7" />
                  </Link>
                ) : (
                  <span
                    key={social.platform}
                    role="img"
                    aria-label={`${social.label} link unavailable`}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-pill text-textlight"
                  >
                    <Icon className="size-5" />
                  </span>
                );
              })}
            </div>
            <p className="text-subtitle mt-pad-xs text-textlight">
              A live show where Nigeria&apos;s top design creatives compete to transform real family
              homes. You watch, you vote, and one family gets a new beginning..
            </p>
            <p className="mt-pad-xs text-textlight">
              Powered by <span className="font-semibold">{siteConfig.company}</span>
            </p>
          </div>

          <div>
            <div className="mt-pad-xs grid w-full gap-pad-lg font-heading md:grid-cols-2 md:gap-0">
              <nav aria-label="Quick links">
                <h2 className="text-bgwhite">Quick Links</h2>
                <ul className="mt-[24px] grid gap-[12px] tracking-[.5px] text-textlight">
                  {footerQuickLinks.map((link) => (
                    <li key={link.label}>
                      {link.href === "#waitlist" ? (
                        <button
                          type="button"
                          onClick={() => openWaitlist()}
                          className="inline-flex min-h-11 items-center text-left focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <Link
                          href={link.href}
                          className="focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Support links">
                <h2 className="text-bgwhite">Support</h2>
                <ul className="mt-[24px] grid gap-[12px] tracking-[.5px] text-textlight">
                  {footerSupportLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <p className="mt-pad-md text-textlight md:col-span-3">
              All rights are reserved. All trademarks, service marks, and logos used on this site
              are the property of RENOVATE. Renovate. is an original of {siteConfig.company}.
            </p>
          </div>
          <p className="mt-pad-md border-t border-color1 pt-pad-lg text-center text-[14px] text-textlight md:col-span-3">
            © 2026 Renovate. All rights reserved. Lagos Nigeria
          </p>
        </div>
      </Container>
    </footer>
  );
}
