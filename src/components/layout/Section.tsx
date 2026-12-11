import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  background?: "bg1" | "bg2" | "bgwhite" | "color2" | "color3";
  curved?: boolean;
}

export function Section({
  children,
  className,
  background = "bg1",
  curved = false,
  ...props
}: SectionProps) {
  const backgrounds = {
    bg1: "bg-bg1",
    bg2: "bg-bg2",
    bgwhite: "bg-bgwhite",
    color2: "bg-color2",
    color3: "bg-color3",
  };

  return (
    <section
      className={cn(
        "py-[40px]",
        backgrounds[background],
        curved && "section-curve relative z-10 -mt-section",
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
