import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { ChevronRight } from "../../../../../icons";
import { CardBanner } from "../../../../Banner";
import { Thumbnail } from "../../ContentsAsset";

export interface ListItemBanner {
  src?: string;
  alt?: string;
  title: ReactNode;
  description?: ReactNode;
}

export interface ListItemProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** 좌측 썸네일 이미지 URL. 생략 시 Thumbnail 기본값. */
  thumbnailSrc?: string;
  thumbnailAlt?: string;
  /** 상단 보조 라벨 (예: "안심QR"). */
  label?: ReactNode;
  /** 메인 타이틀. */
  title: ReactNode;
  /** 행 클릭 핸들러. 지정 시 cursor-pointer. */
  onItemClick?: MouseEventHandler<HTMLDivElement>;
  /** 하단 카드 배너 props. 생략 시 배너 숨김. */
  banner?: ListItemBanner;
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function ListItem({
  thumbnailSrc,
  thumbnailAlt,
  label,
  title,
  onItemClick,
  banner,
  className,
  ...props
}: ListItemProps) {
  return (
    <div
      className={cn("flex w-[280px] flex-col items-start gap-3", className)}
      {...props}
    >
      <div
        className={cn(
          "flex w-full items-center gap-3",
          onItemClick && "cursor-pointer"
        )}
        onClick={onItemClick}
      >
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <Thumbnail
            src={thumbnailSrc}
            alt={thumbnailAlt ?? ""}
            className="shrink-0"
          />
          <div className="flex min-w-0 flex-col items-start gap-[2px]">
            {label != null && (
              <p className="label-small-medium whitespace-nowrap text-text-tertiary-01">
                {label}
              </p>
            )}
            {/* body3/reading/small (14, 700) — Bold + lineHeight 1.58 */}
            <p className="whitespace-nowrap font-sans text-sm font-bold leading-[1.58] text-text-primary">
              {title}
            </p>
          </div>
        </div>
        <ChevronRight size="xsmall" className="shrink-0" />
      </div>
      {banner && (
        <CardBanner
          size="md"
          src={banner.src}
          alt={banner.alt ?? ""}
          title={banner.title}
          description={banner.description}
          className="w-full"
        />
      )}
    </div>
  );
}
