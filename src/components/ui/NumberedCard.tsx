import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface NumberedCardProps extends HTMLAttributes<HTMLDivElement> {
  number: string;
  title: string;
  description: string;
}

export function NumberedCard({
  number,
  title,
  description,
  className,
  ...props
}: NumberedCardProps) {
  return (
    <div
      className={cn(
        "max-w-[410px] rounded-large bg-bgwhite p-[35px] pt-[60px] shadow-card",
        className,
      )}
      {...props}
    >
      <div className="mb-[37px] flex items-center border-b border-[#073B3A80] pb-[14px]">
        <span className="flex-1 border-r border-[#073B3A80] text-number font-semibold text-color1">
          {number}
        </span>
        <h3 className="flex-1 pl-[24px] text-title">{title}</h3>
      </div>
      <p className="text-copy-18 text-[#737373]">{description}</p>
    </div>
  );
}
