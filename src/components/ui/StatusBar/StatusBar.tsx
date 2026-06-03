import type { HTMLAttributes } from "react";

export interface StatusBarProps extends HTMLAttributes<HTMLDivElement> {
  /** 좌측에 표시할 시간 문자열. 기본 "9:41". */
  time?: string;
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/* 토큰 외: iOS 상태바 시스템 폰트 예외 (사용자 승인 2026-06-03).
   디자인 토큰 아님 — Apple 시스템 폰트/메트릭을 충실히 재현하기 위한 인라인 스타일. */
const TIME_FONT_STYLE = {
  fontFamily: '-apple-system, "SF Pro", "SF Pro Text", system-ui, sans-serif',
  fontSize: "17px",
  fontWeight: 590,
  lineHeight: "22px",
  textAlign: "center" as const,
};

/** iOS 상태바 우측 인디케이터(셀룰러 신호 + 와이파이 + 배터리).
    모든 path 가 fill="currentColor" 라서 부모의 text-text-primary 색을 추종. */
function StatusLevels() {
  return (
    <div className="flex items-center text-text-primary" aria-hidden="true">
      <svg
        width="78"
        height="13"
        viewBox="0 0 78 13"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 셀룰러 신호 — 점점 커지는 4개 막대 */}
        <rect x="0" y="8" width="3" height="5" rx="1" fill="currentColor" />
        <rect x="5" y="6" width="3" height="7" rx="1" fill="currentColor" />
        <rect
          x="10"
          y="3.5"
          width="3"
          height="9.5"
          rx="1"
          fill="currentColor"
        />
        <rect x="15" y="1" width="3" height="12" rx="1" fill="currentColor" />

        {/* 와이파이 부채꼴 (3겹 호) */}
        <path
          d="M32 3.4c2.7 0 5.2 1 7.1 2.7l-1.6 1.7A8 8 0 0 0 32 5.6a8 8 0 0 0-5.5 2.2l-1.6-1.7A10.4 10.4 0 0 1 32 3.4Z"
          fill="currentColor"
        />
        <path
          d="M32 7.1c1.6 0 3.1.6 4.2 1.6l-1.7 1.8A3.7 3.7 0 0 0 32 9.4c-1 0-1.9.4-2.5 1.1l-1.7-1.8A6.1 6.1 0 0 1 32 7.1Z"
          fill="currentColor"
        />
        <circle cx="32" cy="11.6" r="1.4" fill="currentColor" />

        {/* 배터리 — 외곽 round-rect + 우측 단자 + 내부 채움 */}
        <rect
          x="50.5"
          y="2"
          width="23"
          height="11"
          rx="3"
          stroke="currentColor"
          strokeOpacity="0.4"
          fill="none"
        />
        <rect
          x="52"
          y="3.5"
          width="18"
          height="8"
          rx="1.5"
          fill="currentColor"
        />
        <path
          d="M75 5.2v4.6c.9-.4 1.5-1.3 1.5-2.3S75.9 5.6 75 5.2Z"
          fill="currentColor"
          fillOpacity="0.4"
        />
      </svg>
    </div>
  );
}

export function StatusBar({
  time = "9:41",
  className,
  ...props
}: StatusBarProps) {
  return (
    <div
      // w-[360px]/h-[54px]: 디자인 원본 고정 치수. px-6(24px = --space-24)은 iOS 안전영역 근사값, justify-between 으로 양끝 정렬.
      className={cn(
        "flex h-[54px] w-[360px] items-center justify-between px-6 bg-surface-primary-01",
        className
      )}
      {...props}
    >
      <span className="text-text-primary" style={TIME_FONT_STYLE}>
        {time}
      </span>
      <StatusLevels />
    </div>
  );
}
