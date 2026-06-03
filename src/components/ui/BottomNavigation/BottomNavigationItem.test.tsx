import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect } from "@storybook/test";
import { Home, HomeFill } from "../../icons";
import {
  BottomNavigationItem,
  type BottomNavigationItemProps,
} from "./BottomNavigationItem";

/** TopNavigation.test 와 동일한 스모크 테스트 전략(미설치 러너 대응). */
function renderToNode(props: Partial<BottomNavigationItemProps> = {}) {
  const container = document.createElement("div");
  const root = createRoot(container);
  act(() => {
    root.render(
      createElement(BottomNavigationItem, {
        label: "레이블",
        icon: createElement(Home),
        activeIcon: createElement(HomeFill),
        ...props,
      })
    );
  });
  return { container, root };
}

export function runBottomNavigationItemSmokeTests() {
  // default: 클릭 가능, aria-current 없음.
  {
    const { container, root } = renderToNode({ state: "default" });
    const button = container.querySelector("button")!;
    expect(button.textContent).toContain("레이블");
    expect(button.disabled).toBe(false);
    expect(button.getAttribute("aria-current")).toBeNull();
    act(() => root.unmount());
  }
  // selected: aria-current=page.
  {
    const { container, root } = renderToNode({ state: "selected" });
    const button = container.querySelector("button")!;
    expect(button.getAttribute("aria-current")).toBe("page");
    act(() => root.unmount());
  }
  // disabled: disabled 속성.
  {
    const { container, root } = renderToNode({ state: "disabled" });
    const button = container.querySelector("button")!;
    expect(button.disabled).toBe(true);
    act(() => root.unmount());
  }
}

if (
  typeof import.meta !== "undefined" &&
  (import.meta as { vitest?: unknown }).vitest
) {
  runBottomNavigationItemSmokeTests();
}
