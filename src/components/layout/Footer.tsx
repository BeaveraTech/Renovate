"use client";

import Link from "next/link";
import {
  orderedSocialLinks,
  footerQuickLinks,
  footerSupportLinks,
  siteConfig,
} from "@/config/site";
import { useModal } from "@/components/modals/ModalProvider";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const { openWaitlist } = useModal();

  return (
    <footer className={cn("bg-bgwhite py-0 md:py-[70px]", className)}>
      <Container className="pl-0 pr-0 md:pl-gutter md:pr-gutter">
        <div className="rounded-0 grid gap-stack-lg border-b-4 border-color2 bg-color3 p-card text-bgwhite md:grid-cols-[0.8fr_1.2fr] md:gap-gap md:rounded-large">
          <div className="grid content-start gap-stack-sm">
            <Logo variant="light" />
            <p className="my-[2px] max-w-prose text-[15px] text-textlight">
              {siteConfig.description}
            </p>
            <p className="text-[14px] text-textlight">
              Powered by <span className="font-semibold">{siteConfig.company}</span>
            </p>
            <nav aria-label="Social media links" className="mt-[8px] flex gap-[20px]">
              {orderedSocialLinks.map((social) => (
                <Link
                  key={social.platform}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-textlight focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
                >
                  <SocialIcon platform={social.platform} className="size-6" />
                </Link>
              ))}
            </nav>
          </div>

          <div className="grid grid-cols-2 gap-stack-md font-heading">
            <nav aria-label="Quick links">
              <h2 className="text-[14px] text-bgwhite">Quick Links</h2>
              <ul className="mt-stack-md grid gap-[12px] text-[14px] text-textlight">
                {footerQuickLinks.map((link) => (
                  <li key={link.label}>
                    {link.href === "#waitlist" ? (
                      <button
                        type="button"
                        onClick={() => openWaitlist()}
                        className="text-left focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
                      >
                        {link.label}
                      </button>
                    ) : (
                      <Link
                        href={link.href}
                        className="leading-[20px] focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Support links">
              <h2 className="text-[14px] text-bgwhite">Support</h2>
              <ul className="mt-stack-md grid gap-[12px] text-[14px] text-textlight">
                {footerSupportLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="leading-[20px] focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <p className="text-[14px] text-textlight md:col-span-2">
            All rights are reserved. All trademarks, service marks, and logos used on this site are
            the property of RENOVATE. Renovate. is an original of {siteConfig.company}.
          </p>
          <p className="border-t border-color1 pt-stack-md text-center text-small text-[14px] text-textlight md:col-span-2">
            © 2026 Renovate. All rights reserved. Lagos Nigeria
          </p>
        </div>
      </Container>
    </footer>
  );
}
