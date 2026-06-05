import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { Button } from "../../../../Button";

export interface ButtonAreaProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** 좌측 버튼 레이블. 기본 "레이블". */
  primaryLabel?: ReactNode;
  /** 우측 버튼 레이블. 기본 "레이블". */
  secondaryLabel?: ReactNode;
  onPrimaryClick?: MouseEventHandler<HTMLButtonElement>;
  onSecondaryClick?: MouseEventHandler<HTMLButtonElement>;
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function ButtonArea({
  primaryLabel = "레이블",
  secondaryLabel = "레이블",
  onPrimaryClick,
  onSecondaryClick,
  className,
  ...props
}: ButtonAreaProps) {
  return (
    <div
      className={cn("flex w-[280px] items-center gap-2", className)}
      {...props}
    >
      <Button className="flex-1" onClick={onPrimaryClick}>
        {primaryLabel}
      </Button>
      <Button className="flex-1" onClick={onSecondaryClick}>
        {secondaryLabel}
      </Button>
    </div>
  );
}
