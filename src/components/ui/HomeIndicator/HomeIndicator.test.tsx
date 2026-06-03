import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect } from "@storybook/test";
import { HomeIndicator } from "./HomeIndicator";

/**
 * 프로젝트에 별도 테스트 러너(vitest/jest)가 설치돼 있지 않으므로
 * (@testing-library/react 미설치, npm test 스크립트 없음) 미설치 패키지를
 * import 하지 않는 스모크 테스트로 작성한다. 모든 import 는 설치된 패키지
 * (react / react-dom / @storybook/test) 만 사용 → `tsc`(npm run build) 통과.
 */
function renderToNode() {
  const container = document.createElement("div");
  const root = createRoot(container);
  act(() => {
    root.render(createElement(HomeIndicator));
  });
  return { container, root };
}

export function runHomeIndicatorSmokeTests() {
  // throw 없이 렌더 + 핸들 바(장식 span) 존재
  const { container, root } = renderToNode();
  const bar = container.querySelector("span[aria-hidden='true']");
  expect(bar).not.toBeNull();
  act(() => root.unmount());
}

// 향후 vitest 도입 시 자동 실행 (in-source testing).
if (
  typeof import.meta !== "undefined" &&
  (import.meta as { vitest?: unknown }).vitest
) {
  runHomeIndicatorSmokeTests();
}
