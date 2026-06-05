import type { Meta, StoryObj } from "@storybook/react";
import { RadiusBox } from "./_swatch";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=1244-89222";

const meta: Meta = {
  title: "Design Tokens/Radius",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma 의 radius primitive (`--radius-*`). Tailwind 매칭은 임의값 utility: `rounded-[var(--radius-N)]`. `circle` 은 999px 로 pill/원형에 사용.",
      },
    },
  },
};
export default meta;

type Story = StoryObj;

const RADIUS: (number | "circle")[] = [0, 2, 4, 6, 8, 12, 16, 20, "circle"];

export const RadiusScale: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <p className="text-sm text-text-tertiary-01 mb-4">
        0 / 2 / 4 / 6 / 8 / 12 / 16 / 20 / circle(999). 사용:{" "}
        <code className="text-text-primary">rounded-[var(--radius-N)]</code>.
      </p>
      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-4">
        {RADIUS.map((n) => (
          <RadiusBox key={n} name={`radius-${n}`} />
        ))}
      </div>
    </div>
  ),
};

export const UsageExamples: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <p className="text-sm text-text-tertiary-01 mb-4">
        실제 컴포넌트가 쓰는 대표 radius.
      </p>
      <div className="flex flex-wrap items-center gap-6">
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-12 items-center justify-center rounded-[var(--radius-circle)] border border-solid border-border-primary-01 bg-surface-primary-01 px-4">
            <code className="text-xs text-text-primary">Button / Chip</code>
          </div>
          <code className="text-xs text-text-tertiary-01">radius-circle</code>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="flex size-16 items-center justify-center rounded-[var(--radius-12)] bg-surface-primary-02">
            <code className="text-xs text-text-primary">Card</code>
          </div>
          <code className="text-xs text-text-tertiary-01">radius-12</code>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="flex size-16 items-center justify-center rounded-[var(--radius-4)] border border-solid border-border-secondary-01">
            <code className="text-xs text-text-primary">TextButton</code>
          </div>
          <code className="text-xs text-text-tertiary-01">radius-4</code>
        </div>
      </div>
    </div>
  ),
};
