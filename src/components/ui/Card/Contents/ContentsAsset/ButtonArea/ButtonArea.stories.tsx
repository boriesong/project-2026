import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { ButtonArea } from "./ButtonArea";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057208-75699";

const meta: Meta<typeof ButtonArea> = {
  title: "UI/Card/Contents/ContentsAsset/ButtonArea",
  component: ButtonArea,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "ContentsAsset/ButtonArea — Card/Contents 카드의 하단 액션 영역. 280px 너비, 두 개의 `Button(tertiary)` 가 1:1 로 stretch.",
      },
    },
  },
  argTypes: {
    primaryLabel: { control: "text" },
    secondaryLabel: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof ButtonArea>;

/** 레이블 미지정 시 두 버튼 모두 기본값 "레이블" 로 표시된다. (Figma 기본 상태) */
export const Default: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByText("레이블")).toHaveLength(2);
  },
};

/** 실제 사용 예시 — 좌/우 버튼에 커스텀 레이블. */
export const WithLabels: Story = {
  args: {
    primaryLabel: "즉시납부",
    secondaryLabel: "납부방법 변경",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("즉시납부")).toBeInTheDocument();
    await expect(canvas.getByText("납부방법 변경")).toBeInTheDocument();
  },
};
