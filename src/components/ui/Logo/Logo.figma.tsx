import figma from "@figma/code-connect";
import { Logo } from "./Logo";

// Figma 노드 40057217:77983 ("Logo").
figma.connect(
  Logo,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057217-77983",
  {
    example: () => <Logo />,
  }
);
