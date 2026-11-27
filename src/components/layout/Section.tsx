import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  background?: "bg2" | "bgwhite" | "color2" | "color3";
}

export function Section({ children, className, background = "bg2", ...props }: SectionProps) {
  const backgrounds = {
    bg2: "bg-bg2",
    bgwhite: "bg-bgwhite",
    color2: "bg-color2",
    color3: "bg-color3",
  };

  return (
    <section className={cn("py-pad-lg", backgrounds[background], className)} {...props}>
      {children}
    </section>
  );
}
