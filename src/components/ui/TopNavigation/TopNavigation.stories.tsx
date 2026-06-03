import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { fn } from "@storybook/test";
import { TopNavigation } from "./TopNavigation";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057082-60341";

const meta = {
  title: "UI/TopNavigation/TopNavigation",
  component: TopNavigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "상단 네비게이션 바. `type=logo`(흰 배경 + kt 로고) / `type=menu`(회색 배경) variant. 우측 알림·검색 아이콘과 선택적 메뉴 버튼을 제공. 폭은 반응형(min 320 ~ max 1279).",
      },
    },
  },
  args: {
    type: "logo",
    showMenuButton: false,
    showAlarm: true,
    showSearch: true,
    onMenuClick: fn(),
    onAlarmClick: fn(),
    onSearchClick: fn(),
  },
  argTypes: {
    type: { control: "inline-radio", options: ["logo", "menu"] },
  },
} satisfies Meta<typeof TopNavigation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Logo: Story = {
  args: { type: "logo" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("img", { name: "kt" })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "검색" }));
    await expect(args.onSearchClick).toHaveBeenCalledOnce();
  },
};

export const Menu: Story = {
  args: { type: "menu" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.queryByRole("img", { name: "kt" })
    ).not.toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "알림" })).toBeVisible();
  },
};

export const WithMenuButton: Story = {
  args: { type: "menu", showMenuButton: true },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "메뉴" }));
    await expect(args.onMenuClick).toHaveBeenCalledOnce();
  },
};

export const SearchOnly: Story = {
  args: { type: "logo", showAlarm: false, showSearch: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.queryByRole("button", { name: "알림" })
    ).not.toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "검색" })).toBeVisible();
  },
};
