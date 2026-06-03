import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { ChipGroup } from "./ChipGroup";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057208-75732";

const meta: Meta<typeof ChipGroup> = {
  title: "UI/Card/Contents/ContentsArea/ChipGroup",
  component: ChipGroup,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "ContentsArea / type=chipGroup — `SelectChip` 의 wrap 컨테이너. 280px 폭에서 줄바꿈, 행간/열간 `gap-2`.",
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof ChipGroup>;

export const Default: Story = {
  args: {
    chips: [
      { label: "#번호도용문자 차단서비스" },
      { label: "#휴대폰결제" },
      { label: "#콘텐츠 이용료" },
      { label: "#VOD이용내역" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText("#번호도용문자 차단서비스")
    ).toBeInTheDocument();
    await expect(canvas.getByText("#VOD이용내역")).toBeInTheDocument();
  },
};

export const WithActive: Story = {
  args: {
    chips: [
      { label: "#전체", active: true },
      { label: "#휴대폰결제" },
      { label: "#콘텐츠 이용료" },
    ],
  },
};
