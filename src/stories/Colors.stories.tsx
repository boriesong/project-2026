import type { Meta, StoryObj } from "@storybook/react";
import { ColorSwatch, ShadowSwatch } from "./_swatch";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=1244-89222";

const meta: Meta = {
  title: "Design Tokens/Colors",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma 변수 컬렉션에서 추출된 컬러 토큰. Primitive 는 hex 리터럴, Semantic 은 `var(--<primitive>)` 참조.",
      },
    },
  },
};
export default meta;

type Story = StoryObj;

const GRID =
  "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-10 gap-3";
const ramp = (prefix: string, stops: (number | string)[]) =>
  stops.map((s) => `${prefix}-${s}`);

function Section({
  title,
  names,
  hint,
}: {
  title: string;
  names: string[];
  hint?: string;
}) {
  return (
    <section className="mb-8">
      <h3 className="text-lg font-medium text-text-primary mb-1">{title}</h3>
      {hint && <p className="text-sm text-text-tertiary-01 mb-3">{hint}</p>}
      <div className={GRID}>
        {names.map((n) => (
          <ColorSwatch key={n} name={n} />
        ))}
      </div>
    </section>
  );
}

export const PrimitiveRamps: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <Section title="Static" names={["static-white", "static-black"]} />
      <Section
        title="Gray"
        names={ramp(
          "gray",
          [
            25, 50, 75, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600,
            650, 700, 750, 800, 850, 900,
          ]
        )}
      />
      <Section
        title="Red"
        names={ramp("red", [100, 150, 200, 300, 400, 500, 600, 700, 800])}
      />
      <Section
        title="Teal"
        names={ramp("teal", [100, 150, 200, 300, 400, 500, 600, 700, 800])}
      />
      <Section
        title="Purple"
        names={ramp("purple", [100, 150, 200, 300, 400, 500, 600, 700, 800])}
      />
      <Section
        title="Blue"
        names={ramp("blue", [100, 150, 200, 300, 400, 500, 600, 700, 800])}
      />
      <Section
        title="Green"
        names={ramp("green", [100, 150, 200, 300, 400, 500, 600, 700, 800])}
      />
      <p className="text-xs text-text-tertiary-01">
        graphic/gray/* 는 gray/* 와 동일 값(별칭) — 별도 표시하지 않음.
      </p>
    </div>
  ),
};

export const Brand: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <Section
        title="Brand · MYK"
        names={[
          "brand-myk-red-200",
          "brand-myk-red-300",
          "brand-myk-red-400",
          "brand-myk-teal-300",
        ]}
      />
    </div>
  ),
};

export const Semantic: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <Section
        title="Text"
        names={[
          "text-primary",
          "text-secondary-01",
          "text-secondary-02",
          "text-secondary-03",
          "text-secondary-04",
          "text-tertiary-01",
          "text-tertiary-02",
          "text-tertiary-03",
          "text-tertiary-04",
          "text-disabled-01",
          "text-disabled-02",
          "text-disabled-03",
          "text-disabled-04",
          "text-inverse",
          "text-feedback-critical-01",
        ]}
      />
      <Section
        title="Icon"
        names={[
          "icon-primary",
          "icon-secondary-01",
          "icon-secondary-02",
          "icon-secondary-03",
          "icon-secondary-04",
          "icon-tertiary-04",
        ]}
      />
      <Section
        title="Surface"
        names={[
          "surface-primary-01",
          "surface-primary-02",
          "surface-primary-03",
          "surface-primary-04",
          "surface-on-white-inverse",
        ]}
      />
      <Section
        title="Background"
        names={["background-default", "background-primary"]}
      />
      <Section
        title="Fill · Primary states"
        names={[
          "fill-primary",
          "fill-primary-hover",
          "fill-primary-pressed",
          "fill-tertiary",
        ]}
      />
      <Section
        title="Fill · Secondary (01)"
        names={[
          "fill-secondary-01",
          "fill-secondary-hover-01",
          "fill-secondary-pressed-01",
        ]}
        hint="01..04 는 hex 값 동일, 컨텍스트 의미만 다름. 대표로 01 표시."
      />
      <Section
        title="Fill · Tertiary hover/pressed (01)"
        names={["fill-tertiary-hover-01", "fill-tertiary-pressed-01"]}
      />
      <Section
        title="Fill · Disabled"
        names={["fill-disabled-01", "fill-disabled-02"]}
      />
      <Section
        title="Border · Primary states"
        names={[
          "border-primary-01",
          "border-primary-hover-01",
          "border-primary-pressed",
          "border-primary-focused",
        ]}
      />
      <Section
        title="Border · Secondary / Tertiary / Subtle / Disabled"
        names={[
          "border-secondary-01",
          "border-secondary-02",
          "border-tertiary-01",
          "border-tertiary-02",
          "border-subtle-01",
          "border-disabled-01",
        ]}
      />
      <Section
        title="Border · Special"
        names={["border-inverse", "border-feedback-critical"]}
      />
      <Section title="Brand entrypoint" names={["primary-primary"]} />
    </div>
  ),
};

export const Elevation: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans space-y-8">
      <section>
        <h3 className="text-lg font-medium text-text-primary mb-3">
          Elevation level (surface)
        </h3>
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
      </section>
      <section>
        <h3 className="text-lg font-medium text-text-primary mb-3">
          Elevation shadow (composite)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-4 bg-elevation-level-2 rounded-[var(--radius-8)]">
          {[
            "elevation-shadow-1",
            "elevation-shadow-2",
            "elevation-shadow-3",
          ].map((n) => (
            <ShadowSwatch key={n} name={n} />
          ))}
        </div>
      </section>
    </div>
  ),
};

export const OpacityOverlays: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <p className="text-sm text-text-tertiary-01 mb-3">
        Black-tinted alpha overlays. 체크 패턴 위에 올려서 투명도 확인.
      </p>
      <div
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-[var(--radius-8)]"
        style={{
          backgroundImage:
            "linear-gradient(45deg, var(--gray-150) 25%, transparent 25%, transparent 75%, var(--gray-150) 75%, var(--gray-150)), linear-gradient(45deg, var(--gray-150) 25%, var(--static-white) 25%, var(--static-white) 75%, var(--gray-150) 75%, var(--gray-150))",
          backgroundPosition: "0 0, 8px 8px",
          backgroundSize: "16px 16px",
        }}
      >
        {["opacity-black-5", "opacity-black-10", "opacity-black-20"].map(
          (n) => (
            <ColorSwatch key={n} name={n} />
          )
        )}
      </div>
    </div>
  ),
};
