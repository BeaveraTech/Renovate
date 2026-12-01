import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  eyebrow?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  title,
  description,
  eyebrow,
  align = "center",
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mx-auto grid gap-pad-xs",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
      {...props}
    >
      {eyebrow ? <p className="font-semibold text-color1">{eyebrow}</p> : null}
      <h2 className="text-section-heading">{title}</h2>
      {description ? (
        <p className="text-center text-section-description text-[#737373]">{description}</p>
      ) : null}
    </div>
  );
}
