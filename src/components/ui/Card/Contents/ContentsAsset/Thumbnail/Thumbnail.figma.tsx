import figma from "@figma/code-connect";
import { Thumbnail } from "./Thumbnail";

// Figma 노드 40057217:76281 ("ContentsAsset/Thumbnail").
figma.connect(
  Thumbnail,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057217-76281",
  {
    example: () => <Thumbnail />,
  }
);
