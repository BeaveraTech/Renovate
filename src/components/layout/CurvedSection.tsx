import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CurvedSectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

export function CurvedSection({ children, className, ...props }: CurvedSectionProps) {
  return (
    <section
      className={cn("section-curve relative z-10 -mt-pad-lg bg-bg1 py-pad-lg", className)}
      {...props}
    >
      {children}
    </section>
  );
}
