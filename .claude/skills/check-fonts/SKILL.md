---
name: check-fonts
description: "토큰/스타일에 지정된 폰트가 실제로 로드되는지 검증하고, 안 되면 하드코딩 없이 토큰 경유로 앱+Storybook 양쪽에 로드되게 수정한다. 폰트가 system-ui 등 fallback으로 조용히 떨어지는 이슈 점검 시 사용."
---

# 폰트 로드 검증 (Pretendard 등)

## 사용 시점

- "폰트가 토큰엔 있는데 실제로 적용되는지 검토해줘"
- 디자이너 PC에선 멀쩡한데 배포/CI/다른 PC에서 폰트가 달라 보일 때
- `font-family` 토큰은 정의돼 있으나 `@font-face`/웹폰트가 보이지 않을 때

## 핵심 함정 (왜 이 검증이 필요한가)

토큰에 `font-family: "X"` 이름만 있고 실제 폰트 데이터(@font-face/CDN/패키지/로컬파일)가
없어도, **OS에 그 폰트가 설치된 PC에선 정상으로 보임**. 로드 실패는 에러 없이
조용히 `system-ui` 등 fallback으로 대체되므로 놓치기 쉽다.

## 검증 절차

1. **폰트명 토큰 정의 위치 확인** (단일 출처여야 함)
   - `grep -rn 'font-family' src/tokens/`
2. **실제 폰트 데이터 소스가 존재하는가** — 아래 4가지 중 최소 하나:
   - `@font-face` 선언: `grep -rn '@font-face' src/ index.html`
   - 웹폰트 링크(CDN): `grep -rni 'cdn\|woff\|fonts.googleapis\|jsdelivr' index.html src/`
   - npm 패키지: `cat package.json | grep -i 'font\|pretendard'` + `node_modules` 확인
   - 로컬 폰트 파일: `find public -iname '*.woff*'`
3. **적용 지점 양쪽 확인** — 앱과 Storybook은 분리돼 있음:
   - 앱: `index.html`
   - Storybook: `.storybook/preview-head.html` (없으면 폰트 미주입)
4. **body 기본 적용 여부**: composite 유틸을 안 쓰는 요소도 폰트가 먹는지
   - `grep -n 'body' src/index.css` → `font-family: var(--font-sans)` 존재 확인
5. **결과 보고**: 로드 소스가 없으면 "fallback으로 떨어지는 중"이라고 명시

## 수정 시 규칙 (절대)

- 폰트명을 **하드코딩 금지** — 반드시 기존 토큰 `var(--font-sans)` /
  `var(--font-family-pretendard)` 경유로만 적용.
- **@font-face 이름이 토큰의 폰트명과 정확히 일치**하는지 확인.
  (예: Variable판은 `"Pretendard Variable"`, static판은 `"Pretendard"` — 불일치 시 안 먹음.
  토큰이 `"Pretendard"`면 static dynamic-subset CDN 사용.)
- **앱 + Storybook 양쪽** 모두 적용 (`index.html` + `.storybook/preview-head.html`).
- 토큰 추가/변경이 필요하면 단일 출처(`src/tokens/`) 한 곳만 수정.

## 검증 명령

- 빌드: `npm run build`
- 하드코딩 폰트명 미사용 확인: `grep -n '"Pretendard"\|font-family:\s*Pretendard' src/index.css`
  → 결과 없어야 정상 (전부 `var(--*)` 경유)
- 실제 렌더 확인: DevTools Network에서 `*.woff2` 200 응답 + Computed font-family 확인

## 참고 (이 프로젝트 현재 상태, 2026-06-10 기준)

- 토큰: `src/tokens/spacing.css` → `--font-family-pretendard: "Pretendard", system-ui, ...`
- 로드: `index.html` + `.storybook/preview-head.html` 에 Pretendard static
  dynamic-subset CDN (jsdelivr) `<link>`. → CDN 의존(오프라인 시 fallback).
- body 기본 적용: `src/index.css` `@layer base { body { font-family: var(--font-sans) } }`
