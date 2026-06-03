import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect } from "@storybook/test";
import { Home, HomeFill } from "../../icons";
import {
  BottomNavigation,
  type BottomNavigationItemData,
  type BottomNavigationProps,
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
    root.render(createElement(BottomNavigation, { items: ITEMS, ...props }));
  });
  return { container, root };
}

export function runBottomNavigationSmokeTests() {
  // 아이템 개수 = items.length, activeIndex 가 selected.
  {
    const { container, root } = renderToNode({ activeIndex: 2 });
    const buttons = container.querySelectorAll("button");
    expect(buttons.length).toBe(5);
    expect(buttons[2].getAttribute("aria-current")).toBe("page");
    expect(buttons[0].getAttribute("aria-current")).toBeNull();
    expect(container.querySelector("nav")).not.toBeNull();
    act(() => root.unmount());
  }
  // disabled 아이템은 disabled 속성.
  {
    const disabledItems = ITEMS.map((it, i) =>
      i === 1 ? { ...it, disabled: true } : it
    );
    const { container, root } = renderToNode({ items: disabledItems });
    const buttons = container.querySelectorAll("button");
    expect(buttons[1].disabled).toBe(true);
    act(() => root.unmount());
  }
  // onItemClick 콜백 인덱스 전달.
  {
    let clicked = -1;
    const { container, root } = renderToNode({
      onItemClick: (i) => {
        clicked = i;
      },
    });
    const buttons = container.querySelectorAll("button");
    act(() => {
      buttons[3].dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(clicked).toBe(3);
    act(() => root.unmount());
  }
}

if (
  typeof import.meta !== "undefined" &&
  (import.meta as { vitest?: unknown }).vitest
) {
  runBottomNavigationSmokeTests();
}
