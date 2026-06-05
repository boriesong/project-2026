import type { HTMLAttributes, ReactNode } from "react";

export interface ListTextProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** 좌측 아이콘 (예: `<Mobile size="xsmall" />`). 16px 권장. */
  icon?: ReactNode;
  children: ReactNode;
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function ListText({
  icon,
  children,
  className,
  ...props
}: ListTextProps) {
  return (
    <div
      className={cn(
        "flex w-[280px] items-center gap-2 rounded-[var(--radius-12)] bg-surface-primary-02 px-4 py-2",
        className
      )}
      {...props}
    >
      {icon}
      <p className="body-reading-small-regular whitespace-nowrap text-text-primary">
        {children}
      </p>
    </div>
  );
}
