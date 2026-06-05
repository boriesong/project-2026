import type { Meta, StoryObj } from "@storybook/react";
import {
  Refresh,
  Desktop,
  Mobile,
  Unlock,
  Lock,
  AlarmUnread,
  Alarm,
  Menu,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  KtLogo,
  ShopperBag,
  Benefit,
  Home,
  Close,
  Search,
  Info,
  DeleteFill,
  KLogoFill,
  KtLogoFill,
  ShopperBagFill,
  BenefitFill,
  HomeFill,
  KLogoRedFill,
  BookmarkFill,
  type IconProps,
} from "./icons";

const FIGMA_URL =
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-%EC%8B%A4%EC%8A%B5%EC%9A%A9--%EB%94%94%EC%9E%90%EC%9D%B8-%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=40057082-24918";

const meta: Meta = {
  title: "Icons/Catalog",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "Figma Icon 섹션(노드 40057082:24918)의 27개 아이콘. SVG 는 `currentColor` 로 그려져 부모 `text-*` 색을 자동 추종. 고정색 4건: `AlarmUnread` 배지(red-500), `BookmarkFill` 별(static-white), `KLogoRedFill` 본체(brand-myk-red-400).",
      },
    },
  },
};
export default meta;

type Story = StoryObj;

type Entry = { id: string; Component: (p: IconProps) => React.JSX.Element };

const ALL: Entry[] = [
  { id: "Refresh", Component: Refresh },
  { id: "Desktop", Component: Desktop },
  { id: "Mobile", Component: Mobile },
  { id: "Unlock", Component: Unlock },
  { id: "Lock", Component: Lock },
  { id: "AlarmUnread", Component: AlarmUnread },
  { id: "Alarm", Component: Alarm },
  { id: "Menu", Component: Menu },
  { id: "ChevronUp", Component: ChevronUp },
  { id: "ChevronDown", Component: ChevronDown },
  { id: "ChevronLeft", Component: ChevronLeft },
  { id: "ChevronRight", Component: ChevronRight },
  { id: "KtLogo", Component: KtLogo },
  { id: "ShopperBag", Component: ShopperBag },
  { id: "Benefit", Component: Benefit },
  { id: "Home", Component: Home },
  { id: "Close", Component: Close },
  { id: "Search", Component: Search },
  { id: "Info", Component: Info },
  { id: "DeleteFill", Component: DeleteFill },
  { id: "KLogoFill", Component: KLogoFill },
  { id: "KtLogoFill", Component: KtLogoFill },
  { id: "ShopperBagFill", Component: ShopperBagFill },
  { id: "BenefitFill", Component: BenefitFill },
  { id: "HomeFill", Component: HomeFill },
  { id: "KLogoRedFill", Component: KLogoRedFill },
  { id: "BookmarkFill", Component: BookmarkFill },
];

export const AllIcons: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-6">
        {ALL.map(({ id, Component }) => (
          <div
            key={id}
            className="flex flex-col items-center gap-3 text-text-primary"
          >
            <Component />
            <code className="text-xs text-text-tertiary-01 text-center break-all">
              {id}
            </code>
          </div>
        ))}
      </div>
    </div>
  ),
};

const SIZES = [
  "xxsmall",
  "xsmall",
  "small",
  "medium",
  "large",
  "xlarge",
  "xxlarge",
] as const;

export const Sizes: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <p className="text-sm text-text-tertiary-01 mb-4">
        Home 아이콘 × 7 size 토큰. 12 / 16 / 20 / 24 / 32 / 48 / 56 px.
      </p>
      <div className="flex gap-6 items-end text-text-primary">
        {SIZES.map((s) => (
          <div key={s} className="flex flex-col items-center gap-2">
            <Home size={s} />
            <code className="text-xs text-text-tertiary-01">{s}</code>
          </div>
        ))}
      </div>
    </div>
  ),
};

const COLORS = [
  { className: "text-text-primary", label: "text-text-primary" },
  { className: "text-text-secondary-01", label: "text-text-secondary-01" },
  {
    className: "text-text-feedback-critical-01",
    label: "text-text-feedback-critical-01",
  },
  { className: "text-text-disabled-01", label: "text-text-disabled-01" },
];

export const Colors: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <p className="text-sm text-text-tertiary-01 mb-4">
        같은 아이콘(Home)을 부모 <code>text-*</code> 색으로 4가지 톤.
        currentColor 가 자동 상속.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
        {COLORS.map(({ className, label }) => (
          <div
            key={className}
            className={`flex flex-col items-center gap-3 ${className}`}
          >
            <Home size="large" />
            <code className="text-xs text-text-tertiary-01">{label}</code>
          </div>
        ))}
      </div>
    </div>
  ),
};

const PAIRS = [
  { name: "home", Line: Home, Fill: HomeFill },
  { name: "kt_logo", Line: KtLogo, Fill: KtLogoFill },
  { name: "shopper_bag", Line: ShopperBag, Fill: ShopperBagFill },
  { name: "benefit", Line: Benefit, Fill: BenefitFill },
];

export const LineVsFill: Story = {
  render: () => (
    <div className="bg-background-default p-6 font-sans">
      <p className="text-sm text-text-tertiary-01 mb-4">
        4 쌍의 line / fill 비교. 동일 currentColor 적용 시 시각적 강도 차이.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-text-primary">
        {PAIRS.map(({ name, Line, Fill }) => (
          <div
            key={name}
            className="flex items-center gap-6 border border-border-secondary-01 rounded-[var(--radius-8)] p-4"
          >
            <code className="text-xs text-text-tertiary-01 w-fit shrink-0">
              {name}
            </code>
            <div className="flex items-center gap-4">
              <Line size="large" />
              <Fill size="large" />
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};
