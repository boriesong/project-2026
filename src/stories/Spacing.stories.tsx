import type { Meta, StoryObj } from "@storybook/react";
import { SpacingBar, RadiusBox, IconSizeBox } from "./_swatch";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=1244-89222";

const meta: Meta = {
  title: "Design Tokens/Spacing",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma 의 space / radius / icon-size primitive. Tailwind v4 기본 4px 스케일이 Figma 스케일과 일치하므로 `p-{N/4}` utility 그대로 사용 가능.",
      },
    },
  },
};
export default meta;

type Story = StoryObj;

const SPACE = [2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80];
const RADIUS: (number | "circle")[] = [0, 2, 4, 6, 8, 12, 16, 20, "circle"];
const ICONS = [
  "xxsmall",
  "xsmall",
  "small",
  "medium",
  "large",
  "xlarge",
  "xxlarge",
] as const;

export const SpaceScale: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <p className="text-sm text-text-tertiary-01 mb-4">
        2 / 4 / 6 / 8 / 10 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 56 / 64 / 80 —
        Tailwind 매칭은
        <code className="text-text-primary"> p-{"{N/4}"}</code>. 예시:{" "}
        <code className="text-text-primary">--space-24</code> ≡{" "}
        <code className="text-text-primary">p-6</code>.
      </p>
      <div className="flex flex-col gap-2">
        {SPACE.map((n) => (
          <SpacingBar key={n} name={`space-${n}`} />
        ))}
      </div>
    </div>
  ),
};

export const RadiusScale: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <p className="text-sm text-text-tertiary-01 mb-4">
        0 / 2 / 4 / 6 / 8 / 12 / 16 / 20 / circle(999). Tailwind 매칭은 임의값:{" "}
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

export const IconSizeScale: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <p className="text-sm text-text-tertiary-01 mb-4">
        xxsmall(12) · xsmall(16) · small(20) · medium(24) · large(32) ·
        xlarge(48) · xxlarge(56).
      </p>
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-4 items-end">
        {ICONS.map((n) => (
          <IconSizeBox key={n} name={`icon-size-${n}`} />
        ))}
      </div>
    </div>
  ),
};
