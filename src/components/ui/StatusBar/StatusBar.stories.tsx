import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { StatusBar } from "./StatusBar";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-78113";

const meta = {
  title: "UI/Utilities/StatusBar",
  component: StatusBar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "iOS 상태바. 좌측 시간 + 우측 인디케이터(셀룰러 신호 / 와이파이 / 배터리, 인라인 SVG `currentColor`). 시간 폰트는 시스템 폰트 예외(사용자 승인). 높이 54px, 좌우 px-6 안전영역 근사.",
      },
    },
  },
  argTypes: {
    time: { control: "text" },
  },
} satisfies Meta<typeof StatusBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("9:41")).toBeInTheDocument();
  },
};

export const CustomTime: Story = {
  args: { time: "14:30" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("14:30")).toBeInTheDocument();
  },
};
