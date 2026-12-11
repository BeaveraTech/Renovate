import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "cream";
}

export function Badge({ children, className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "bg-color1 text-bgwhite",
    outline: "border border-color1 bg-transparent text-color1",
    cream: "bg-bg1 text-color2",
  };

  return (
    <span
      className={cn(
        "inline-flex rounded-pill px-pad-xs py-stack-sm font-semibold",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
