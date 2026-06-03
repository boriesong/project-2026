import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect } from "@storybook/test";
import { Logo } from "./Logo";

/**
 * StatusBar.test 와 동일한 스모크 테스트 전략(미설치 러너 대응).
 * 설치된 패키지(react / react-dom / @storybook/test)만 import → `tsc` 통과.
 */
function renderToNode(label?: string) {
  const container = document.createElement("div");
  const root = createRoot(container);
  act(() => {
    root.render(createElement(Logo, label ? { label } : {}));
  });
  return { container, root };
}

export function runLogoSmokeTests() {
  // 기본 label "kt" 의 에셋 이미지 렌더
  {
    const { container, root } = renderToNode();
    const img = container.querySelector("img");
    expect(img).not.toBeNull();
    expect(img?.getAttribute("alt")).toBe("kt");
    act(() => root.unmount());
  }
  // label prop 반영
  {
    const { container, root } = renderToNode("kt 로고");
    const img = container.querySelector("img");
    expect(img?.getAttribute("alt")).toBe("kt 로고");
    act(() => root.unmount());
  }
}

if (
  typeof import.meta !== "undefined" &&
  (import.meta as { vitest?: unknown }).vitest
) {
  runLogoSmokeTests();
}
