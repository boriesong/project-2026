import type { HTMLAttributes } from "react";
import logoUrl from "./logo.svg";

export interface LogoProps extends HTMLAttributes<HTMLDivElement> {
  /** 접근성 라벨. 기본 "kt". */
  label?: string;
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/**
 * kt 브랜드 워드마크 로고. Figma 에셋 SVG(`logo.svg`)를 그대로 사용한다.
 * 높이 44px 영역에 수직 중앙 정렬, 좌우 px-2(8px).
 * w-[23px]/h-[18.76px]: kt 워드마크 글리프의 브랜드 자산 고정 치수(토큰 외).
 */
export function Logo({ label = "kt", className, ...props }: LogoProps) {
  return (
    <div className={cn("flex h-11 items-center px-2", className)} {...props}>
      <img src={logoUrl} alt={label} className="block h-[18.76px] w-[23px]" />
    </div>
  );
}
