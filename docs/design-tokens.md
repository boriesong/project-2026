# 디자인 토큰 매핑 테이블

> 출처: Figma 파일 `4KU6pBQi5NMtAsciEC6xCp` · 노드 `40057309:506`
> 마지막 동기화: 2026-06-03 (Figma MCP `get_variable_defs` 직접 추출)
> Claude Code 가 Figma 디자인 구현 시 이 문서를 참조합니다.

## 네이밍 규칙

- Figma 변수명의 `/` → CSS `-` 변환, 모두 소문자.
  - 예: `text/secondary-01` → `--text-secondary-01`
  - 예: `brand/myk/red/200` → `--brand-myk-red-200`
- Primitive(원시 값) → Semantic(의미 이름) 단방향 참조. Semantic 은 항상 `var(--<primitive>)` 로 다른 토큰을 가리킴.
- 디자이너가 Figma 에서 한 토큰의 hex 값을 바꾸면, 참조 그래프를 통해 영향 범위가 자동 전파됨.

## 토큰 카운트

| 카테고리                                                           |    개수 | 위치                     |
| ------------------------------------------------------------------ | ------: | ------------------------ |
| Primitive · Static                                                 |       2 | `src/tokens/colors.css`  |
| Primitive · Gray                                                   |      20 | `src/tokens/colors.css`  |
| Primitive · Color ramps (red/teal/purple/blue/green)               |      45 | `src/tokens/colors.css`  |
| Primitive · Brand MYK                                              |       4 | `src/tokens/colors.css`  |
| Primitive · Opacity overlays                                       |       3 | `src/tokens/colors.css`  |
| Graphic-gray alias                                                 |      20 | `src/tokens/colors.css`  |
| Semantic · Text                                                    |      15 | `src/tokens/colors.css`  |
| Semantic · Icon                                                    |       6 | `src/tokens/colors.css`  |
| Semantic · Surface                                                 |       5 | `src/tokens/colors.css`  |
| Semantic · Background                                              |       2 | `src/tokens/colors.css`  |
| Semantic · Fill                                                    |      28 | `src/tokens/colors.css`  |
| Semantic · Border                                                  |      28 | `src/tokens/colors.css`  |
| Semantic · Elevation (level + shadow)                              |       8 | `src/tokens/colors.css`  |
| Semantic · Chip (component-level)                                  |       2 | `src/tokens/colors.css`  |
| Semantic · Brand entrypoint                                        |       1 | `src/tokens/colors.css`  |
| Primitive · Space                                                  |      15 | `src/tokens/spacing.css` |
| Primitive · Radius                                                 |       9 | `src/tokens/spacing.css` |
| Primitive · Icon-size                                              |       7 | `src/tokens/spacing.css` |
| Primitive · Shadow geometry (blur/x/y)                             |       9 | `src/tokens/spacing.css` |
| Primitive · Typography (family/size/weight/letter-spacing/aliases) |      18 | `src/tokens/spacing.css` |
| Composite typography utility (`@utility`)                          |      11 | `src/index.css`          |
| **합계**                                                           | **253** |                          |

## Semantic → Primitive 매핑

### Text

| Semantic                      | Primitive        | 값        |
| ----------------------------- | ---------------- | --------- |
| `--text-primary`              | `--gray-900`     | `#191a1b` |
| `--text-secondary-01`         | `--gray-600`     | `#55585d` |
| `--text-secondary-02`         | `--gray-650`     | `#4a4c50` |
| `--text-secondary-03`         | `--gray-600`     | `#55585d` |
| `--text-secondary-04`         | `--gray-600`     | `#55585d` |
| `--text-tertiary-01`          | `--gray-500`     | `#6f737b` |
| `--text-tertiary-02`          | `--gray-550`     | `#61646b` |
| `--text-tertiary-03`          | `--gray-500`     | `#6f737b` |
| `--text-tertiary-04`          | `--gray-500`     | `#6f737b` |
| `--text-disabled-01`          | `--gray-300`     | `#adb1b9` |
| `--text-disabled-02`          | `--gray-350`     | `#9fa4ad` |
| `--text-disabled-03`          | `--gray-300`     | `#adb1b9` |
| `--text-disabled-04`          | `--gray-300`     | `#adb1b9` |
| `--text-inverse`              | `--static-white` | `#ffffff` |
| `--text-feedback-critical-01` | `--red-500`      | `#e0282f` |

