import figma from "@figma/code-connect";
import { BottomCombi } from "./BottomCombi";

// Figma 노드 40057217:80914 — BottomNavigation + HomeIndicator 조합.
figma.connect(
  BottomCombi,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057217-80914",
  {
    example: () => (
      <BottomCombi
        activeIndex={0}
        items={[
          { label: "홈", icon: <span /> },
          { label: "혜택", icon: <span /> },
          { label: "쇼핑백", icon: <span /> },
        ]}
      />
    ),
  }
);
