import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface LogoProps extends HTMLAttributes<HTMLSpanElement> {
  compact?: boolean;
}

export function Logo({ compact = false, className, ...props }: LogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline font-heading font-semibold text-color2",
        compact ? "text-title" : "text-header",
        className,
      )}
      {...props}
    >
      Renovate<span className="text-color1">.</span>
    </span>
  );
}
