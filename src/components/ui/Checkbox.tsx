import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
  error?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const generatedId = useId();
    const checkboxId = id ?? generatedId;

    return (
      <div className="grid gap-stack-sm">
        <div className="flex items-start gap-stack-sm">
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${checkboxId}-error` : undefined}
            className={cn(
              "w-[20px] h-[20px] shrink-0 rounded-small border-textdark accent-color1 focus-visible:ring-2 focus-visible:ring-color1 focus-visible:outline-none",
              className,
            )}
            {...props}
          />
          <label htmlFor={checkboxId} className="text-left text-small font-semibold text-textdark">
            {label}
          </label>
        </div>
        {error ? (
          <p id={`${checkboxId}-error`} className="text-color1">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);

Checkbox.displayName = "Checkbox";
