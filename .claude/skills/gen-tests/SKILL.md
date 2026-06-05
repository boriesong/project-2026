---
name: gen-tests
description: "컴포넌트를 분석해 누락된 .test.tsx 스모크 테스트를 생성. vitest 미설치 환경에 맞춰 react/@storybook/test 만 사용."
---

# 컴포넌트 테스트 자동 생성

## 사용 시점

- `@test-writer` 에이전트에서 호출
- 컴포넌트 구현 후 `.test.tsx` 누락분을 채울 때
- `gen-stories`(스토리 생성)의 테스트 대칭

## ⛔ 절대 제약

이 프로젝트에는 **vitest/jest 가 설치돼 있지 않다.** `@testing-library/react` 도 없다.
표준 `describe`/`it`/`render` 를 쓰면 `tsc`(npm run build)가 깨진다.
→ 반드시 기존 스모크 테스트 패턴(아래)을 따른다.

## 절차

1. 대상 컴포넌트의 `.tsx` Props 인터페이스·렌더 출력 분석
2. 기존 `.test.tsx` 하나로 정확한 패턴 확인 (import/렌더/가드)
3. 설치된 패키지만 import: `react`, `react-dom/client`, `@storybook/test`
4. `createRoot` + `act` 로 렌더하는 스모크 테스트 작성
5. `import.meta.vitest` 가드로 in-source 자동 실행 블록 포함
6. `npm run build`(tsc) 통과 확인

## 패턴

```tsx
import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { expect } from "@storybook/test";
import { Component } from "./Component";

function renderToNode(props?: Parameters<typeof Component>[0]) {
  const container = document.createElement("div");
  const root = createRoot(container);
  act(() => root.render(createElement(Component, props)));
  return { container, root };
}

export function runComponentSmokeTests() {
  const { container, root } = renderToNode();
  expect(container.firstElementChild).not.toBeNull();
  act(() => root.unmount());
}

if (
  typeof import.meta !== "undefined" &&
  (import.meta as { vitest?: unknown }).vitest
) {
  runComponentSmokeTests();
}
```

## 규칙

- 기존 `.test.tsx` 는 덮어쓰지 않는다 (누락분만 생성).
- prop 이름/타입은 실제 인터페이스에서 확인한 것만 사용.
- 위치: 컴포넌트 폴더 안, `.tsx` 와 동일 디렉토리.
