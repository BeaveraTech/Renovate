"use client";

import { cn } from "@/lib/utils";

export interface CookieSwitchProps {
  checked: boolean;
  labelId: string;
  descriptionId: string;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
}

export function CookieSwitch({
  checked,
  labelId,
  descriptionId,
  disabled = false,
  onChange,
}: CookieSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-disabled={disabled || undefined}
      aria-labelledby={labelId}
      aria-describedby={descriptionId}
      onClick={() => {
        if (!disabled) onChange?.(!checked);
      }}
      className="inline-flex min-h-control min-w-control items-center justify-center rounded-pill focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none"
    >
      <span
        aria-hidden="true"
        className={cn(
          "flex h-stack-sm w-control items-center rounded-pill transition-colors",
          checked ? "justify-end bg-color2" : "justify-start bg-textdark/40",
          disabled && "opacity-75",
        )}
      >
        <span className="size-stack-sm rounded-full bg-bgwhite shadow-card" />
      </span>
    </button>
  );
}
