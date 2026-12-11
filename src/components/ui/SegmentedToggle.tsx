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
    <div className={cn("grid gap-stack-sm", className)}>
      <div
        role="radiogroup"
        aria-label={label}
        className="grid grid-cols-2 gap-[4px] md:gap-[8px] rounded-[10px] bg-panel-muted py-[4px] px-[4px] md:rounded-large md:px-[20px] md:py-[10px]"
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
                "min-h-control text-[10px] md:text-[14px] rounded-large px-[4px] focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 md:px-[16px]",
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
