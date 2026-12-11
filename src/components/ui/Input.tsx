import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
  labelClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className, labelClassName, id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;

    return (
      <div className="grid gap-stack-sm">
        <label
          htmlFor={inputId}
          className={cn("text-[14px] text-left font-semibold text-color2", labelClassName)}
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={descriptionId}
          className={cn(
            "min-h-control w-full rounded-medium border border-textlight bg-bgwhite px-pad-xs text-body text-color2 placeholder:text-textdark focus:border-color1 focus:ring-2 focus:ring-color1 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-color1",
            className,
          )}
          {...props}
        />
        {error ? (
          <p id={descriptionId} className="text-color1">
            {error}
          </p>
        ) : hint ? (
          <p id={descriptionId}>{hint}</p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
