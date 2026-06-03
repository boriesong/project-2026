import type { HTMLAttributes, ReactNode } from "react";
import { CardAssetTitle, type CardAssetTitleProps } from "../CardAssetTitle";

export interface CardContentsProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "content"> {
  /** 카드 상단 titleArea — `CardAssetTitle` props 로 제어 (type / 아이콘 유무 / TextButton 유무 / type 라벨). */
  titleArea?: CardAssetTitleProps;
  /** 카드 본문 contentsArea — `ContentsArea` 변형(Main / ListItem / ChipGroup / ListTextGroup / BannerGroup)을 slot 으로 전달. */
  contentsArea?: ReactNode;
  /** titleArea / contentsArea 슬롯을 무시하고 직접 자식 렌더링. */
  children?: ReactNode;
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function CardContents({
  titleArea,
  contentsArea,
  children,
  className,
  ...props
}: CardContentsProps) {
  return (
    <div
      className={cn(
        "flex w-[320px] flex-col items-start justify-center gap-3 overflow-clip rounded-[var(--radius-12)] bg-surface-primary-01 p-5 shadow-elevation-1",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          {titleArea && <CardAssetTitle {...titleArea} />}
          {contentsArea}
        </>
      )}
    </div>
  );
}
