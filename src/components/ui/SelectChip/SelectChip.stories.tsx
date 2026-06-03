import type { Meta, StoryObj } from "@storybook/react";
import { SelectChip } from "./SelectChip";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057084-96856";

const meta: Meta<typeof SelectChip> = {
  title: "UI/SelectChip",
  component: SelectChip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma `SelectChip` 마스터 구현. state(Default | Pressed | Disabled) × active(false | true) 매트릭스 = 5 시각 조합. Hover 없음 (Figma 충실). `<button aria-pressed>` 시맨틱.",
      },
    },
  },
  args: {
    children: "레이블",
  },
  argTypes: {
    active: { control: "boolean" },
    weight: {
      control: "inline-radio",
      options: ["semibold", "medium"],
      description:
        "텍스트 굵기. semibold=SelectChip 단독 스펙, medium=ContentsArea/chipGroup variant",
    },
    disabled: { control: "boolean" },
    _visualState: {
      control: "select",
      options: [undefined, "pressed"],
      description: "디자인 docs/스토리 전용 — production consumer 미사용",
      table: { category: "internal" },
    },
  },
};
export default meta;

type Story = StoryObj<typeof SelectChip>;

export const Default: Story = {};

export const Active: Story = {
  args: { active: true },
};

/** ContentsArea/chipGroup variant 에서 쓰이는 Medium(500) 굵기. */
export const MediumWeight: Story = {
  args: { weight: "medium", children: "#콘텐츠 이용료" },
};

export const AllStates: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="flex flex-col items-center gap-3">
          <SelectChip>레이블</SelectChip>
          <code className="text-xs text-text-tertiary-01 text-center">
            Default · inactive
          </code>
        </div>
        <div className="flex flex-col items-center gap-3">
          <SelectChip _visualState="pressed">레이블</SelectChip>
          <code className="text-xs text-text-tertiary-01 text-center">
            Pressed · inactive
          </code>
        </div>
        <div className="flex flex-col items-center gap-3">
          <SelectChip active>레이블</SelectChip>
          <code className="text-xs text-text-tertiary-01 text-center">
            Default · active
          </code>
        </div>
        <div className="flex flex-col items-center gap-3">
          <SelectChip active _visualState="pressed">
            레이블
          </SelectChip>
          <code className="text-xs text-text-tertiary-01 text-center">
            Pressed · active
          </code>
        </div>
        <div className="flex flex-col items-center gap-3">
          <SelectChip disabled>레이블</SelectChip>
          <code className="text-xs text-text-tertiary-01 text-center">
            Disabled
          </code>
        </div>
      </div>
    </div>
  ),
};

export const Playground: Story = {
  args: { children: "레이블" },
};
