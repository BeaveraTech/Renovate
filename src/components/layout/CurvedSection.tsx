import type { HTMLAttributes, ReactNode } from "react";
import { Section } from "./Section";

export interface CurvedSectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

export function CurvedSection({ children, className, ...props }: CurvedSectionProps) {
  return (
    <Section background="bg1" curved className={className} {...props}>
      {children}
    </Section>
  );
}
