import figma from "@figma/code-connect";
import { HomeIndicator } from "./HomeIndicator";

// Figma 노드 40057217:78088 ("Utilities/Home Indicator").
figma.connect(
  HomeIndicator,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057217-78088",
  {
    example: () => <HomeIndicator />,
  }
);
