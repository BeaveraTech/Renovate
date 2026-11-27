"use client";

import { cn } from "@/lib/utils";

export interface SegmentedToggleOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SegmentedToggleProps {
  label: string;
  options: SegmentedToggleOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function SegmentedToggle({
  label,
  options,
  value,
  onChange,
  className,
}: SegmentedToggleProps) {
  return (
    <div className={cn("grid gap-pad-xs", className)}>
      <div
        role="radiogroup"
        aria-label={label}
        className="grid grid-cols-2 gap-pad-xs rounded-medium bg-[#E3E3E3] px-pad-xs py-[10px] sm:gap-pad-md sm:rounded-large sm:px-pad-md"
      >
        {options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={option.disabled}
              onClick={() => onChange(option.value)}
              className={cn(
                "rounded-large px-pad-xs py-[8px] focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 sm:px-pad-md sm:py-pad-xs",
                active
                  ? "bg-color2 text-bgwhite shadow-card"
                  : "border border-textlight text-textdark",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
