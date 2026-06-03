import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { TopArea } from "./TopArea";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-78148";

const meta = {
  title: "UI/TopNavigation/TopArea",
  component: TopArea,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "모바일 화면 최상단 영역. iOS 상태바(StatusBar) + 상단 네비게이션(TopNavigation `type=menu`)을 세로로 조합한 합성 컴포넌트. 폭 360px 고정.",
      },
    },
  },
  argTypes: {
    time: { control: "text" },
  },
} satisfies Meta<typeof TopArea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("9:41")).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "검색" })).toBeVisible();
  },
};

export const CustomTime: Story = {
  args: { time: "14:30" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("14:30")).toBeInTheDocument();
  },
};

export const WithMenuButton: Story = {
  args: { navigationProps: { showMenuButton: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "메뉴" })).toBeVisible();
  },
};
