import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect } from "@storybook/test";
import { Home, HomeFill } from "../../icons";
import { BottomCombi } from "./BottomCombi";
import type {
  BottomNavigationItemData,
  BottomNavigationProps,
} from "./BottomNavigation";

const ITEMS: BottomNavigationItemData[] = Array.from({ length: 5 }, () => ({
  label: "레이블",
  icon: createElement(Home),
  activeIcon: createElement(HomeFill),
}));

/** TopNavigation.test 와 동일한 스모크 테스트 전략(미설치 러너 대응). */
function renderToNode(props: Partial<BottomNavigationProps> = {}) {
  const container = document.createElement("div");
  const root = createRoot(container);
  act(() => {
    root.render(createElement(BottomCombi, { items: ITEMS, ...props }));
  });
  return { container, root };
}

export function runBottomCombiSmokeTests() {
  // BottomNavigation(nav + 아이템 5개) + HomeIndicator(장식 바) 모두 렌더.
  {
    const { container, root } = renderToNode({ activeIndex: 2 });
    expect(container.querySelector("nav")).not.toBeNull();
    expect(container.querySelectorAll("button").length).toBe(5);
    // HomeIndicator 핸들 바(aria-hidden span) 존재.
    expect(container.querySelector("span[aria-hidden='true']")).not.toBeNull();
    act(() => root.unmount());
  }
}

if (
  typeof import.meta !== "undefined" &&
  (import.meta as { vitest?: unknown }).vitest
) {
  runBottomCombiSmokeTests();
}
