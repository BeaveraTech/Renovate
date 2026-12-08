import Image from "next/image";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface LogoProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "dark" | "light";
  priority?: boolean;
}

export function Logo({ variant = "dark", priority = false, className, ...props }: LogoProps) {
  return (
    <span
      role="img"
      aria-label="Renovate."
      className={cn("relative inline-flex h-logo w-logo-width", className)}
      {...props}
    >
      <Image
        src={variant === "light" ? "/svgs/logo-light.svg" : "/svgs/logo-dark.svg"}
        alt=""
        fill
        priority={priority}
        sizes="(max-width: 64rem) 8rem, 15.25rem"
        className="object-contain object-left"
      />
    </span>
  );
}
