import figma from "@figma/code-connect";
import { Main } from "./Main";

// ContentsArea COMPONENT_SET(40057208:75805) 의 variant type=main 에 매핑.
figma.connect(
  Main,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057208-75805",
  {
    variant: { type: "main" },
    example: () => (
      <Main
        totalAmount="1,234,567"
        rows={[{ label: "이번 달 사용금액", amount: "12,000" }]}
      />
    ),
  }
);

// 같은 COMPONENT_SET 의 variant type=mainDisabled (통신요금 상품 없음 빈 상태).
figma.connect(
  Main,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057208-75805",
  {
    variant: { type: "mainDisabled" },
    example: () => (
      <Main
        type="mainDisabled"
        buttonArea={{
          primaryLabel: "해지명세서 조회",
          secondaryLabel: "해시상품 요금납부",
        }}
      />
    ),
  }
);
