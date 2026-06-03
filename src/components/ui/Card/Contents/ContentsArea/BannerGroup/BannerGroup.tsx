import type { HTMLAttributes, ReactNode } from "react";
import { CardBanner } from "../../../../Banner";

export interface BannerGroupItem {
  src?: string;
  alt?: string;
  title: ReactNode;
  description?: ReactNode;
}

export interface BannerGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  banners: BannerGroupItem[];
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function BannerGroup({
  banners,
  className,
  ...props
}: BannerGroupProps) {
  return (
    <div
      className={cn("flex w-[300px] items-center gap-3", className)}
      {...props}
    >
      {banners.map((b, i) => (
        <CardBanner
          key={i}
          size="sm"
          src={b.src}
          alt={b.alt ?? ""}
          title={b.title}
          description={b.description}
        />
      ))}
    </div>
  );
}
