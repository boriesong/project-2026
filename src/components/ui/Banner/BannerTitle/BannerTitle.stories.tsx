import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { BannerTitle } from "./BannerTitle";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-76205";

const meta: Meta<typeof BannerTitle> = {
  title: "UI/Banner/BannerTitle",
  component: BannerTitle,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma `BannerTitle` 마스터 1:1 구현. 3 size 각각 타이포·치수가 다름:\n\n- **lg** 320×95 · title-medium-bold + label-small-medium description\n- **md** 280×~65 · body-large-bold title only (description 무시)\n- **sm** 128×67 · body-small-bold + label-xsmall-medium description (center)\n\n`title` 은 ReactNode. 2줄은 Figma 원본대로 `<p>` 2개로 분리 (`<><p>line1</p><p>line2</p></>`). 컨테이너에 `overflow-hidden` 적용.",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
};
export default meta;

type Story = StoryObj<typeof BannerTitle>;

export const Large: Story = {
  args: {
    size: "lg",
    title: (
      <>
        <p>유심 셀프개통하고</p>
        <p>최대 3만원 받자</p>
      </>
    ),
    description: "10.1 ~ 10.31",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("유심 셀프개통하고")).toBeInTheDocument();
    await expect(canvas.getByText("10.1 ~ 10.31")).toBeInTheDocument();
  },
};

export const Medium: Story = {
  args: {
    size: "md",
    title: (
      <>
        <p>유심 셀프개통하고</p>
        <p>최대 3만원 받자</p>
      </>
    ),
  },
};

export const Small: Story = {
  args: {
    size: "sm",
    title: "고장진단케어",
    description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
  },
};

export const AllSizes: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="bg-background-default p-6 flex flex-col gap-6 items-start font-sans">
      <BannerTitle
        size="lg"
        title={
          <>
            <p>유심 셀프개통하고</p>
            <p>최대 3만원 받자</p>
          </>
        }
        description="10.1 ~ 10.31"
      />
      <BannerTitle
        size="md"
        title={
          <>
            <p>유심 셀프개통하고</p>
            <p>최대 3만원 받자</p>
          </>
        }
      />
      <BannerTitle
        size="sm"
        title="고장진단케어"
        description="인터넷, tv, 인터넷 전화에 문제가 있나요?"
      />
    </div>
  ),
};
