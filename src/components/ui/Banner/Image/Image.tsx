import type { HTMLAttributes } from "react";

export type ImageSize = "sm" | "md" | "lg";

export interface ImageProps extends HTMLAttributes<HTMLDivElement> {
  /** 생략 시 size 에 맞는 Figma 자산(`/images/home/banner-*.png`, 슬롯의 2x)이 자동 적용됨. */
  src?: string;
  alt?: string;
  size?: ImageSize;
}

// Figma 원본 sm/md/lg 컨테이너 치수. Figma space 스케일 외 직값 — 디자인 원본 반영.
const SIZE: Record<ImageSize, string> = {
  sm: "h-[132px] w-[128px]",
  md: "h-[120px] w-[280px]",
  lg: "h-[140px] w-[320px]",
};

// Figma MCP get_screenshot/raster 로 export 한 자산 (슬롯의 2x · public/images/home).
// 소스 라스터: sm=3x 다운샘플(고품질) / lg·md=1x 업스케일(디자이너 측 raster 보강 필요).
const DEFAULT_SRC: Record<ImageSize, string> = {
  sm: "/images/home/banner-chat-alert.png",
  md: "/images/home/banner-credit-card.png",
  lg: "/images/home/banner-sim-card.png",
};

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Image({
  size = "lg",
  src,
  alt = "",
  className,
  ...props
}: ImageProps) {
  return (
    <div
      className={cn("relative overflow-clip", SIZE[size], className)}
      {...props}
    >
      <img
        src={src ?? DEFAULT_SRC[size]}
        alt={alt}
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
      />
    </div>
  );
}
