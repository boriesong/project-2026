import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import {
  BottomNavigation,
  type BottomNavigationItemData,
} from "./BottomNavigation";
import { Home, HomeFill } from "../../icons";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-79325";

// Figma 원본: home 아이콘 아이템 5개, 3번째 Selected.
const ITEMS: BottomNavigationItemData[] = [
  { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
  { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
  { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
  { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
  { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
];

const meta = {
  title: "UI/BottomNavigation/BottomNavigation",
  component: BottomNavigation,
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
          "하단 네비게이션 바. 너비 360 고정, 높이 56. 상단 보더(`border-secondary-01`) + 흰 배경(`surface-primary-04`). `items` 배열과 `activeIndex` 로 N개 아이템 렌더, `onItemClick(index)` 콜백 제공.",
      },
    },
  },
} satisfies Meta<typeof BottomNavigation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoSelection: Story = {
  args: { activeIndex: undefined },
};

export const WithDisabledItem: Story = {
  args: {
    items: [
      { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
      { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
      {
        label: "레이블",
        icon: <Home />,
        activeIcon: <HomeFill />,
        disabled: true,
      },
      { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
      { label: "레이블", icon: <Home />, activeIcon: <HomeFill /> },
    ],
    activeIndex: 0,
  },
};

export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button");
    // 아이템 5개 렌더 확인.
    await expect(buttons).toHaveLength(5);
    // 3번째(index 2)가 선택 상태(aria-current=page) 확인.
    await expect(buttons[2]).toHaveAttribute("aria-current", "page");
    // 첫 아이템 클릭 가능 확인.
    await userEvent.click(buttons[0]);
    await expect(buttons[0]).toBeInTheDocument();
  },
};
