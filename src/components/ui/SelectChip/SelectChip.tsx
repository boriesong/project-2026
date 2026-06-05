import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface SelectChipProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  active?: boolean;
  /**
   * 텍스트 굵기. 기본 "semibold"(label-small-semibold, SelectChip 단독 스펙).
   * ContentsArea/chipGroup variant 등 Medium 표기가 필요한 곳은 "medium" 사용.
   */
  weight?: "semibold" | "medium";
  /** @internal Force visual state for design docs/stories. Don't use in production. */
  _visualState?: "pressed";
  children?: ReactNode;
}

// max-w-[196px] 는 Figma space 스케일 외 직값 — 디자인 원본 반영.
const BASE =
  "inline-flex gap-1 items-center justify-center max-w-[196px] min-h-8 min-w-14 px-3 py-1.5 rounded-[var(--radius-circle)] cursor-pointer disabled:cursor-not-allowed";

const WEIGHT = {
  semibold: "label-small-semibold",
  medium: "label-small-medium",
} as const;

const INACTIVE_DEFAULT =
  "bg-chip-fill-inactive-default text-text-secondary-01 active:bg-chip-fill-inactive-pressed";
const ACTIVE_DEFAULT =
  "bg-fill-primary text-text-inverse active:bg-fill-primary-pressed";
const INACTIVE_PRESSED = "bg-chip-fill-inactive-pressed text-text-secondary-01";
const ACTIVE_PRESSED = "bg-fill-primary-pressed text-text-inverse";

const DISABLED = "disabled:bg-fill-disabled-01 disabled:text-text-disabled-01";

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function SelectChip({
  active = false,
  weight = "semibold",
  _visualState,
  className,
  type = "button",
  children,
  ...props
}: SelectChipProps) {
  const stateClasses =
    _visualState === "pressed"
      ? active
        ? ACTIVE_PRESSED
        : INACTIVE_PRESSED
      : active
      ? ACTIVE_DEFAULT
      : INACTIVE_DEFAULT;
  return (
    <button
      type={type}
      aria-pressed={active}
      className={cn(BASE, WEIGHT[weight], stateClasses, DISABLED, className)}
      {...props}
    >
      {children}
    </button>
  );
}
