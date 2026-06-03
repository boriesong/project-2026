import {
  BottomNavigation,
  type BottomNavigationProps,
} from "./BottomNavigation";
import { HomeIndicator } from "../HomeIndicator";

export type BottomCombiProps = BottomNavigationProps;

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/**
 * `BottomNavigation`(56) + `HomeIndicator`(34) 합성. 총 높이 90, 너비 360 고정.
 * BottomNavigation 의 모든 props 를 그대로 받는다.
 */
export function BottomCombi({ className, ...props }: BottomCombiProps) {
  return (
    <div className={cn("flex w-[360px] flex-col", className)}>
      <BottomNavigation {...props} />
      <HomeIndicator />
    </div>
  );
}
