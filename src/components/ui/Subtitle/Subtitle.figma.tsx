import figma from "@figma/code-connect";
import { Subtitle } from "./Subtitle";

// Figma 노드 40057208:75886 ("Subtitle").
figma.connect(
  Subtitle,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057208-75886",
  {
    example: () => (
      <Subtitle line1="안녕하세요," line2="오늘도 좋은 하루 되세요" />
    ),
  }
);
