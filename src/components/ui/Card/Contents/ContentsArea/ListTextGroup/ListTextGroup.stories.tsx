import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { Mobile, Desktop } from "../../../../../icons";
import { ListTextGroup } from "./ListTextGroup";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-75951";

const meta: Meta<typeof ListTextGroup> = {
  title: "UI/Card/Contents/ContentsArea/ListTextGroup",
  component: ListTextGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "ContentsArea / type=listTextGroup — `ListText` 행을 세로로 쌓은 그룹. 280px, gap-2.",
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof ListTextGroup>;

export const Default: Story = {
  args: {
    items: [
      { icon: <Mobile size="xsmall" />, text: "모바일 추천 상품보기" },
      { icon: <Desktop size="xsmall" />, text: "TV 추천 상품보기" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("모바일 추천 상품보기")).toBeInTheDocument();
    await expect(canvas.getByText("TV 추천 상품보기")).toBeInTheDocument();
  },
};
