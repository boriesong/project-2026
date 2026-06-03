import type { HTMLAttributes, ReactNode } from "react";
import { ListText } from "../../ContentsAsset";

export interface ListTextGroupItem {
  icon?: ReactNode;
  text: ReactNode;
}

export interface ListTextGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  items: ListTextGroupItem[];
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function ListTextGroup({
  items,
  className,
  ...props
}: ListTextGroupProps) {
  return (
    <div
      className={cn("flex w-[280px] flex-col items-start gap-2", className)}
      {...props}
    >
      {items.map((item, i) => (
        <ListText key={i} icon={item.icon} className="w-full">
          {item.text}
        </ListText>
      ))}
    </div>
  );
}
