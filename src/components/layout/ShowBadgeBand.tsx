export interface ShowBadgeBandProps {
  label: string;
}

export function ShowBadgeBand({ label }: ShowBadgeBandProps) {
  return (
    <div className="z-10 flex justify-center bg-gradient-to-r from-[#12392F] from-0% via-[#24483D] via-48% to-[#082B25] to-100% px-pad-md py-stack-md">
      <p className="inline-flex items-center gap-card rounded-pill bg-color2 px-[12px] py-stack-sm text-[10px] font-semibold tracking-track1 text-bgwhite md:px-[20px] md:text-[20px]">
        <span aria-hidden="true" className="size-hero-dot shrink-0 rounded-full bg-color1" />
        {label}
      </p>
    </div>
  );
}
