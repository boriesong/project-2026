import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect } from "@storybook/test";
import { TopNavigation, type TopNavigationProps } from "./TopNavigation";

/** StatusBar.test 와 동일한 스모크 테스트 전략(미설치 러너 대응). */
function renderToNode(props: TopNavigationProps = {}) {
  const container = document.createElement("div");
  const root = createRoot(container);
  act(() => {
    root.render(createElement(TopNavigation, props));
  });
  return { container, root };
}

function buttonLabels(container: HTMLElement) {
  return Array.from(container.querySelectorAll("button")).map((b) =>
    b.getAttribute("aria-label")
  );
}

export function runTopNavigationSmokeTests() {
  // type=logo: kt 로고 렌더 + 기본 알림/검색 버튼
  {
    const { container, root } = renderToNode({ type: "logo" });
    expect(container.querySelector('img[alt="kt"]')).not.toBeNull();
    expect(buttonLabels(container)).toEqual(["알림", "검색"]);
    act(() => root.unmount());
  }
  // type=menu: 로고 없음
  {
    const { container, root } = renderToNode({ type: "menu" });
    expect(container.querySelector('img[alt="kt"]')).toBeNull();
    act(() => root.unmount());
  }
  // showMenuButton: 메뉴 버튼 추가
  {
    const { container, root } = renderToNode({
      type: "menu",
      showMenuButton: true,
    });
    expect(buttonLabels(container)).toContain("메뉴");
    act(() => root.unmount());
  }
  // showAlarm=false: 알림 버튼 제거
  {
    const { container, root } = renderToNode({ showAlarm: false });
    expect(buttonLabels(container)).not.toContain("알림");
    expect(buttonLabels(container)).toContain("검색");
    act(() => root.unmount());
  }
}

if (
  typeof import.meta !== "undefined" &&
  (import.meta as { vitest?: unknown }).vitest
) {
  runTopNavigationSmokeTests();
}
