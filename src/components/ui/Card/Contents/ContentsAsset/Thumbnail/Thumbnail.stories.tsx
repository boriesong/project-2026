import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { Thumbnail } from "./Thumbnail";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-76281";

const meta: Meta<typeof Thumbnail> = {
  title: "UI/Card/Contents/ContentsAsset/Thumbnail",
  component: Thumbnail,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "ContentsAsset/Thumbnail — Card/Contents 내 ListItem 의 좌측 원형 썸네일 (48×48). `border-secondary-01` 으로 외곽선 처리. 기본 이미지는 Figma 의 안심QR 아바타 (`/images/home/thumbnail-avatar.png`, 슬롯 48px 의 2x = 96×96 PNG).",
      },
    },
  },
  argTypes: {
    src: { control: "text" },
    alt: { control: "text" },
  },
  // Docs preview 가 컴포넌트보다 훨씬 크므로 패딩 + 배경으로 시각 컨텍스트를 줘서
  // 48px 원형 썸네일이 한눈에 보이도록 함.
  decorators: [
    (Story) => (
      <div className="flex items-center justify-center p-8 bg-surface-primary-02">
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Thumbnail>;

export const Default: Story = {
  args: {
    alt: "안심QR",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const img = canvas.getByAltText("안심QR");
    await expect(img).toBeInTheDocument();
    await expect(img).toHaveAttribute(
      "src",
      "/images/home/thumbnail-avatar.png"
    );
  },
};

export const CustomImage: Story = {
  args: {
    src: "/images/home/banner-chat-alert.png",
    alt: "고장진단케어",
  },
};

/** 크기 비교 — 단독 / 텍스트 옆 등 실제 사용 맥락. */
export const InContext: Story = {
  parameters: { layout: "padded" },
  decorators: undefined,
  render: () => (
    <div className="flex flex-col gap-4 p-8 bg-surface-primary-02 font-sans">
      <div className="flex items-center gap-3">
        <Thumbnail alt="안심QR" />
        <div className="flex flex-col gap-[2px]">
          <p className="label-small-medium text-text-tertiary-01">안심QR</p>
          <p className="text-sm font-bold leading-[1.58] text-text-primary">
            큐싱 사기, 안심QR로 예방하세요
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Thumbnail
          src="/images/home/banner-chat-alert.png"
          alt="고장진단케어"
        />
        <p className="text-sm text-text-primary">
          커스텀 이미지 주입 (CardBanner 의 chat-alert 자산 재사용)
        </p>
      </div>
    </div>
  ),
};
