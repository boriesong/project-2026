import figma from "@figma/code-connect";
import { BottomNavigation } from "./BottomNavigation";

// Figma 노드 40057217:79325 — variant 프로퍼티 없는 조합 컴포넌트.
// items 는 코드에서 데이터로 주입하는 구조라 대표 예시로 표현한다(아이콘은 슬롯).
figma.connect(
  BottomNavigation,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057217-79325",
  {
    example: () => (
      <BottomNavigation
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
