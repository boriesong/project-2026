import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { ListItem } from "./ListItem";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-76670";

const meta: Meta<typeof ListItem> = {
  title: "UI/Card/Contents/ContentsArea/ListItem",
  component: ListItem,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "ContentsArea / type=listItem — Thumbnail + 라벨/타이틀 + chevron-right 행, 하단 CardBanner(md) 옵션. 280px.",
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof ListItem>;

export const Default: Story = {
  args: {
    label: "안심QR",
    title: "큐싱 사기, 안심QR로 예방하세요",
    banner: {
      title: (
        <>
          <p>유심 셀프개통하고</p>
          <p>최대 3만원 받자</p>
        </>
      ),
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("안심QR")).toBeInTheDocument();
    await expect(
      canvas.getByText("큐싱 사기, 안심QR로 예방하세요")
    ).toBeInTheDocument();
  },
};

export const NoBanner: Story = {
  args: {
    label: "안심QR",
    title: "큐싱 사기, 안심QR로 예방하세요",
  },
};

export const NoLabel: Story = {
  args: {
    title: "큐싱 사기, 안심QR로 예방하세요",
  },
};
