import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function Container({ children, className, ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-pad-xs", className)}
      style={{ maxWidth: "var(--container-max-width)" }}
      {...props}
    >
      {children}
    </div>
  );
}
