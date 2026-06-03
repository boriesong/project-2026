import type { HTMLAttributes, ReactNode } from "react";
import { Alarm, Menu, Search } from "../../icons";
import { Logo } from "../Logo";

export interface TopNavigationProps extends HTMLAttributes<HTMLElement> {
  /** "logo": 좌측 로고 + 우측 아이콘(흰 배경). "menu": 좌측 비움 + 우측 아이콘(회색 배경). */
  type?: "logo" | "menu";
  /** 좌측 메뉴(햄버거) 버튼 표시. 기본 false. */
  showMenuButton?: boolean;
  /** 우측 알림 아이콘 표시. 기본 true. */
  showAlarm?: boolean;
  /** 우측 검색 아이콘 표시. 기본 true. */
  showSearch?: boolean;
  onMenuClick?: () => void;
  onAlarmClick?: () => void;
  onSearchClick?: () => void;
  /** 우측 아이콘 영역 끝에 덧붙일 커스텀 노드(선택). */
  trailing?: ReactNode;
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

// w-[360px]: Figma 컴포넌트 인스턴스 고정 폭(모바일 프레임). px-4(16px) 좌우 여백.
const BASE = "flex items-center w-[360px] px-4 text-text-primary";
const LOGO_VARIANT = "justify-between min-h-13 py-1 bg-surface-primary-01";
const MENU_VARIANT = "h-13 gap-2 bg-surface-on-white-inverse";

/** 32px 터치 영역에 24px 아이콘을 담은 네비게이션 아이콘 버튼. */
function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-8 items-center justify-center"
    >
      {children}
    </button>
  );
}

function Icons({
  showAlarm,
  showSearch,
  onAlarmClick,
  onSearchClick,
  trailing,
}: Pick<
  TopNavigationProps,
  "showAlarm" | "showSearch" | "onAlarmClick" | "onSearchClick" | "trailing"
>) {
  // gap-0.5 = 2px (--space-2)
  return (
    <div className="flex shrink-0 items-center gap-0.5">
      {showAlarm && (
        <IconButton label="알림" onClick={onAlarmClick}>
          <Alarm size="medium" />
        </IconButton>
      )}
      {showSearch && (
        <IconButton label="검색" onClick={onSearchClick}>
          <Search size="medium" />
        </IconButton>
      )}
      {trailing}
    </div>
  );
}

/**
 * 상단 네비게이션 바. 현재 위치를 안내하고 핵심 기능을 제공하며 화면 최상단에서
 * 브랜드 아이덴티티를 유지한다. `type=logo`는 좌측에 kt 로고(흰 배경),
 * `type=menu`는 좌측을 비운 회색 배경.
 */
export function TopNavigation({
  type = "logo",
  showMenuButton = false,
  showAlarm = true,
  showSearch = true,
  onMenuClick,
  onAlarmClick,
  onSearchClick,
  trailing,
  className,
  ...props
}: TopNavigationProps) {
  const menuButton = showMenuButton && (
    <IconButton label="메뉴" onClick={onMenuClick}>
      <Menu size="medium" />
    </IconButton>
  );

  return (
    <nav
      className={cn(
        BASE,
        type === "logo" ? LOGO_VARIANT : MENU_VARIANT,
        className
      )}
      {...props}
    >
      {type === "logo" ? (
        <div className="flex shrink-0 items-center gap-0.5">
          {menuButton}
          <Logo />
        </div>
      ) : (
        <div className="flex min-w-px flex-1 items-center">{menuButton}</div>
      )}
      <Icons
        showAlarm={showAlarm}
        showSearch={showSearch}
        onAlarmClick={onAlarmClick}
        onSearchClick={onSearchClick}
        trailing={trailing}
      />
    </nav>
  );
}
