import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-large border border-textlight bg-bgwhite p-pad-lg shadow-card",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
