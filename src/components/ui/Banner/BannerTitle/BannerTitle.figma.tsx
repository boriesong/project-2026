import figma from "@figma/code-connect";
import { BannerTitle } from "./BannerTitle";

figma.connect(
  BannerTitle,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057217-76205",
  {
    props: {
      size: figma.enum("size", { lg: "lg", md: "md", sm: "sm" }),
    },
    example: (props) => (
      <BannerTitle
        size={props.size}
        title="배너 타이틀"
        description="배너 설명"
      />
    ),
  }
);
