import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057082-26016";

const meta: Meta<typeof Button> = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma `Type=Tertiary` 마스터 1:1 구현. 4 상태(Default/Hover/Pressed/Disabled)는 `:hover` / `:active` / `:disabled` CSS 의사클래스로 자연 동작. Primary/Secondary 는 별도 마스터 노드라 추후 추가.",
      },
    },
  },
  args: {
    children: "레이블",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["tertiary"],
      description: "향후 primary / secondary 추가 예정",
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

type Story = StoryObj<typeof Button>;

export const Default: Story = {};

export const AllStates: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="flex flex-col items-center gap-3">
          <Button>레이블</Button>
          <code className="text-xs text-text-tertiary-01">
            Default · 호버/클릭으로 라이브 상태 확인
          </code>
        </div>
        <div className="flex flex-col items-center gap-3">
          <Button _visualState="hover">레이블</Button>
          <code className="text-xs text-text-tertiary-01">Hover (forced)</code>
        </div>
        <div className="flex flex-col items-center gap-3">
          <Button _visualState="pressed">레이블</Button>
          <code className="text-xs text-text-tertiary-01">
            Pressed (forced)
          </code>
        </div>
        <div className="flex flex-col items-center gap-3">
          <Button disabled>레이블</Button>
          <code className="text-xs text-text-tertiary-01">Disabled</code>
        </div>
      </div>
    </div>
  ),
};

export const Playground: Story = {
  args: { children: "레이블" },
};
