import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { CardBanner } from "./CardBanner";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-76187";

const meta: Meta<typeof CardBanner> = {
  title: "UI/Banner/CardBanner",
  component: CardBanner,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma `CardBanner` 마스터 1:1 구현. `Image` + `BannerTitle` 합성 · `rounded-[var(--radius-12)]` 으로 클립. 텍스트는 lg/sm 에선 상단 absolute, md 에선 중앙 absolute 로 이미지 위에 오버레이. `src` 생략 시 `Image` 의 size 별 Figma 자산(`/images/home/banner-*.png`)이 자동 적용됨.",
      },
    },
  },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    src: { control: "text" },
    alt: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof CardBanner>;

export const Large: Story = {
  args: {
    size: "lg",
    alt: "",
    title: (
      <>
        <p>유심 셀프개통하고</p>
        <p>최대 3만원 받자</p>
      </>
    ),
    description: "6.1 ~ 6.31",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("유심 셀프개통하고")).toBeInTheDocument();
    await expect(canvas.getByText("6.1 ~ 6.31")).toBeInTheDocument();
  },
};

export const Medium: Story = {
  args: {
    size: "md",
    alt: "",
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
    alt: "",
    title: "고장진단케어",
    description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
  },
};

export const AllSizes: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="bg-background-default p-6 flex flex-col gap-6 items-start font-sans">
      <CardBanner
        size="lg"
        title={
          <>
            <p>유심 셀프개통하고</p>
            <p>최대 3만원 받자</p>
          </>
        }
        description="6.1 ~ 6.31"
      />
      <CardBanner
        size="md"
        title={
          <>
            <p>유심 셀프개통하고</p>
            <p>최대 3만원 받자</p>
          </>
        }
      />
      <CardBanner
        size="sm"
        title="고장진단케어"
        description="인터넷, tv, 인터넷 전화에 문제가 있나요?"
      />
    </div>
  ),
};
