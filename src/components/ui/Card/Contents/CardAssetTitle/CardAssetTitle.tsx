import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import {
  Refresh,
  ChevronUp,
  BookmarkFill,
  Lock,
  ChevronDown,
} from "../../../../icons";
import { TextButton } from "../../../TextButton";

/** Figma `CardAsset/Title` 의 variant property `type`. */
export type CardAssetTitleType =
  | "labelText"
  | "labelIcon"
  | "labelTextBtn"
  | "labelType"
  | "textOnly";

export interface CardAssetTitleProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** titleArea variant. Figma variant property `type` 와 1:1. 기본 `labelText`. */
  type?: CardAssetTitleType;

  /** 좌측 타이틀 텍스트 (labelText / labelIcon / labelTextBtn 공통). textOnly: 단일 본문 텍스트. */
  title?: ReactNode;

  /** labelText: 우측 보조 텍스트 (예: 적용 기간). 없으면 숨김. */
  date?: ReactNode;
  /** labelText / labelIcon: 하단 본문 텍스트. 없으면 숨김. */
  description?: ReactNode;

  /** labelIcon: 타이틀 옆 보조 아이콘. true=기본 `Refresh`, false=숨김, ReactNode=커스텀. */
  titleIcon?: boolean | ReactNode;
  /**
   * labelIcon: 우측 끝 아이콘. true=기본 `ChevronUp`, false=숨김, ReactNode=커스텀(instance swap).
   * 예: `rightIcon={<Info size="xsmall" />}` 로 ic/line/info 등으로 교체 가능.
   */
  rightIcon?: boolean | ReactNode;
  /** labelIcon: 본문 좌측 아이콘. true=기본 `BookmarkFill`, false=숨김, ReactNode=커스텀. */
  descriptionIcon?: boolean | ReactNode;

  /** labelTextBtn: TextButton 레이블. */
  buttonLabel?: ReactNode;
  onButtonClick?: MouseEventHandler<HTMLButtonElement>;

  /** labelType: 좌측 type 텍스트 (예: "type"). */
  typeLabel?: ReactNode;
  /** labelType: 우측 label 텍스트 (예: "label"). */
  label?: ReactNode;
  /** labelType: 우측 아이콘 슬롯. 생략 시 기본 `<Lock /> <ChevronDown />`. */
  trailingIcons?: ReactNode;
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const DEFAULT_TYPE_TRAILING = (
  <>
    <Lock size="medium" className="shrink-0" />
    <ChevronDown size="medium" className="shrink-0" />
  </>
);

/**
 * Card/Contents 의 titleArea. Figma `CardAsset/Title` (단일 component set) 의
 * `type` variant 를 props 로 제어한다.
 */
export function CardAssetTitle({
  type = "labelText",
  title,
  date,
  description,
  titleIcon,
  rightIcon,
  descriptionIcon,
  buttonLabel,
  onButtonClick,
  typeLabel,
  label,
  trailingIcons,
  className,
  ...props
}: CardAssetTitleProps) {
  if (type === "labelIcon") {
    // undefined → 기본 표시 (true)
    const showTitleIcon = titleIcon === undefined ? true : titleIcon;
    const showRightIcon = rightIcon === undefined ? true : rightIcon;
    const showDescIcon = descriptionIcon === undefined ? true : descriptionIcon;
    return (
      <div
        className={cn("flex w-[280px] flex-col gap-[2px]", className)}
        {...props}
      >
        <div className="flex w-full items-center gap-[2px]">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <p className="title-medium-bold shrink-0 truncate whitespace-nowrap text-text-primary">
              {title}
            </p>
            {showTitleIcon === true ? (
              // Figma 원본: scale-x-flip 처리된 refresh 아이콘
              <Refresh size="xsmall" className="shrink-0" />
            ) : (
              showTitleIcon || null
            )}
          </div>
          {showRightIcon === true ? (
            <ChevronUp size="xsmall" className="shrink-0" />
          ) : (
            showRightIcon || null
          )}
        </div>
        {description != null && (
          <div className="flex w-full items-center gap-[2px]">
            {showDescIcon === true ? (
              // Figma 원본: 본체 red/500, 별 static-white 고정
              <BookmarkFill
                size="xsmall"
                className="shrink-0 text-[var(--red-500)]"
              />
            ) : (
              showDescIcon || null
            )}
            {/* body2/medium (15, 500) — composite utility 미존재 → font-sans + text-[15px] + font-medium */}
            <p className="whitespace-nowrap font-sans text-[15px] font-medium leading-[1.48] text-text-primary">
              {description}
            </p>
          </div>
        )}
      </div>
    );
  }

  if (type === "labelTextBtn") {
    return (
      <div
        className={cn("flex w-[280px] flex-col items-start", className)}
        {...props}
      >
        <div className="flex w-full items-center gap-[2px]">
          <p className="title-medium-bold min-w-0 flex-1 truncate whitespace-nowrap text-text-primary">
            {title}
          </p>
          <TextButton onClick={onButtonClick}>{buttonLabel}</TextButton>
        </div>
      </div>
    );
  }

  if (type === "labelType") {
    return (
      <div
        className={cn("flex w-[280px] items-start gap-3", className)}
        {...props}
      >
        <div className="flex min-w-0 flex-1 items-center gap-[2px]">
          <p className="body-large-bold shrink-0 whitespace-nowrap text-text-primary">
            {typeLabel}
          </p>
          {/* DividerArea — py-1 height 패딩 + 1px 세로 디바이더 */}
          <div className="flex h-full items-center self-stretch py-1">
            <div className="h-full w-px shrink-0 bg-border-secondary-01" />
          </div>
          <p className="body-large-bold shrink-0 truncate whitespace-nowrap text-text-primary">
            {label}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {trailingIcons ?? DEFAULT_TYPE_TRAILING}
        </div>
      </div>
    );
  }

  if (type === "textOnly") {
    // 단일 본문 텍스트만 표시 (상품 안내 등). body3/reading.small (14, 400, 1.58).
    return (
      <div className={cn("flex w-[280px] items-start", className)} {...props}>
        <div className="flex items-center justify-center py-[2px]">
          <p className="body-reading-small-regular text-text-primary">
            {title}
          </p>
        </div>
      </div>
    );
  }

  // type === "labelText" (기본)
  return (
    <div className={cn("flex w-[280px] flex-col gap-1", className)} {...props}>
      <div className="flex items-center gap-[2px] whitespace-nowrap text-text-primary">
        <p className="title-medium-bold min-w-0 flex-1 truncate">{title}</p>
        {date != null && (
          <p className="label-small-semibold shrink-0 truncate">{date}</p>
        )}
      </div>
      {description != null && (
        // body3/small (14, 600) — Figma 합성 토큰. composite utility 미존재 → font-sans + text-sm + font-semibold 로 구성.
        <p className="w-full font-sans text-sm font-semibold leading-[1.48] text-text-tertiary-01">
          {description}
        </p>
      )}
    </div>
  );
}
