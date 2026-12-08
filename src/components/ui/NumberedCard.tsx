import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface NumberedCardProps extends HTMLAttributes<HTMLDivElement> {
  number: string;
  title: string;
  description: string;
  isWide?: boolean
}

export function NumberedCard({
  number,
  title,
  description,
  isWide=true,
  className,
  ...props
}: NumberedCardProps) {
  return (
    <div
      className={cn(
        "w-full rounded-large bg-bgwhite p-[24px] shadow-card md:grid md:grid-cols-[auto_1fr_2fr] md:items-center md:gap-stack-md lg:block",
        className,
      )}
      {...props}
    >
      <div className="mb-[18px] flex items-center gap-stack-sm border-b border-color2/50 pb-[18px] md:col-span-2 md:mb-0 md:mb-[37px] md:border-b-0 md:pb-0 lg:mb-stack-md lg:border-b lg:pb-stack-sm">
        <span className={`${isWide ? "min-w-[90px]" : "min-w-fit"} text-[44px] leading-[54px] font-semibold text-color1 ${isWide ? "md:min-w-[166px]" : "md:min-w-[110px]"} md:border-r md:border-color2/50 md:text-[64px] md:leading-[100%]`}>
          {number}
        </span>
        <h3 className="text-title">{title}</h3>
      </div>
      <p className="text-[16px] leading-[25px] text-textdark md:col-start-3 md:text-[18px] md:leading-[28px] lg:col-start-auto">
        {description}
      </p>
    </div>
  );
}
