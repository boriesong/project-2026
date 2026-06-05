import type { Meta, StoryObj } from "@storybook/react";
import { expect } from "@storybook/test";
import { Subtitle } from "./Subtitle";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057208-75886";

const meta: Meta<typeof Subtitle> = {
  title: "UI/Subtitle",
  component: Subtitle,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma `Subtitle` 구현. 2줄 인사말 텍스트 블록. title-large-bold 타이포 + text/primary. `line1`(필수)/`line2`(선택) props 로 텍스트 주입. variant/state/size 없는 단일 정적 프레임.",
      },
    },
  },
  args: {
    line1: "케이티님",
    line2: "행복한 하루되세요!",
  },
};
export default meta;

type Story = StoryObj<typeof Subtitle>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    // 텍스트가 <br/> 로 분리돼 단일 요소 매칭이 안 되므로 textContent 부분 매칭 사용
    await expect(canvasElement).toHaveTextContent("케이티님");
    await expect(canvasElement).toHaveTextContent("행복한 하루되세요!");
  },
};

export const CustomGreeting: Story = {
  args: {
    line1: "반갑습니다",
    line2: "좋은 하루 보내세요!",
  },
};
