import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { Main } from "../ContentsArea";
import { CardContents } from "./CardContents";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057208-75758";

const meta = {
  title: "UI/Card/Contents/CardContents",
  component: CardContents,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Card/Contents 마스터 — 320px 카드 컨테이너. `surface-primary-01` + `shadow-elevation-1` + `radius-12` + `p-5` + `gap-3`. titleArea 는 `titleArea` prop(`CardAssetTitle`)으로, 본문은 `contentsArea` slot(`ContentsArea` 변형)으로 제어한다.",
      },
    },
  },
} satisfies Meta<typeof CardContents>;
export default meta;

type Story = StoryObj<typeof meta>;

/** Figma 마스터 그대로 — titleArea(labelText) + contentsArea(Main 납부 카드). */
export const Default: Story = {
  args: {
    titleArea: {
      type: "labelText",
      title: "타이틀 텍스트",
      date: "26.05.01~26.05.31",
      description: "본문 텍스트",
    },
    contentsArea: (
      <Main
        totalAmount="108,170"
        rows={[
          { label: "레이블명", amount: "149,171" },
          { label: "레이블명", amount: "-149,171", negative: true },
        ]}
        buttonArea={{
          primaryLabel: "즉시납부",
          secondaryLabel: "납부방법 변경",
        }}
      />
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("타이틀 텍스트")).toBeInTheDocument();
    await expect(canvas.getByText("108,170")).toBeInTheDocument();
    await expect(canvas.getByText("즉시납부")).toBeInTheDocument();
  },
};
