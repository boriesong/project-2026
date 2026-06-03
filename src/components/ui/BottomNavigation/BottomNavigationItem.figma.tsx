import figma from "@figma/code-connect";
import { BottomNavigationItem } from "./BottomNavigationItem";

/**
 * Figma Code Connect 매핑 — BottomNavigationItem.
 *
 * 연결 대상: COMPONENT_SET `40057217:79211`.
 * 프로퍼티명은 Figma 컴포넌트 정의(REST API 확인)와 1:1로 맞춤:
 *   label(TEXT) / state(VARIANT) / icon(INSTANCE_SWAP) / icon2(INSTANCE_SWAP→activeIcon)
 * publish 전 `npm run connect:parse`로 검증할 것.
 */
figma.connect(
  BottomNavigationItem,
  "https://www.figma.com/design/4KU6pBQi5NMtAsciEC6xCp/-KT-실습용--디자인-시스템?node-id=40057217-79211",
  {
    props: {
      label: figma.string("label"),
      state: figma.enum("state", {
        Default: "default",
        Selected: "selected",
        Disabled: "disabled",
      }),
      icon: figma.instance("icon"),
      activeIcon: figma.instance("icon2"),
    },
    example: (props) => (
      <BottomNavigationItem
        label={props.label}
        state={props.state}
        icon={props.icon}
        activeIcon={props.activeIcon}
      />
    ),
  }
);
