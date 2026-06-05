import type { HTMLAttributes, ReactNode } from "react";

export type BannerTitleSize = "sm" | "md" | "lg";

export interface BannerTitleProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  size?: BannerTitleSize;
  title: ReactNode;
  /** lg(날짜) · sm(설명) 에만 노출. md 에서는 무시됨. */
  description?: ReactNode;
}

// 컨테이너 — Figma master 노드 기준. 직값(w-[320px] 등)은 Figma 원본 반영
// (기존 Subtitle 관행과 동일).
// md 는 Figma `CardBanner` 내 인스턴스의 `h-[65px]` 를 채택 — `aspect-[320/74]` 는
// flex 컨테이너에서 콘텐츠 min-height(2 lines × 1.48 + padding ≈ 91px)에 의해
// 무시될 수 있어 결정성 떨어짐.
const CONTAINER: Record<BannerTitleSize, string> = {
  sm: "h-[67px] w-[128px] pt-5 px-3 gap-0.5 text-center",
  md: "h-[65px] w-[280px] pt-5 pb-6 px-5",
  lg: "h-[95px] w-[320px] pt-5 px-5 gap-0.5",
};

const TITLE_TYPO: Record<BannerTitleSize, string> = {
  sm: "body-small-bold",
  md: "body-large-bold",
  lg: "title-medium-bold",
};

// description 은 md 에서는 렌더 안 함 → md 키는 사용 안 됨.
const DESCRIPTION_TYPO: Record<Exclude<BannerTitleSize, "md">, string> = {
  sm: "label-xsmall-medium",
  lg: "label-small-medium",
};

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function BannerTitle({
  size = "lg",
  title,
  description,
  className,
  ...props
}: BannerTitleProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center overflow-hidden",
        CONTAINER[size],
        className
      )}
      {...props}
    >
      {/* CSS spec quirk: flex item 에 `overflow: hidden` 을 걸면 `min-height: auto`
       * 가 min-content 가 아니라 0 으로 바뀜 → flex-shrink 가 발동해서 내부 div 가
       * 가용 공간(md 의 경우 21px)으로 줄어버림. 그 결과 두 번째 <p> 가 클립됨.
       * 외부 wrapper 의 overflow-hidden 만 유지하고 inner 의 것은 제거. */}
      <div
        className={cn(
          TITLE_TYPO[size],
          "w-full text-ellipsis text-text-primary"
        )}
      >
        {title}
      </div>
      {size !== "md" && description != null && (
        <p
          className={cn(
            DESCRIPTION_TYPO[size],
            "w-full text-ellipsis text-text-secondary-01"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
