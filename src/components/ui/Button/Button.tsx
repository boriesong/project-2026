import type { ButtonHTMLAttributes, ReactNode } from "react";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** @internal Force visual state for design system docs/stories. Don't use in production. */
  _visualState?: "hover" | "pressed";
  children?: ReactNode;
}

const BASE =
  "inline-flex items-center justify-center min-w-16 px-3 py-2 overflow-clip whitespace-nowrap text-ellipsis rounded-[var(--radius-circle)] border border-solid label-small-medium cursor-pointer";

const TERTIARY = {
  default:
    "bg-fill-tertiary border-border-primary-01 text-text-primary min-h-10 hover:bg-fill-tertiary-hover-01 active:bg-fill-tertiary-pressed-01 disabled:bg-fill-disabled-01 disabled:border-border-disabled-01 disabled:text-text-disabled-01 disabled:cursor-not-allowed disabled:hover:bg-fill-disabled-01",
  hover:
    "bg-fill-tertiary-hover-01 border-border-primary-01 text-text-primary min-h-10",
  pressed:
    "bg-fill-tertiary-pressed-01 border-border-primary-01 text-text-primary min-h-10",
};

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Button({
  _visualState,
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  const stateClass = _visualState ? TERTIARY[_visualState] : TERTIARY.default;
  return (
    <button type={type} className={cn(BASE, stateClass, className)} {...props}>
      {children}
    </button>
  );
}
