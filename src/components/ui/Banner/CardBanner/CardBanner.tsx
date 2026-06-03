import type { HTMLAttributes, ReactNode } from "react";
import { Image } from "../Image";
import { BannerTitle } from "../BannerTitle";

export type CardBannerSize = "sm" | "md" | "lg";

export interface CardBannerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  size?: CardBannerSize;
  /** 생략 시 `Image` 가 size 별 Figma 자산을 자동 사용. */
  src?: string;
  alt?: string;
  title: ReactNode;
  /** lg(날짜) · sm(설명) 에만 노출. md 에서는 무시됨. */
  description?: ReactNode;
}

// 컨테이너 — Figma master. lg 는 컨텐츠 영역 = 이미지 높이(140px) 와 동일,
// BannerTitle 이 absolute 로 상단을 덮음.
const CONTAINER: Record<CardBannerSize, string> = {
  sm: "h-[132px] w-[128px]",
  md: "h-[120px] w-[280px]",
  lg: "h-[140px] w-[320px]",
};

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function CardBanner({
  size = "lg",
  src,
  alt = "",
  title,
  description,
  className,
  ...props
}: CardBannerProps) {
  return (
    <div
      className={cn(
        "relative overflow-clip rounded-[var(--radius-12)]",
        CONTAINER[size],
        className
      )}
      {...props}
    >
      <Image size={size} src={src} alt={alt} />
      {size === "lg" && (
        <BannerTitle
          size="lg"
          title={title}
          description={description}
          className="absolute left-0 top-0"
        />
      )}
      {size === "md" && (
        <BannerTitle
          size="md"
          title={title}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        />
      )}
      {size === "sm" && (
        <BannerTitle
          size="sm"
          title={title}
          description={description}
          className="absolute left-0 top-0"
        />
      )}
    </div>
  );
}
