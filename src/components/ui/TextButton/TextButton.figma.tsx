import figma from "@figma/code-connect";
import { TextButton } from "./TextButton";

// Figma 노드 40057082:25524 (COMPONENT_SET). State variant 는 :hover/:active/disabled 로 처리.
figma.connect(
  TextButton,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057082-25524",
  {
    props: {
      label: figma.string("Label"),
    },
    example: (props) => (
      <TextButton trailingIcon="chevron-right" size="xsmall">
        {props.label}
      </TextButton>
    ),
  }
);
