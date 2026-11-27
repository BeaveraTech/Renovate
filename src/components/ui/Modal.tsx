"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Modal({ open, onClose, title, description, children, className }: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const focusable = dialog?.querySelector<HTMLElement>(
      "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
    );
    focusable?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialog) return;
      const elements = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
        ),
      ).filter(
        (element) =>
          !element.hasAttribute("disabled") && element.getAttribute("aria-hidden") !== "true",
      );
      if (!elements.length) return;

      const first = elements[0];
      const last = elements[elements.length - 1];
      if (
        event.shiftKey &&
        (document.activeElement === first || !dialog.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || !dialog.contains(document.activeElement))
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 z-9999 flex items-center justify-center bg-color3/80 p-pad-xs"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className={cn(
          "relative max-h-[calc(100dvh-var(--spacing-pad-xs)*2)] scrollbar-none overflow-y-auto rounded-medium bg-bg1 px-pad-xs pt-[90px] pb-pad-lg text-center shadow-card sm:rounded-large sm:px-pad-md md:rounded-[60px] md:px-pad-lg lg:px-[114px]",
          className,
        )}
      >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className="absolute top-[24px] right-[24px] inline-flex h-[32px] w-[32px] rounded-pill bg-textdark text-color2 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none sm:top-[44px] sm:right-[80px]"
        >
          <X aria-hidden="true" className="m-auto text-bgwhite" />
        </button>
        <h2 id={titleId} className="text-title font-bold sm:text-header">
          {title}
        </h2>
        {description ? (
          <p
            id={descriptionId}
            className="mx-auto mt-pad-xs max-w-[650px] text-subtitle sm:text-title"
          >
            {description}
          </p>
        ) : null}
        <div className="mx-auto mt-pad-lg w-full max-w-[650px]">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
