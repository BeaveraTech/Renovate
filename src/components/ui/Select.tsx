import { forwardRef, useId, type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  error?: string;
  labelClassName?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, className, labelClassName, id, ...props }, ref) => {
    const generatedId = useId();
    const selectId = id ?? generatedId;

    return (
      <div className="grid gap-stack-sm">
        <label
          htmlFor={selectId}
          className={cn("text-left font-semibold text-color2", labelClassName)}
        >
          {label}
        </label>
        <select
          ref={ref}
          id={selectId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${selectId}-error` : undefined}
          className={cn(
            "min-h-control w-full rounded-medium border border-textlight bg-bgwhite px-pad-xs text-body text-color2 focus:border-color1 focus:ring-2 focus:ring-color1 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-color1",
            className,
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        {error ? (
          <p id={`${selectId}-error`} className="text-color1">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);

Select.displayName = "Select";
