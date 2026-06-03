import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Logo } from "./Logo";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-77983";

const meta = {
  title: "UI/TopNavigation/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "kt 브랜드 워드마크 로고. k 본체는 `var(--fill-primary)`, t 액센트는 `var(--red-500)`. 글리프는 브랜드 자산 고정 치수(23×18.76), 높이 44px 영역에 수직 중앙 정렬.",
      },
    },
  },
  argTypes: {
    label: { control: "text" },
  },
} satisfies Meta<typeof Logo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("img", { name: "kt" })).toBeInTheDocument();
  },
};

export const CustomLabel: Story = {
  args: { label: "kt 로고" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("img", { name: "kt 로고" })
    ).toBeInTheDocument();
  },
};
