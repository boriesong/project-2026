import figma from "@figma/code-connect";
import { Button } from "./Button";

// Figma 노드 40057082:26016 (COMPONENT_SET).
// State variant(Hover/Pressed/Disabled)는 코드에서 :hover/:active/disabled 로 처리되어
// 별도 매핑하지 않는다(Default 기준 스니펫).
figma.connect(
  Button,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057082-26016",
  {
    props: {
      label: figma.string("Label"),
      variant: figma.enum("Type", { Tertiary: "tertiary" }),
    },
    example: (props) => <Button variant={props.variant}>{props.label}</Button>,
  }
);
