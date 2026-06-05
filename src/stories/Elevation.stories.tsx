import type { Meta, StoryObj } from "@storybook/react";
import { ColorSwatch, ShadowSwatch } from "./_swatch";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=1244-89222";

const meta: Meta = {
  title: "Design Tokens/Elevation",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Elevation 토큰 = 표면 색상(`--elevation-level-*`) + 합성 그림자(`--elevation-shadow-*`, Figma effect 를 flatten). `--shadow-elevation-*` 는 index.css 에서 노출되는 시맨틱 별칭으로, Tailwind `shadow-elevation-{N}` utility 로 사용.",
      },
    },
  },
};
export default meta;

type Story = StoryObj;

const GRID =
  "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-10 gap-3";

export const ElevationLevel: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <p className="text-sm text-text-tertiary-01 mb-3">
        표면 단계 색상. level-2 만 <code>--gray-25</code>, 나머지는{" "}
        <code>--static-white</code> 참조.
      </p>
      <div className={GRID}>
        {[
          "elevation-level-0",
          "elevation-level-1",
          "elevation-level-2",
          "elevation-level-3",
          "elevation-level-4",
        ].map((n) => (
          <ColorSwatch key={n} name={n} />
        ))}
      </div>
    </div>
  ),
};

export const ElevationShadow: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <p className="text-sm text-text-tertiary-01 mb-3">
        합성 drop-shadow. Tailwind 사용: <code>shadow-elevation-1</code> ·{" "}
        <code>2</code> · <code>3</code> (= <code>--shadow-elevation-*</code> →{" "}
        <code>--elevation-shadow-*</code>).
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 bg-elevation-level-2 rounded-[var(--radius-8)]">
        {["elevation-shadow-1", "elevation-shadow-2", "elevation-shadow-3"].map(
          (n) => (
            <ShadowSwatch key={n} name={n} />
          )
        )}
      </div>
    </div>
  ),
};

export const TailwindUtility: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <p className="text-sm text-text-tertiary-01 mb-4">
        <code>shadow-elevation-&#123;N&#125;</code> utility 적용 예시 (실제
        컴포넌트가 쓰는 형태).
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 bg-elevation-level-2 rounded-[var(--radius-8)]">
        {[
          { n: 1, cls: "shadow-elevation-1" },
          { n: 2, cls: "shadow-elevation-2" },
          { n: 3, cls: "shadow-elevation-3" },
        ].map(({ n, cls }) => (
          <div
            key={n}
            className={`flex h-24 items-center justify-center rounded-[var(--radius-12)] bg-surface-primary-01 ${cls}`}
          >
            <code className="text-sm text-text-primary">{cls}</code>
          </div>
        ))}
      </div>
    </div>
  ),
};
