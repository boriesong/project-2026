import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { HomeIndicator } from "./HomeIndicator";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-78088";

const meta = {
  title: "UI/Utilities/HomeIndicator",
  component: HomeIndicator,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "iOS 하단 홈 인디케이터(스와이프 핸들 바). 높이 34px, 하단 중앙 정렬된 139×5 pill 바(`bg-fill-primary`, `--radius-circle`).",
      },
    },
  },
} satisfies Meta<typeof HomeIndicator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // 컨테이너가 렌더되고 핸들 바(장식 span)가 존재하는지 확인.
    const bar = canvasElement.querySelector("span[aria-hidden='true']");
    await expect(bar).toBeInTheDocument();
    await expect(canvas).toBeTruthy();
  },
};
