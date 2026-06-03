import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: ["@storybook/addon-essentials", "@storybook/addon-designs"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  // public/ 폴더를 Storybook iframe 의 정적 자산 루트로 노출.
  // (Thumbnail / CardBanner 등의 `/images/home/*` 경로 안정성 보장 — dev/build 양쪽에 명시.)
  staticDirs: ["../public"],
  docs: {
    autodocs: "tag",
  },
};

export default config;
