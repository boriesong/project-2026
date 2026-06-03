import type { HTMLAttributes } from "react";

export interface ThumbnailProps extends HTMLAttributes<HTMLDivElement> {
  /** 생략 시 Figma 자산(`/images/home/thumbnail-avatar.png`, 슬롯 48px 의 2x) 자동 사용. */
  src?: string;
  alt?: string;
}

// Figma node 40057217:76281 (ContentsAsset/Thumbnail) 의 안심QR 아바타.
// 소스 라스터: Figma MCP raw asset(원본 198×198) → sips -z 96 96 다운샘플 (슬롯 48px 의 2x).
const DEFAULT_SRC = "/images/home/thumbnail-avatar.png";

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Thumbnail({
  src,
  alt = "",
  className,
  ...props
}: ThumbnailProps) {
  return (
    <div
      className={cn(
        "relative size-12 overflow-clip rounded-[var(--radius-circle)] border border-solid border-border-secondary-01",
        className
      )}
      {...props}
    >
      <img
        src={src ?? DEFAULT_SRC}
        alt={alt}
        className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
      />
    </div>
  );
}
