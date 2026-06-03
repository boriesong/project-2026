import type { HTMLAttributes } from "react";
import { StatusBar } from "../StatusBar";
import { TopNavigation, type TopNavigationProps } from "../TopNavigation";

export interface TopAreaProps extends HTMLAttributes<HTMLDivElement> {
  /** 상태바 시간. 기본 "9:41". */
  time?: string;
  /** 하단 네비게이션(type=menu)에 전달할 props. */
  navigationProps?: Omit<TopNavigationProps, "type">;
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/**
 * 모바일 화면 최상단 영역. iOS 상태바 + 상단 네비게이션(menu variant)을 세로로 조합.
 * w-[360px]: 모바일 프레임 고정 폭(StatusBar 원본 치수와 동일, 토큰 외).
 */
export function TopArea({
  time = "9:41",
  navigationProps,
  className,
  ...props
}: TopAreaProps) {
  return (
    <div
      className={cn("flex w-[360px] flex-col items-start", className)}
      {...props}
    >
      <StatusBar time={time} />
      <TopNavigation type="menu" {...navigationProps} />
    </div>
  );
}
