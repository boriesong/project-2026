import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface TextButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  trailingIcon?: "chevron-right"; // 향후 type 변형 확장 슬롯
  size?: "xsmall"; // 향후 사이즈 변형 확장 슬롯
  /** @internal Force visual state for design docs/stories. Don't use in production. */
  _visualState?: "hover" | "pressed";
  children?: ReactNode;
}

const BASE =
  // min-h-[18px] = font-size 12 × line-height 1.48 ≈ 17.76 ≈ 18. 텍스트 라인박스 최소 강제 (Figma 직값).
  "inline-flex items-center justify-center min-w-12 min-h-[18px] rounded-[var(--radius-4)] caption-medium cursor-pointer";

const STATE = {
  default:
    "bg-fill-tertiary text-text-primary hover:bg-fill-tertiary-hover-01 active:bg-fill-tertiary-pressed-01 disabled:bg-transparent disabled:text-text-disabled-01 disabled:cursor-not-allowed disabled:hover:bg-transparent",
  hover: "bg-fill-tertiary-hover-01 text-text-primary",
  pressed: "bg-fill-tertiary-pressed-01 text-text-primary",
};

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

function ChevronRight() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M4.5 2 L8.5 6 L4.5 10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TextButton({
  trailingIcon: _trailingIcon = "chevron-right",
  size: _size = "xsmall",
  _visualState,
  className,
  type = "button",
  children,
  ...props
}: TextButtonProps) {
  const stateClass = _visualState ? STATE[_visualState] : STATE.default;
  return (
    <button type={type} className={cn(BASE, stateClass, className)} {...props}>
      {children}
      <ChevronRight />
    </button>
  );
}
