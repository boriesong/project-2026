import type { Meta, StoryObj } from "@storybook/react";
import { TypeSample } from "./_swatch";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=1244-89222";

const meta: Meta = {
  title: "Design Tokens/Typography",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "font-family · font-size · font-weight primitive. composite 타이포 토큰(caption/medium 등 6개)은 후속 작업에서 typography.css 로 분리 예정.",
      },
    },
  },
};
export default meta;

type Story = StoryObj;

const SIZES = [10, 12, 13, 14, 15, 16, 18, 20, 24, 40];
const WEIGHTS = [
  {
    name: "font-weight-regular",
    label: "Regular 400 · 다람쥐 헌 쳇바퀴에 타고파",
  },
  {
    name: "font-weight-medium",
    label: "Medium 500 · 다람쥐 헌 쳇바퀴에 타고파",
  },
  { name: "font-weight-bold", label: "Bold 700 · 다람쥐 헌 쳇바퀴에 타고파" },
];

export const FontSizes: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <div className="flex flex-col">
        {SIZES.map((n) => (
          <TypeSample key={n} name={`font-size-${n}`} />
        ))}
      </div>
    </div>
  ),
};

export const FontWeights: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <div className="flex flex-col">
        {WEIGHTS.map((w) => (
          <div
            key={w.name}
            className="flex items-baseline gap-4 border-b border-border-secondary-01 py-3"
          >
            <code
              className="text-xs text-text-tertiary-01 w-fit shrink-0"
              title={`--${w.name}`}
            >
              --{w.name}
            </code>
            <span
              className="text-text-primary"
              style={{
                fontSize: "var(--font-size-20)",
                fontWeight: `var(--${w.name})`,
                fontFamily: "var(--font-family-pretendard)",
              }}
            >
              {w.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const FontFamily: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans space-y-6">
      <p className="text-sm text-text-tertiary-01">
        Pretendard 가 로컬에 설치되지 않으면 fallback (system-ui → -apple-system
        → sans-serif) 로 표시.
      </p>
      <div className="border border-border-secondary-01 rounded-[var(--radius-8)] p-6 space-y-2">
        <code className="text-xs text-text-tertiary-01 block">
          --font-family-pretendard
        </code>
        <p
          className="text-text-primary"
          style={{
            fontSize: "var(--font-size-24)",
            fontWeight: "var(--font-weight-bold)",
            fontFamily: "var(--font-family-pretendard)",
          }}
        >
          Pretendard · 디자인 시스템 폰트
        </p>
        <p
          className="text-text-tertiary-01"
          style={{
            fontSize: "var(--font-size-14)",
            fontFamily: "var(--font-family-pretendard)",
          }}
        >
          The quick brown fox jumps over the lazy dog · 다람쥐 헌 쳇바퀴에
          타고파.
        </p>
      </div>
    </div>
  ),
};

const COMPOSITES = [
  {
    utility: "display2-large",
    figma: "display2/large (40, 700)",
    spec: "40px · Bold 700 · 1.3 · -1px",
  },
  {
    utility: "label1-large",
    figma: "label1/large (17, 500)",
    spec: "17px · Medium 500 · 1.48 · 0",
  },
  {
    utility: "body3-reading-small",
    figma: "body3/reading/small (14, 400)",
    spec: "14px · Regular 400 · 1.58 · 0",
  },
  {
    utility: "body3-small",
    figma: "body3/small (14, 500)",
    spec: "14px · Medium 500 · 1.48 · 0",
  },
  {
    utility: "caption-medium",
    figma: "caption/medium (12, 500)",
    spec: "12px · Medium 500 · 1.48 · 0",
  },
];

export const Composite: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans space-y-3">
      <p className="text-sm text-text-tertiary-01">
        Figma 의 합성 타이포 토큰(family + size + weight + line-height +
        letter-spacing). Tailwind v4 <code>@utility</code> 로 선언되어
        variant(`hover:`, `md:`, …) 모두 동작. 사용 예:{" "}
        <code>{'<h1 className="display2-large">'}</code>.
      </p>
      {COMPOSITES.map((c) => (
        <div
          key={c.utility}
          className="border-b border-border-secondary-01 py-3"
        >
          <div className="flex items-baseline gap-3 mb-2">
            <code className="text-xs text-text-primary">.{c.utility}</code>
            <code className="text-xs text-text-tertiary-01">{c.figma}</code>
            <code className="text-xs text-text-tertiary-01">{c.spec}</code>
          </div>
          <p className={`${c.utility} text-text-primary`}>
            다람쥐 헌 쳇바퀴에 타고파 · The quick brown fox jumps
          </p>
        </div>
      ))}
      <div className="p-4 rounded-[var(--radius-8)] bg-fill-disabled-01 mt-6">
        <p className="text-xs text-text-tertiary-01">
          ⚠ <code>label4/xsmall (10, 500)</code> 은 Figma 의{" "}
          <code>lineHeight: 100</code> 비정상값(1.x 도 아니고 100% 도 아닌
          미상값)으로 인해 보류 — 디자이너 확인 후 추가. 진행 상황은{" "}
          <code>docs/design-tokens.md</code> 참고.
        </p>
      </div>
    </div>
  ),
};
