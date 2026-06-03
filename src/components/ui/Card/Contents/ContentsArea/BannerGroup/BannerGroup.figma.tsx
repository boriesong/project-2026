import figma from "@figma/code-connect";
import { BannerGroup } from "./BannerGroup";

figma.connect(
  BannerGroup,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057208-75805",
  {
    variant: { type: "bannerGroup" },
    example: () => (
      <BannerGroup
        banners={[{ title: "이벤트 배너", description: "혜택 안내" }]}
      />
    ),
  }
);