### Icon

| Semantic              | Primitive    | 값        |
| --------------------- | ------------ | --------- |
| `--icon-primary`      | `--gray-900` | `#191a1b` |
| `--icon-secondary-01` | `--gray-600` | `#55585d` |
| `--icon-secondary-02` | `--gray-650` | `#4a4c50` |
| `--icon-secondary-03` | `--gray-600` | `#55585d` |
| `--icon-secondary-04` | `--gray-600` | `#55585d` |
| `--icon-tertiary-04`  | `--gray-500` | `#6f737b` |

### Surface / Background

| Semantic                     | Primitive        | 값        |
| ---------------------------- | ---------------- | --------- |
| `--surface-primary-01`       | `--static-white` | `#ffffff` |
| `--surface-primary-02`       | `--gray-25`      | `#f8f9fa` |
| `--surface-primary-03`       | `--static-white` | `#ffffff` |
| `--surface-primary-04`       | `--static-white` | `#ffffff` |
| `--surface-on-white-inverse` | `--gray-25`      | `#f8f9fa` |
| `--background-default`       | `--static-white` | `#ffffff` |
| `--background-primary`       | `--static-white` | `#ffffff` |

### Fill

| Semantic                          | Primitive        | 값        |
| --------------------------------- | ---------------- | --------- |
| `--fill-primary`                  | `--gray-900`     | `#191a1b` |
| `--fill-primary-hover`            | `--gray-750`     | `#313235` |
| `--fill-primary-pressed`          | `--gray-700`     | `#3d3f43` |
| `--fill-tertiary`                 | `--static-white` | `#ffffff` |
| `--fill-secondary-01..04`         | `--gray-100`     | `#e9eaee` |
| `--fill-secondary-hover-01..04`   | `--gray-150`     | `#d5d8dd` |
| `--fill-secondary-pressed-01..04` | `--gray-200`     | `#c7cad1` |
| `--fill-tertiary-hover-01`        | `--gray-50`      | `#f3f4f6` |
| `--fill-tertiary-hover-02`        | `--gray-100`     | `#e9eaee` |
| `--fill-tertiary-hover-03`        | `--gray-50`      | `#f3f4f6` |
| `--fill-tertiary-hover-04`        | `--gray-50`      | `#f3f4f6` |
| `--fill-tertiary-pressed-01`      | `--gray-100`     | `#e9eaee` |
| `--fill-tertiary-pressed-02`      | `--gray-150`     | `#d5d8dd` |
| `--fill-tertiary-pressed-03`      | `--gray-100`     | `#e9eaee` |
| `--fill-tertiary-pressed-04`      | `--gray-100`     | `#e9eaee` |
| `--fill-disabled-01`              | `--gray-50`      | `#f3f4f6` |
| `--fill-disabled-02`              | `--gray-75`      | `#eeeff2` |
| `--fill-disabled-03`              | `--gray-50`      | `#f3f4f6` |
| `--fill-disabled-04`              | `--gray-50`      | `#f3f4f6` |

### Border

