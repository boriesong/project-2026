import figma from "@figma/code-connect";
import { ListText } from "./ListText";

// Figma 노드 40057217:75950 ("ContentsAsset/ListText").
figma.connect(
  ListText,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057217-75950",
  {
    example: () => <ListText>데이터 무제한</ListText>,
  }
);
