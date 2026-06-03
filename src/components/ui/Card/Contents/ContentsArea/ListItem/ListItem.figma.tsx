import figma from "@figma/code-connect";
import { ListItem } from "./ListItem";

figma.connect(
  ListItem,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057208-75805",
  {
    variant: { type: "listItem" },
    example: () => <ListItem label="안심QR" title="QR 결제" />,
  }
);