| Semantic                        | Primitive    | 값        |
| ------------------------------- | ------------ | --------- |
| `--border-primary-01..04`       | `--gray-400` | `#8b8f97` |
| `--border-primary-hover-01..04` | `--gray-600` | `#55585d` |
| `--border-primary-pressed`      | `--gray-900` | `#191a1b` |
| `--border-primary-focused`      | `--gray-900` | `#191a1b` |
| `--border-secondary-01`         | `--gray-100` | `#e9eaee` |
| `--border-secondary-02`         | `--gray-150` | `#d5d8dd` |
| `--border-secondary-03`         | `--gray-100` | `#e9eaee` |
| `--border-secondary-04`         | `--gray-100` | `#e9eaee` |
| `--border-tertiary-01`          | `--gray-50`  | `#f3f4f6` |
| `--border-tertiary-02`          | `--gray-75`  | `#eeeff2` |
| `--border-tertiary-03`          | `--gray-50`  | `#f3f4f6` |
| `--border-tertiary-04`          | `--gray-50`  | `#f3f4f6` |
| `--border-subtle-01..04`        | `--gray-150` | `#d5d8dd` |
| `--border-disabled-01..04`      | `--gray-150` | `#d5d8dd` |
| `--border-inverse`              | `--gray-900` | `#191a1b` |
| `--border-feedback-critical`    | `--red-500`  | `#e0282f` |

### Elevation

| Semantic               | 참조             | 값                                                                   |
| ---------------------- | ---------------- | -------------------------------------------------------------------- |
| `--elevation-level-0`  | `--static-white` | `#ffffff`                                                            |
| `--elevation-level-1`  | `--static-white` | `#ffffff`                                                            |
| `--elevation-level-2`  | `--gray-25`      | `#f8f9fa`                                                            |
| `--elevation-level-3`  | `--static-white` | `#ffffff`                                                            |
| `--elevation-level-4`  | `--static-white` | `#ffffff`                                                            |
| `--elevation-shadow-1` | composite        | `0 2px 4px var(--opacity-black-10), 0 0 2px var(--opacity-black-5)`  |
| `--elevation-shadow-2` | composite        | `0 4px 8px var(--opacity-black-10), 0 0 4px var(--opacity-black-5)`  |
| `--elevation-shadow-3` | composite        | `0 8px 12px var(--opacity-black-20), 0 0 8px var(--opacity-black-5)` |

### Chip (component-level)

| Semantic                       | Primitive    | 값        |
| ------------------------------ | ------------ | --------- |
| `--chip-fill-inactive-default` | `--gray-50`  | `#f3f4f6` |
| `--chip-fill-inactive-pressed` | `--gray-150` | `#d5d8dd` |

### Brand entrypoint

| Semantic            | Primitive    | 값        |
| ------------------- | ------------ | --------- |
| `--primary-primary` | `--gray-900` | `#191a1b` |

## Tailwind v4 노출 (`src/index.css` @theme inline)

Semantic 컬러만 Tailwind 네임스페이스로 노출 → utility 형태로 사용:

- 컬러: `bg-background-default`, `text-text-primary`, `text-text-secondary-01`, `border-border-secondary-01`, `fill-fill-primary`, …
- 폰트: `font-sans` → `var(--font-family-pretendard)`
- 폰트 사이즈: `text-xs`(12) / `text-sm`(14) / `text-base`(16) / `text-lg`(18) / `text-xl`(20) / `text-2xl`(24) / `text-4xl`(40) — Tailwind 키를 Figma 사이즈로 재매핑
- Shadow: `shadow-elevation-1..3`

**Spacing namespace**: Tailwind v4 기본 `--spacing: 0.25rem` 스케일이 Figma 4px 스케일과 정확히 일치하므로 별도 재매핑하지 않음.
`p-1`(4px) ~ `p-20`(80px) 가 곧 `--space-4` ~ `--space-80`. Raw CSS 에서는 `padding: var(--space-12)` 처럼 var() 직접 호출.

## Composite 타이포 토큰 → Tailwind v4 `@utility`

Figma 합성 토큰(5축: family + size + weight + line-height + letter-spacing)은 CSS custom property 1개로 표현 불가 →
`src/index.css` 의 `@utility` 로 선언. Tailwind 변형(`hover:`, `md:`) 모두 동작.
사용: `<h1 className="title-xlarge-bold">…`.

