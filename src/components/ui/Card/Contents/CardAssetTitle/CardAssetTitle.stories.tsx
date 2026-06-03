import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { CardAssetTitle } from "./CardAssetTitle";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057208-75650";

const meta = {
  title: "UI/Card/Contents/CardAssetTitle",
  component: CardAssetTitle,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Card/Contents 의 titleArea. Figma `CardAsset/Title` 단일 component set 을 `type` variant(labelText / labelIcon / labelTextBtn / labelType) props 로 제어한다.",
      },
    },
  },
} satisfies Meta<typeof CardAssetTitle>;
export default meta;

type Story = StoryObj<typeof meta>;

/** `type="labelText"` — 타이틀 + 기간 + 본문 텍스트. */
export const LabelText: Story = {
  args: {
    type: "labelText",
    title: "타이틀 텍스트",
    date: "26.05.01~26.05.31",
    description: "본문 텍스트",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("타이틀 텍스트")).toBeInTheDocument();
    await expect(canvas.getByText("26.05.01~26.05.31")).toBeInTheDocument();
  },
};

/** `type="labelIcon"` — 타이틀 아이콘 + 우측 아이콘 + 본문 아이콘. */
export const LabelIcon: Story = {
  args: {
    type: "labelIcon",
    title: "타이틀 텍스트",
    description: "본문 텍스트",
  },
};

/** `type="labelTextBtn"` — 타이틀 + TextButton. */
export const LabelTextBtn: Story = {
  args: {
    type: "labelTextBtn",
    title: "타이틀 텍스트",
    buttonLabel: "레이블",
  },
};

/** `type="labelType"` — type · label + 우측 lock/chevron 아이콘. */
export const LabelType: Story = {
  args: {
    type: "labelType",
    typeLabel: "type",
    label: "label",
  },
};
