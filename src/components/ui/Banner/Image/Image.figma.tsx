import figma from "@figma/code-connect";
import { Image } from "./Image";

figma.connect(
  Image,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057217-76192",
  {
    props: {
      size: figma.enum("size", { lg: "lg", md: "md", sm: "sm" }),
    },
    example: (props) => <Image size={props.size} />,
  }
);
