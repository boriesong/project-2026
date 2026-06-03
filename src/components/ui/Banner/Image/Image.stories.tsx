import type { Meta, StoryObj } from "@storybook/react";
import { within, expect } from "@storybook/test";
import { Image } from "./Image";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-76192";

const meta: Meta<typeof Image> = {
  title: "UI/Banner/Image",
  component: Image,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          'Figma `Image` 마스터 구현. 3 size(sm 128×132 / md 280×120 / lg 320×140) 컨테이너 + `object-cover`. `src` 생략 시 Figma 에서 export 한 size 별 자산이 `/images/home/banner-*.png` 에서 자동 적용. 장식용 default (`alt=""`), 의미가 있으면 `alt` 명시.',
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

type Story = StoryObj<typeof Image>;

export const Large: Story = {
  args: {
    size: "lg",
    alt: "유심 셀프개통 배너 이미지",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const img = canvas.getByAltText("유심 셀프개통 배너 이미지");
    await expect(img).toBeInTheDocument();
    await expect(img).toHaveAttribute(
      "src",
      "/images/home/banner-sim-card.png"
    );
  },
};

export const Medium: Story = {
  args: {
    size: "md",
    alt: "",
  },
};

export const Small: Story = {
  args: {
    size: "sm",
    alt: "",
  },
};

export const AllSizes: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="bg-background-default p-6 flex flex-col gap-6 items-start font-sans">
      <Image size="lg" />
      <Image size="md" />
      <Image size="sm" />
    </div>
  ),
};
