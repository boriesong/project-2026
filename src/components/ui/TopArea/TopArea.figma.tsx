import figma from "@figma/code-connect";
import { TopArea } from "./TopArea";

// Figma 노드 40057217:78148 ("TopArea") — StatusBar + TopNavigation 조합.
figma.connect(
  TopArea,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057217-78148",
  {
    example: () => <TopArea time="9:41" />,
  }
);
