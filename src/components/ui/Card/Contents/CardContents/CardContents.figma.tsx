import figma from "@figma/code-connect";
import { CardContents } from "./CardContents";

// Figma 노드 40057208:75758 ("Card/Contents"). titleArea + contentsArea slot 조합.
figma.connect(
  CardContents,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057208-75758",
  {
    example: () => (
      <CardContents titleArea={{ type: "labelText", title: "타이틀" }} />
    ),
  }
);
