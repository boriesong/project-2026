import type { HTMLAttributes } from "react";

export interface HomeIndicatorProps extends HTMLAttributes<HTMLDivElement> {}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function HomeIndicator({ className, ...props }: HomeIndicatorProps) {
  return (
    <div
      // w-[360px]/h-[34px]: 디자인 원본 고정 치수(iOS 홈 인디케이터). pb-2 = 8px = --space-8.
      className={cn(
        "flex h-[34px] w-[360px] flex-col items-center justify-end pb-2 bg-surface-primary-01",
        className
      )}
      {...props}
    >
      {/* w-[139px] h-[5px]: Figma space 스케일 외 직값 — 디자인 원본 핸들 바 치수. */}
      <span
        aria-hidden="true"
        className="h-[5px] w-[139px] rounded-[var(--radius-circle)] bg-fill-primary"
      />
    </div>
  );
}
