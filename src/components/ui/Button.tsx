import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
}

export function Button({
  children,
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-color1 text-bgwhite hover:opacity-90",
    secondary: "bg-color2 text-bgwhite hover:opacity-90",
    outline: "border border-color1 bg-transparent text-color1 hover:bg-color1 hover:text-bgwhite",
  };

  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-pill px-pad-lg py-pad-xs font-semibold focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
