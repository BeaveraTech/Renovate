import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "cream";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const baseClasses =
  "inline-flex min-h-control items-center justify-center rounded-pill px-[10px] sm:px-[16px] md:px-pad-lg font-semibold focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-color1 text-bgwhite hover:opacity-90",
  secondary: "bg-color2 text-bgwhite hover:opacity-90",
  outline: "border border-color1 bg-transparent text-color1 hover:bg-color1 hover:text-bgwhite",
  cream: "bg-bg1 text-color2 hover:opacity-90",
};

export function buttonClassName(variant: ButtonVariant = "primary", className?: string) {
  return cn(baseClasses, variants[variant], className);
}

export function Button({
  children,
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonClassName(variant, className)} {...props}>
      {children}
    </button>
  );
}
