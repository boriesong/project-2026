import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { SelectChip } from "../../../../SelectChip";

export interface ChipGroupItem {
  label: ReactNode;
  active?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export interface ChipGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  chips: ChipGroupItem[];
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function ChipGroup({ chips, className, ...props }: ChipGroupProps) {
  return (
    <div
      className={cn(
        "flex w-[280px] flex-wrap items-start content-start gap-2",
        className
      )}
      {...props}
    >
      {chips.map((chip, i) => (
        <SelectChip
          key={i}
          weight="medium"
          active={chip.active}
          onClick={chip.onClick}
        >
          {chip.label}
        </SelectChip>
      ))}
    </div>
  );
}
