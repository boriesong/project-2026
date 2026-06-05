import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { Main } from "./Main";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057208-75692";

const meta: Meta<typeof Main> = {
  title: "UI/Card/Contents/ContentsArea/Main",
  component: Main,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "ContentsArea / type=main — 상단 큰 금액 + 보조 라벨/금액 행 + 하단 액션 버튼 영역(ButtonArea). 280px 너비.",
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof Main>;

export const Default: Story = {
  args: {
    totalAmount: "108,170",
    rows: [
      { label: "레이블명", amount: "149,171" },
      { label: "레이블명", amount: "-149,171", negative: true },
    ],
    buttonArea: {
      primaryLabel: "즉시납부",
      secondaryLabel: "납부방법 변경",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("108,170")).toBeInTheDocument();
    await expect(canvas.getAllByText("레이블명")).toHaveLength(2);
    await expect(canvas.getByText("-149,171")).toBeInTheDocument();
    await expect(canvas.getByText("즉시납부")).toBeInTheDocument();
  },
};

export const NoButtonArea: Story = {
  args: {
    totalAmount: "108,170",
    rows: [{ label: "레이블명", amount: "149,171" }],
  },
};

export const TotalOnly: Story = {
  args: {
    totalAmount: "108,170",
  },
};

/** `type="mainDisabled"` — 통신요금 상품이 없을 때의 빈 상태. 아이콘 + 안내 문구 + 버튼. */
export const MainDisabled: Story = {
  args: {
    type: "mainDisabled",
    buttonArea: {
      primaryLabel: "해지명세서 조회",
      secondaryLabel: "해시상품 요금납부",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText("이용중인 상품이 없습니다.")
    ).toBeInTheDocument();
    await expect(canvas.getByText("해지명세서 조회")).toBeInTheDocument();
  },
};
