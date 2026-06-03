import figma from "@figma/code-connect";
import { ChipGroup } from "./ChipGroup";

figma.connect(
  ChipGroup,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057208-75805",
  {
    variant: { type: "chipGroup" },
    example: () => (
      <ChipGroup
        chips={[{ label: "전체", active: true }, { label: "데이터" }]}
      />
    ),
  }
);
