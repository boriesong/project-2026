import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { BottomCombi } from "./BottomCombi";
import type { BottomNavigationItemData } from "./BottomNavigation";
import { Home, HomeFill } from "../../icons";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-80914";

const ITEMS: BottomNavigationItemData[] = [
  { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
  { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
  { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
  { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
  { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
];

const meta = {
  title: "UI/BottomNavigation/BottomCombi",
  component: BottomCombi,
  tags: ["autodocs"],
  args: {
    items: ITEMS,
    activeIndex: 2,
  },
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "BottomNavigation(56) + HomeIndicator(34) 합성 컴포넌트. 너비 360 고정, 총 높이 90. iOS 홈 인디케이터가 포함된 하단 영역 전체. `BottomNavigation` 의 모든 props 를 그대로 전달.",
      },
    },
  },
} satisfies Meta<typeof BottomCombi>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // nav + 아이템 5개 렌더 확인.
    const buttons = canvas.getAllByRole("button");
    await expect(buttons).toHaveLength(5);
    // HomeIndicator 핸들 바(장식 span) 존재 확인.
    const bar = canvasElement.querySelector("span[aria-hidden='true']");
    await expect(bar).toBeInTheDocument();
  },
};
