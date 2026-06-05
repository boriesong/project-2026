import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { ChevronRight, DeleteFill } from "../../../../../icons";
import { ButtonArea } from "../../ContentsAsset";

export interface MainAmountRow {
  /** 좌측 레이블명. */
  label: ReactNode;
  /** 우측 금액 숫자(쉼표 포함 문자열 권장). */
  amount: ReactNode;
  /** 단위 텍스트. 기본 "원". */
  unit?: ReactNode;
  /** true 면 critical 컬러로 표시 (환불·차감 등). */
  negative?: boolean;
}

export interface MainProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /**
   * ContentsArea variant. Figma `type` 와 1:1. 기본 "main".
   * "mainDisabled" = 통신요금 상품이 없을 때의 빈 상태(아이콘 + 안내 문구 + 버튼).
   */
  type?: "main" | "mainDisabled";
  /** mainDisabled: 안내 문구. 기본 "이용중인 상품이 없습니다.". */
  emptyText?: ReactNode;
  /** 상단 큰 금액 (Bold 24px). type="main" 에서 필수. */
  totalAmount?: ReactNode;
  /** 큰 금액 단위 (기본 "원"). */
  totalUnit?: ReactNode;
  /** 큰 금액 chevron-right 클릭 핸들러. */
  onTotalClick?: MouseEventHandler<HTMLDivElement>;
  /** 큰 금액 우측 chevron 표시 여부. 기본 true. */
  showTotalChevron?: boolean;
  /** 하단 label / amount 행 목록. */
  rows?: MainAmountRow[];
  /** 하단 액션 버튼 영역 props. 생략 시 ButtonArea 숨김. */
  buttonArea?: {
    primaryLabel: ReactNode;
    secondaryLabel: ReactNode;
    onPrimaryClick?: MouseEventHandler<HTMLButtonElement>;
    onSecondaryClick?: MouseEventHandler<HTMLButtonElement>;
  };
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Main({
  type = "main",
  emptyText = "이용중인 상품이 없습니다.",
  totalAmount,
  totalUnit = "원",
  onTotalClick,
  showTotalChevron = true,
  rows = [],
  buttonArea,
  className,
  ...props
}: MainProps) {
  if (type === "mainDisabled") {
    // 통신요금 상품 없음 — 빈 상태 placeholder + (선택)버튼 영역.
    return (
      <div
        className={cn("flex w-[280px] flex-col items-start gap-3", className)}
        {...props}
      >
        <div className="flex w-full flex-col items-center justify-center gap-3 py-2">
          {/* ic/fill/delete — 채움 원+X, fill-disabled-02 톤 */}
          <DeleteFill
            size="xlarge"
            className="text-[var(--fill-disabled-02)]"
          />
          <p className="label-small-medium text-center text-text-primary">
            {emptyText}
          </p>
        </div>
        {buttonArea && (
          <ButtonArea
            primaryLabel={buttonArea.primaryLabel}
            secondaryLabel={buttonArea.secondaryLabel}
            onPrimaryClick={buttonArea.onPrimaryClick}
            onSecondaryClick={buttonArea.onSecondaryClick}
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={cn("flex w-[280px] flex-col items-start gap-2", className)}
      {...props}
    >
      <div className="flex w-full flex-col gap-3">
        {/* 상단 큰 금액 — Bold 24px + 15px 단위 + chevron-right 20 */}
        <div
          className={cn(
            "flex w-full items-center justify-end gap-[2px]",
            onTotalClick && "cursor-pointer"
          )}
          onClick={onTotalClick}
        >
          <div className="flex min-w-0 flex-1 items-center justify-end gap-[2px] whitespace-nowrap text-text-primary">
            {/* display-size 24 Bold — composite 미존재 → text-2xl + font-bold */}
            <p className="truncate text-right text-2xl font-bold leading-[1.48]">
              {totalAmount}
            </p>
            {/* body2/medium (15, 700) Bold — composite 미존재 → text-[15px] font-bold */}
            <p className="truncate text-[15px] font-bold leading-[1.48]">
              {totalUnit}
            </p>
          </div>
          {showTotalChevron && (
            <ChevronRight size="small" className="shrink-0" />
          )}
        </div>

        {/* 보조 label / amount 행 */}
        {rows.map((row, i) => (
          <div
            key={i}
            className="flex w-full items-center gap-[2px] leading-[1.48]"
          >
            {/* body2/medium (15, 700) Bold */}
            <p className="min-w-0 flex-1 text-[15px] font-bold text-text-primary">
              {row.label}
            </p>
            <div
              className={cn(
                "flex shrink-0 items-center justify-end gap-[2px] whitespace-nowrap text-right",
                row.negative
                  ? "text-text-feedback-critical-01"
                  : "text-text-primary"
              )}
            >
              {/* body2/medium (15, 600) SemiBold */}
              <p className="text-[15px] font-semibold">{row.amount}</p>
              {/* body2/medium (15, 500) Medium */}
              <p className="text-[15px] font-medium">{row.unit ?? "원"}</p>
            </div>
          </div>
        ))}
      </div>

      {buttonArea && (
        <ButtonArea
          primaryLabel={buttonArea.primaryLabel}
          secondaryLabel={buttonArea.secondaryLabel}
          onPrimaryClick={buttonArea.onPrimaryClick}
          onSecondaryClick={buttonArea.onSecondaryClick}
        />
      )}
    </div>
  );
}
