import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect } from "@storybook/test";
import { TopArea, type TopAreaProps } from "./TopArea";

/** StatusBar.test 와 동일한 스모크 테스트 전략(미설치 러너 대응). */
function renderToNode(props: TopAreaProps = {}) {
  const container = document.createElement("div");
  const root = createRoot(container);
  act(() => {
    root.render(createElement(TopArea, props));
  });
  return { container, root };
}

export function runTopAreaSmokeTests() {
  // StatusBar + 네비게이션(menu) 조합: 시간 + 검색 버튼, 로고 없음
  {
    const { container, root } = renderToNode();
    expect(container.textContent).toContain("9:41");
    expect(container.querySelector('img[alt="kt"]')).toBeNull();
    const labels = Array.from(container.querySelectorAll("button")).map((b) =>
      b.getAttribute("aria-label")
    );
    expect(labels).toContain("검색");
    act(() => root.unmount());
  }
  // time prop 반영
  {
    const { container, root } = renderToNode({ time: "14:30" });
    expect(container.textContent).toContain("14:30");
    act(() => root.unmount());
  }
  // navigationProps 전달 → 메뉴 버튼 노출
  {
    const { container, root } = renderToNode({
      navigationProps: { showMenuButton: true },
    });
    const labels = Array.from(container.querySelectorAll("button")).map((b) =>
      b.getAttribute("aria-label")
    );
    expect(labels).toContain("메뉴");
    act(() => root.unmount());
  }
}

if (
  typeof import.meta !== "undefined" &&
  (import.meta as { vitest?: unknown }).vitest
) {
  runTopAreaSmokeTests();
}
