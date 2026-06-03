import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect } from "@storybook/test";
import { StatusBar } from "./StatusBar";

/**
 * 프로젝트에 별도 테스트 러너(vitest/jest)가 설치돼 있지 않으므로
 * (@testing-library/react 미설치, npm test 스크립트 없음) 미설치 패키지를
 * import 하지 않는 스모크 테스트로 작성한다. 모든 import 는 설치된 패키지
 * (react / react-dom / @storybook/test) 만 사용 → `tsc`(npm run build) 통과.
 *
 * `import.meta.vitest` 가져온 경우(향후 vitest 도입 시)에만 실제 실행되고,
 * 그 외에는 타입 체크 대상 + 수동 호출 가능한 헬퍼로 남는다.
 */
function renderToNode(time?: string) {
  const container = document.createElement("div");
  const root = createRoot(container);
  act(() => {
    root.render(createElement(StatusBar, time ? { time } : {}));
  });
  return { container, root };
}

export function runStatusBarSmokeTests() {
  // 기본 time "9:41" 렌더
  {
    const { container, root } = renderToNode();
    expect(container.textContent).toContain("9:41");
    act(() => root.unmount());
  }
  // time prop 전달 시 반영
  {
    const { container, root } = renderToNode("14:30");
    expect(container.textContent).toContain("14:30");
    expect(container.textContent).not.toContain("9:41");
    act(() => root.unmount());
  }
}

// 향후 vitest 도입 시 자동 실행 (in-source testing).
if (
  typeof import.meta !== "undefined" &&
  (import.meta as { vitest?: unknown }).vitest
) {
  runStatusBarSmokeTests();
}
