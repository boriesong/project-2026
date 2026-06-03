import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { Mobile, Desktop } from "../../../../../icons";
import { ListText } from "./ListText";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-75950";

const meta: Meta<typeof ListText> = {
  title: "UI/Card/Contents/ContentsAsset/ListText",
  component: ListText,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "ContentsAsset/ListText — `surface-primary-02` 배경의 행 컴포넌트 (280×38). 좌측 16px 아이콘 + `body3/reading/small (14, 400)` 텍스트.",
      },
    },
  },
  argTypes: {
    children: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof ListText>;

export const Mobile_: Story = {
  name: "Mobile",
  args: {
    icon: <Mobile size="xsmall" />,
    children: "모바일 추천 상품보기",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("모바일 추천 상품보기")).toBeInTheDocument();
  },
};

export const TV: Story = {
  args: {
    icon: <Desktop size="xsmall" />,
    children: "TV 추천 상품보기",
  },
};

export const NoIcon: Story = {
  args: {
    children: "아이콘 없는 행",
  },
};
