import figma from "@figma/code-connect";
import { SelectChip } from "./SelectChip";

// Figma 노드 40057084:96856 (COMPONENT_SET). State variant 는 :active/disabled 로 처리.
figma.connect(
  SelectChip,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057084-96856",
  {
    props: {
      label: figma.string("Text"),
      active: figma.enum("Active", { On: true, Off: false }),
    },
    example: (props) => (
      <SelectChip active={props.active}>{props.label}</SelectChip>
    ),
  }
);
