import figma from "@figma/code-connect";
import { TopNavigation } from "./TopNavigation";

// Figma 노드 40057082:60341 (COMPONENT_SET).
figma.connect(
  TopNavigation,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057082-60341",
  {
    props: {
      type: figma.enum("Type", { Logo: "logo", Menu: "menu" }),
      showMenuButton: figma.boolean("Menu Button"),
    },
    example: (props) => (
      <TopNavigation type={props.type} showMenuButton={props.showMenuButton} />
    ),
  }
);
