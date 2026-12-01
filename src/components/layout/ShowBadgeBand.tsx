export interface ShowBadgeBandProps {
  label: string;
}

export function ShowBadgeBand({ label }: ShowBadgeBandProps) {
  return (
    <div className="flex justify-center bg-[#24483D] px-pad-xs py-pad-md">
      <p className="inline-flex items-center gap-pad-xs rounded-pill bg-color2 px-pad-md py-[12px] text-[10px] font-semibold tracking-track1 text-bgwhite sm:text-[14px]">
        <span aria-hidden="true" className="size-hero-dot shrink-0 rounded-full bg-color1" />
        {label}
      </p>
    </div>
  );
}
