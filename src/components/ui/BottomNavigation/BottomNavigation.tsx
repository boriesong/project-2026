import type { HTMLAttributes, ReactNode } from "react";
import { BottomNavigationItem } from "./BottomNavigationItem";

export interface BottomNavigationItemData {
  /** 라벨 텍스트. */
  label: string;
  /** 기본 상태 아이콘(line). */
  icon: ReactNode;
  /** 선택 상태 아이콘(fill). 미지정 시 `icon` 사용. */
  activeIcon?: ReactNode;
  /** 비활성 처리 여부. */
  disabled?: boolean;
}

export interface BottomNavigationProps
  extends Omit<HTMLAttributes<HTMLElement>, "onSelect"> {
  /** 표시할 네비게이션 아이템 목록. */
  items: BottomNavigationItemData[];
  /** 현재 선택된 아이템 인덱스. 없으면 선택 없음. */
  activeIndex?: number;
  /** 아이템 클릭 콜백(클릭한 아이템 인덱스 전달). */
  onItemClick?: (index: number) => void;
}

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

// w-[360px]: 요청에 따른 고정 너비. h-14=56. 상단 보더만(border-t).
const BASE =
  "flex h-14 w-[360px] items-center justify-center border-t border-border-secondary-01 bg-surface-primary-04";

export function BottomNavigation({
  items,
  activeIndex,
  onItemClick,
  className,
  ...props
}: BottomNavigationProps) {
  return (
    <nav
      aria-label="하단 네비게이션"
      className={cn(BASE, className)}
      {...props}
    >
      {items.map((item, i) => {
        const state = item.disabled
          ? "disabled"
          : i === activeIndex
          ? "selected"
          : "default";
        return (
          <BottomNavigationItem
            key={`${item.label}-${i}`}
            label={item.label}
            icon={item.icon}
            activeIcon={item.activeIcon}
            state={state}
            onClick={() => onItemClick?.(i)}
          />
        );
      })}
    </nav>
  );
}
