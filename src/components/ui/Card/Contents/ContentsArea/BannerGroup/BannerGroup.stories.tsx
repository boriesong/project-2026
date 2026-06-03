import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { BannerGroup } from "./BannerGroup";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-77059";

const meta: Meta<typeof BannerGroup> = {
  title: "UI/Card/Contents/ContentsArea/BannerGroup",
  component: BannerGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "ContentsArea / type=bannerGroup — `CardBanner(sm)` 3개를 가로로 나열. **300px 너비** (Figma 원본 — Card/Contents 의 다른 ContentsArea 변형이 280px 인 것과 의도적으로 다름).",
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof BannerGroup>;

export const Default: Story = {
  args: {
    banners: [
      {
        title: "고장진단케어",
        description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
      },
      {
        title: "고장진단케어",
        description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
      },
      {
        title: "고장진단케어",
        description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByText("고장진단케어")).toHaveLength(3);
  },
};
