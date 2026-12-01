"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
  WhatsAppIcon,
  XIcon,
  CloseIcon,
} from "@/components/icons";
import { socialLinks } from "@/config/site";
import { successContent } from "@/content/success";

const socialPlatforms = [
  { key: "facebook", Icon: FacebookIcon },
  { key: "twitter", Icon: XIcon },
  { key: "linkedin", Icon: LinkedInIcon },
  { key: "instagram", Icon: InstagramIcon },
  { key: "tiktok", Icon: TikTokIcon },
  { key: "whatsapp", Icon: WhatsAppIcon },
] as const;

export type SuccessVariant = "waitlist" | "partner";

export interface SuccessModalProps {
  open: boolean;
  variant: SuccessVariant;
  onClose: () => void;
  returnFocusElement: HTMLElement | null;
}

export function SuccessModal(props: SuccessModalProps) {
  if (!props.open || typeof document === "undefined") return null;

  return createPortal(<SuccessModalDialog {...props} />, document.body);
}

function SuccessModalDialog({ variant, onClose, returnFocusElement }: SuccessModalProps) {
  const headingId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [entered, setEntered] = useState(false);
  const content = successContent[variant];

  useEffect(() => {
    const frame = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
        ),
      ).filter(
        (element) =>
          !element.hasAttribute("disabled") && element.getAttribute("aria-hidden") !== "true",
      );
      if (!focusableElements.length) return;

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (
        event.shiftKey &&
        (document.activeElement === first || !dialogRef.current.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || !dialogRef.current.contains(document.activeElement))
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (returnFocusElement?.isConnected) returnFocusElement.focus();
    };
  }, [onClose, returnFocusElement]);

  return (
    <div
      className={`fixed inset-0 z-9999 flex items-center justify-center bg-color3/80 p-pad-xs transition-opacity duration-200 motion-reduce:transition-none ${
        entered ? "opacity-100" : "opacity-0"
      }`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        aria-describedby={descriptionId}
        className={`relative max-h-[calc(100dvh-var(--spacing-pad-xs)*2)] w-full max-w-md overflow-y-auto rounded-large bg-bg1 p-pad-md text-center shadow-card transition-[opacity,transform] duration-200 motion-reduce:transition-none sm:p-pad-lg md:min-w-[748px] md:rounded-section-curve ${
          entered ? "scale-100 opacity-100" : "scale-95 opacity-0"
        } md:px-[94px]`}
      >
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close success message"
          onClick={onClose}
          className="absolute top-pad-xs right-pad-xs inline-flex size-11 items-center justify-center rounded-pill text-color2/70 transition-colors hover:text-color2 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
        >
          <CloseIcon className="size-5" />
        </button>

        <p className="text-title font-semibold text-color2">{content.heading}</p>
        <div className="relative mx-auto mt-pad-xs size-18 md:size-24" aria-hidden="true">
          <Image
            src="/svgs/success-check.svg"
            alt=""
            fill
            sizes="3rem"
            className="object-contain"
          />
        </div>
        <h2
          id={headingId}
          aria-live="polite"
          aria-atomic="true"
          className="mt-pad-xs text-section-heading font-semibold text-color2 sm:text-header"
        >
          {content.title}
        </h2>
        <p id={descriptionId} className="mt-pad-xs text-small text-textdark">
          {content.description}
        </p>
        <p className="mt-pad-md text-small font-semibold text-color2">
          {successContent.followLine}
        </p>
        <nav
          aria-label="Follow Renovate on social media"
          className="mt-pad-md grid grid-cols-3 rounded-medium bg-bgwhite p-pad-xs sm:grid-cols-6"
        >
          {socialPlatforms.map(({ key, Icon }) => {
            const social = socialLinks[key];
            return (
              <a
                key={social.platform}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex items-center justify-center rounded-medium text-color1 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
              >
                <Icon className="size-5 md:size-12" />
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
