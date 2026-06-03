import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { BottomNavigationItem } from "./BottomNavigationItem";
import { Home, HomeFill } from "../../icons";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057217-79211";

const meta = {
  title: "UI/BottomNavigation/BottomNavigationItem",
  component: BottomNavigationItem,
  tags: ["autodocs"],
  args: {
    label: "레이블",
    icon: <Home />,
    activeIcon: <HomeFill />,
    state: "default",
  },
  argTypes: {
    state: {
      control: "inline-radio",
      options: ["default", "selected", "disabled"],
    },
  },
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "하단 네비게이션 아이템 원자. 72×56 고정. 3-state(`default`/`selected`/`disabled`). 선택 시 `activeIcon`(fill) + `text-text-primary`/bold, 기본 `text-text-tertiary-04`/semibold, 비활성 `text-text-disabled-04`.",
      },
    },
  },
} satisfies Meta<typeof BottomNavigationItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { state: "default" },
};

export const Selected: Story = {
  args: { state: "selected" },
};

export const Disabled: Story = {
  args: { state: "disabled" },
};

export const Playground: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    // 라벨 렌더 확인.
    await expect(button).toHaveTextContent(args.label);
    // 클릭 동작 확인(기본 상태는 클릭 가능).
    await userEvent.click(button);
    await expect(button).toBeInTheDocument();
  },
};
