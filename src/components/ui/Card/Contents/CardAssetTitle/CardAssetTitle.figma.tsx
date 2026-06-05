import figma from "@figma/code-connect";
import { CardAssetTitle } from "./CardAssetTitle";

// Figma 노드 40057208:75650 (COMPONENT_SET "CardAsset/Title").
figma.connect(
  CardAssetTitle,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057208-75650",
  {
    props: {
      type: figma.enum("type", {
        labelText: "labelText",
        labelIcon: "labelIcon",
        labelTextBtn: "labelTextBtn",
        labelType: "labelType",
        textOnly: "textOnly",
      }),
      titleIcon: figma.boolean("titleIcon"),
      rightIcon: figma.boolean("rightIcon"),
    },
    example: (props) => (
      <CardAssetTitle
        type={props.type}
        title="타이틀"
        titleIcon={props.titleIcon}
        rightIcon={props.rightIcon}
      />
    ),
  }
);
