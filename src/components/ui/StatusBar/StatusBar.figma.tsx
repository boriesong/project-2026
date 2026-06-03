import figma from "@figma/code-connect";
import { StatusBar } from "./StatusBar";

// Figma 노드 40057217:78113 ("Utilities/Status Bar").
figma.connect(
  StatusBar,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057217-78113",
  {
    example: () => <StatusBar time="9:41" />,
  }
);