네이밍은 Figma `semantic/typography` 토큰 구조 `{category}-{size}-{weight}` 를 따름 (출처: Figma `4KU6pBQi5NMtAsciEC6xCp`, node `40057082:23074`, 2026-06-05 `get_design_context` 로 추출).
이전 번호형 네이밍(`title1`/`title2`/`body1`/`body3`/`label1`/`label3`/`label4`/`caption`)은 의미형으로 마이그레이션됨 (매핑은 표 아래 참고).

| Figma 토큰                            | Utility 클래스                | family                     | size               |                        weight | line-height | letter-spacing |
| ------------------------------------- | ----------------------------- | -------------------------- | ------------------ | ----------------------------: | ----------: | -------------: |
| `title.xlarge.bold (24, 700)`         | `.title-xlarge-bold` 🆕       | `--font-family-pretendard` | `--font-size-24`   |          `--font-weight-bold` |        1.48 |              0 |
| `title.large.bold (20, 700)`          | `.title-large-bold`           | `--font-family-pretendard` | `--font-size-20`   |          `--font-weight-bold` |        1.48 |              0 |
| `title.medium.semibold (18,600)`      | `.title-medium-semibold` 🆕   | `--font-family-pretendard` | `--font-size-18`   |      `--font-weight-semibold` |        1.48 |              0 |
| `title.medium.bold (18, 700)`         | `.title-medium-bold`          | `--font-family-pretendard` | `--font-size-18`   |          `--font-weight-bold` |        1.48 |              0 |
| `body.large.bold (16, 700)`           | `.body-large-bold`            | `--font-family-pretendard` | `--font-size-16`   |          `--font-weight-bold` |        1.48 |              0 |
| `body.medium.semibold (15,600)`       | `.body-medium-semibold` 🆕    | `--font-family-pretendard` | `--font-size-15`   |      `--font-weight-semibold` |        1.48 |              0 |
| `body.medium.bold (15, 700)`          | `.body-medium-bold` 🆕        | `--font-family-pretendard` | `--font-size-15`   |          `--font-weight-bold` |        1.48 |              0 |
| `body.small.medium (14, 500)`         | `.body-small-medium`          | `--font-family-pretendard` | `--font-size-14`   |  `--font-weight-medium` (500) |        1.48 |              0 |
| `body.small.semibold (14, 600)`       | `.body-small-semibold` 🆕     | `--font-family-pretendard` | `--font-size-14`   |      `--font-weight-semibold` |        1.48 |              0 |
| `body.small.bold (14, 700)`           | `.body-small-bold`            | `--font-family-pretendard` | `--font-size-14`   |          `--font-weight-bold` |        1.48 |              0 |
| `body.reading.small.regular (14,400)` | `.body-reading-small-regular` | `--font-family-pretendard` | `--font-size-14`   | `--font-weight-regular` (400) |        1.58 |              0 |
| `body.reading.small.bold (14,700)`    | `.body-reading-small-bold` 🆕 | `--font-family-pretendard` | `--font-size-14`   |          `--font-weight-bold` |        1.58 |              0 |
| `label.large.medium (17, 500)`        | `.label-large-medium`         | `--font-family-pretendard` | `--font-size-17` ⓘ |        `--font-weight-medium` |        1.48 |              0 |
| `label.small.medium (13, 500)`        | `.label-small-medium`         | `--font-family-pretendard` | `--font-size-13`   |        `--font-weight-medium` |        1.48 |              0 |
| `label.small.semibold (13,600)`       | `.label-small-semibold`       | `--font-family-pretendard` | `--font-size-13`   |      `--font-weight-semibold` |        1.48 |              0 |
| `label.xsmall.medium (10, 500)`       | `.label-xsmall-medium`        | `--font-family-pretendard` | `--font-size-10`   |        `--font-weight-medium` |        1 ⓘⓘ |              0 |
| `label.xsmall.semibold (10,600)`      | `.label-xsmall-semibold` 🆕   | `--font-family-pretendard` | `--font-size-10`   |      `--font-weight-semibold` |     1.48 ⓘⓘ |              0 |
| `label.xsmall.bold (10, 700)`         | `.label-xsmall-bold` 🆕       | `--font-family-pretendard` | `--font-size-10`   |          `--font-weight-bold` |        1 ⓘⓘ |              0 |
| `caption.medium.medium (12,500)`      | `.caption-medium-medium`      | `--font-family-pretendard` | `--font-size-12`   |  `--font-weight-medium` (500) |        1.48 |              0 |
| `display2/large (40, 700)` ⓘⓘⓘ        | `.display2-large`             | `--font-family-pretendard` | `--font-size-40`   |    `--font-weight-bold` (700) |         1.3 |           -1px |

