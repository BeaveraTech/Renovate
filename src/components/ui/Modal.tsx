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

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  className,
}: ModalProps) {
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
      className={cn(
        "fixed inset-0 z-9999 flex items-center justify-center bg-color3/80 px-gutter md:items-center md:px-gutter md:py-gutter")}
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
          "relative flex h-[var(--modal-max-height)] max-h-[var(--modal-max-height)] w-full flex-col overflow-hidden rounded-large bg-bg1 px-gutter pt-stack-lg text-center shadow-card md:max-w-form md:rounded-large md:px-card md:pt-card lg:h-[var(--modal-desktop-max-height)] lg:max-h-[var(--modal-desktop-max-height)]",
          className,
        )}
      >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
          className={cn(
            "absolute top-gutter right-gutter hidden min-h-control min-w-control items-center justify-center rounded-pill bg-textdark text-color2 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none md:inline-flex")}
        >
          <X aria-hidden="true" className="m-auto text-bgwhite" />
        </button>
        <div className={cn("shrink-0")}>
          <h2
            id={titleId}
            className={cn(
              "pr-0 text-[24px] md:text-[45px] font-semibold text-color2 md:pr-control")}
          >
            {title}
          </h2>
          {description ? (
            <p
              id={descriptionId}
              className={cn(
                "mx-auto mt-stack-sm max-w-form text-section-description text-textdark")}
            >
              {description}
            </p>
          ) : null}
        </div>
        <div
          className={cn(
            "mx-auto mt-stack-lg flex min-h-0 w-full max-w-form flex-1 flex-col")}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
