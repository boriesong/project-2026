import type { ButtonHTMLAttributes, ReactNode } from "react";

export type BottomNavigationItemState = "default" | "selected" | "disabled";

export interface BottomNavigationItemProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** 라벨 텍스트. */
  label: string;
  /** 기본/비활성 상태 아이콘(line). */
  icon: ReactNode;
  /** 선택 상태 아이콘(fill). 미지정 시 `icon` 사용. */
  activeIcon?: ReactNode;
  /** 시각/동작 상태. 기본 "default". */
  state?: BottomNavigationItemState;
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

// w-[72px]: Figma 원본 고정 아이템 너비. h-14=56(min-height 56). gap-0.5=2(--space-2), px-1=4(--space-4), py-2=8(--space-8).
const BASE =
  "inline-flex h-14 min-h-14 w-[72px] flex-col items-center justify-center gap-0.5 px-1 py-2 label-xsmall-medium cursor-pointer disabled:cursor-not-allowed";

// label-xsmall-medium 유틸은 weight 500(medium)이지만 BottomNavigation 디자인은
// Default/Disabled 600(semibold)·Selected 700(bold) → 토큰 값으로 weight만 override(`!`로 유틸 우선).
const STATE_CLASSES: Record<BottomNavigationItemState, string> = {
  default: "text-text-tertiary-04 font-[var(--font-weight-semibold)]!",
  selected: "text-text-primary font-[var(--font-weight-bold)]!",
  disabled: "text-text-disabled-04 font-[var(--font-weight-semibold)]!",
};

export function BottomNavigationItem({
  label,
  icon,
  activeIcon,
  state = "default",
  className,
  type = "button",
  ...props
}: BottomNavigationItemProps) {
  const isSelected = state === "selected";
  return (
    <button
      type={type}
      disabled={state === "disabled"}
      aria-current={isSelected ? "page" : undefined}
      className={cn(BASE, STATE_CLASSES[state], className)}
      {...props}
    >
      <span aria-hidden="true" className="inline-flex">
        {isSelected ? activeIcon ?? icon : icon}
      </span>
      <span>{label}</span>
    </button>
  );
}