🆕 = 2026-06-05 신규 추가(8종). 나머지는 기존 utility 를 의미형 이름으로 리네임(번호형→의미형).

ⓘ `--font-size-17: 17px` 은 Figma primitive 에 없어 spacing.css 에 추가됨 (composite 가 요구).
ⓘⓘ `label.xsmall.*` 의 Figma `lineHeight: 100` 은 `100%` 의미로 해석 → `line-height: 1` 로 확정. 단 `label.xsmall.semibold` 만 Figma 가 `148%` 로 명시(원본 자체의 불일치)하여 `1.48` 그대로 반영.
ⓘⓘⓘ `display2/large` 는 위 두 노드 테이블에 없음(이전 버전 토큰). 기존 코드 유지 차원에서 보존 — 의미형 이름이 부여되지 않음.

### 번호형 → 의미형 리네임 매핑 (2026-06-05)

| 이전(번호형)             | 현재(의미형)                  |
| ------------------------ | ----------------------------- |
| `.title1-large`          | `.title-large-bold`           |
| `.title2-medium`         | `.title-medium-bold`          |
| `.body1-large`           | `.body-large-bold`            |
| `.body3-small`           | `.body-small-medium`          |
| `.body3-small-bold`      | `.body-small-bold`            |
| `.body3-reading-small`   | `.body-reading-small-regular` |
| `.label1-large`          | `.label-large-medium`         |
| `.label3-small`          | `.label-small-medium`         |
| `.label3-small-semibold` | `.label-small-semibold`       |
| `.label4-xsmall`         | `.label-xsmall-medium`        |
| `.caption-medium`        | `.caption-medium-medium`      |

## 아이콘 컴포넌트

Figma `Icon` 섹션(노드 `40057082:24918`)의 25개 + 추가 2개(`ic/line/info`, `ic/fill/delete`) = 27개를 `src/components/icons/icons.tsx` 의 named export 로 인라인. SVG path 는 `currentColor` 로 그려져 부모 `text-*` 색을 자동 추종. 크기는 `--icon-size-*` 토큰 7단계.

사용:

```tsx
import { Home, ChevronRight, KLogoRedFill } from '@/components/icons'

<Home size="small" className="text-text-secondary-01" />
<ChevronRight />              {/* default: medium · currentColor */}
<KLogoRedFill size="large" /> {/* 브랜드 고정색 */}
```

API:

```ts
interface IconProps
  extends Omit<SVGAttributes<SVGSVGElement>, "width" | "height"> {
  size?:
    | "xxsmall"
    | "xsmall"
    | "small"
    | "medium"
    | "large"
    | "xlarge"
    | "xxlarge";
}
```

- 기본 `role="img"` + `aria-hidden="true"` (장식용). 의미 부여 시 `aria-label` override.

### Figma → Identifier 매핑

