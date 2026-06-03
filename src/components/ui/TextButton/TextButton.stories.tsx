import type { Meta, StoryObj } from "@storybook/react";
import { TextButton } from "./TextButton";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057082-25524";

const meta: Meta<typeof TextButton> = {
  title: "UI/TextButton",
  component: TextButton,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma `TextButton (type=Chevron, size=XSmall(24), compact=On)` 마스터 구현. caption/medium 타이포 + 12×12 chevron-right 아이콘(stroke=currentColor → text color 자동 추종). 4 상태는 `:hover` / `:active` / `:disabled` 로 자연 동작.",
      },
    },
  },
  args: {
    children: "레이블",
  },
  argTypes: {
    trailingIcon: {
      control: "select",
      options: ["chevron-right"],
      description: "향후 다른 type 추가 예정",
    },
    size: {
      control: "select",
      options: ["xsmall"],
      description: "향후 다른 사이즈 추가 예정",
    },
    disabled: { control: "boolean" },
    _visualState: {
      control: "select",
      options: [undefined, "hover", "pressed"],
      description: "디자인 docs/스토리 전용 — production consumer 미사용",
      table: { category: "internal" },
    },
  },
};
export default meta;

type Story = StoryObj<typeof TextButton>;

export const Default: Story = {};

export const AllStates: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="flex flex-col items-center gap-3">
          <TextButton>레이블</TextButton>
          <code className="text-xs text-text-tertiary-01">
            Default · 호버/클릭으로 라이브 상태 확인
          </code>
        </div>
        <div className="flex flex-col items-center gap-3">
          <TextButton _visualState="hover">레이블</TextButton>
          <code className="text-xs text-text-tertiary-01">Hover (forced)</code>
        </div>
        <div className="flex flex-col items-center gap-3">
          <TextButton _visualState="pressed">레이블</TextButton>
          <code className="text-xs text-text-tertiary-01">
            Pressed (forced)
          </code>
        </div>
        <div className="flex flex-col items-center gap-3">
          <TextButton disabled>레이블</TextButton>
          <code className="text-xs text-text-tertiary-01">Disabled</code>
        </div>
      </div>
    </div>
  ),
};

export const Playground: Story = {
  args: { children: "레이블" },
};
