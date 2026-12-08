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
        "mx-auto grid gap-[24px] sm:gap-0",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
      {...props}
    >
      {eyebrow ? <p className="font-semibold text-color1">{eyebrow}</p> : null}
      <h2 className="text-[28px] leading-[37px] md:text-[40px] md:leading-[72px]">{title}</h2>
      {description ? (
        <p className="text-center text-section-description font-regular text-text-medium">
          {description}
        </p>
      ) : null}
    </div>
  );
}
