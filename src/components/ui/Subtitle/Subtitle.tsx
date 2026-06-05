import type { HTMLAttributes } from "react";

export interface SubtitleProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** 첫 번째 줄 텍스트 */
  line1: string;
  /** 두 번째 줄 텍스트 (선택) */
  line2?: string;
}

// w-[360px] / 내부 w-[320px] 는 Figma space 스케일 외 직값 — 디자인 원본 반영.
const BASE = "flex items-center w-[360px] h-[62px] pt-6 pb-4 px-5";
const TEXT = "w-[320px] title-large-bold text-text-primary";

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Subtitle({ className, line1, line2, ...props }: SubtitleProps) {
  return (
    <div className={cn(BASE, className)} {...props}>
      <p className={TEXT}>
        {line1}
        {line2 != null && (
          <>
            <br />
            {line2}
          </>
        )}
      </p>
    </div>
  );
}
