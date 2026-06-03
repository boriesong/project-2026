import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { Button } from "../../../../Button";

export interface ButtonAreaProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  primaryLabel: ReactNode;
  secondaryLabel: ReactNode;
  onPrimaryClick?: MouseEventHandler<HTMLButtonElement>;
  onSecondaryClick?: MouseEventHandler<HTMLButtonElement>;
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function ButtonArea({
  primaryLabel,
  secondaryLabel,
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
