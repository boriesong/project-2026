import figma from "@figma/code-connect";
import { ButtonArea } from "./ButtonArea";

// Figma 노드 40057208:75699 ("ContentsAsset/ButtonArea").
figma.connect(
  ButtonArea,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057208-75699",
  {
    example: () => <ButtonArea primaryLabel="확인" secondaryLabel="취소" />,
  }
);