| Figma 이름            | Identifier       | 비고                                           |
| --------------------- | ---------------- | ---------------------------------------------- |
| ic/line/refresh       | `Refresh`        | scale-x 플립 적용                              |
| ic/line/desktop       | `Desktop`        |                                                |
| ic/line/moblie        | `Mobile`         | ⚠ Figma 오타(`moblie`) 정정                    |
| ic/line/unlock        | `Unlock`         |                                                |
| ic/line/lock          | `Lock`           |                                                |
| ic/line/alarm         | `Alarm`          |                                                |
| ic/line/alarm_unread  | `AlarmUnread`    | 배지 고정 `text-feedback-critical-01`          |
| ic/line/menu          | `Menu`           |                                                |
| ic/line/chevron_up    | `ChevronUp`      |                                                |
| ic/line/chevron_down  | `ChevronDown`    |                                                |
| ic/line/chevron_left  | `ChevronLeft`    |                                                |
| ic/line/chevron_right | `ChevronRight`   |                                                |
| ic/line/kt_logo       | `KtLogo`         |                                                |
| ic/line/shopper bag   | `ShopperBag`     |                                                |
| ic/line/benefit       | `Benefit`        |                                                |
| ic/line/home          | `Home`           |                                                |
| ic/line/close         | `Close`          |                                                |
| ic/line/info          | `Info`           |                                                |
| ic/line/search        | `Search`         |                                                |
| ic/fill/k_logo        | `KLogoFill`      |                                                |
| ic/fill/kt_logo       | `KtLogoFill`     |                                                |
| ic/fill/shopper bag   | `ShopperBagFill` |                                                |
| ic/fill/benefit       | `BenefitFill`    |                                                |
| ic/fill/home          | `HomeFill`       |                                                |
| ic/fill/k_logo_red    | `KLogoRedFill`   | 본체 고정 `brand-myk-red-400` + 그라데이션     |
| ic/fill/bookmark      | `BookmarkFill`   | 별 고정 `static-white`, 본체 currentColor      |
| ic/fill/delete        | `DeleteFill`     | 채움 원+X, 본체 currentColor (X 투명 knockout) |

### 네이밍 규칙

- line 변형 → 베이스명(PascalCase) — 예: `home/Home`
- fill 변형 → 베이스명 + `Fill` — 예: `home/HomeFill`
- 다단어 → PascalCase 병합 — 예: `shopper bag/ShopperBag`
- 색상 변형 → 베이스명 + 색 modifier — 예: `k_logo_red/KLogoRedFill`

### 고정색 토큰 사용

- `AlarmUnread` 배지: `var(--text-feedback-critical-01)` (red-500)
- `BookmarkFill` 별: `var(--static-white)` (#ffffff)
- `KLogoRedFill` 본체: `var(--brand-myk-red-400)` (#fe2e36)
- 그 외 모든 path: `currentColor`

## 미반영 토큰 (후속 작업 필요)

| 토큰                                 | 이유                                                                  | 처리 권장           |
| ------------------------------------ | --------------------------------------------------------------------- | ------------------- |
| `var(--sds-size-stroke-border): "1"` | Figma 가 이미 `var()` 참조를 토큰 값으로 노출 — 구 design system 잔재 | 스킵, 디자이너 정리 |

## 동기화 방법

```
# Figma 데스크탑 앱에서 디자인 시스템 프레임 선택 후
# Claude Code 에:
> Figma 토큰 다시 추출해줘
```

## Claude 용 규칙

1. Figma MCP 가 hex 색상을 반환하면 → 이 테이블의 Primitive 에서 hex 매칭 → `var(--<semantic>)` (의미가 명확하면) 또는 `var(--<primitive>)` (의미 불명확하면) 사용. 새 임의 변수 만들지 말 것.
2. Figma 가 spacing 숫자(2/4/6/8/10/12/16/20/24/32/40/48/56/64/80) 를 반환하면 → Tailwind 기본 `p-N` / `m-N` utility 또는 `var(--space-N)`.
3. radius 는 `var(--radius-N)` 또는 `rounded-[var(--radius-N)]` (Tailwind v4 임의값 문법).
4. 테이블에 없는 값이 필요하면 → 새 변수 만들지 말고 `/* ⚠️ 누락된 토큰: <Figma 이름> */` 로 플래그하고 사용자에게 보고.
