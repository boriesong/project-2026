import figma from "@figma/code-connect";
import { ListTextGroup } from "./ListTextGroup";

figma.connect(
  ListTextGroup,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057208-75805",
  {
    variant: { type: "listTextGroup" },
    example: () => (
      <ListTextGroup
        items={[{ text: "데이터 무제한" }, { text: "통화 무제한" }]}
      />
    ),
  }
);
