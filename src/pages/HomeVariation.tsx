import type { HTMLAttributes } from "react";
import {
  Benefit,
  BenefitFill,
  Desktop,
  KLogoRedFill,
  KtLogo,
  KtLogoFill,
  Menu,
  Mobile,
  ShopperBag,
  ShopperBagFill,
} from "../components/icons";
import { CardBanner } from "../components/ui/Banner";
import {
  BannerGroup,
  CardContents,
  ChipGroup,
  ListItem,
  ListTextGroup,
  Main,
} from "../components/ui/Card/Contents";
import {
  BottomCombi,
  type BottomNavigationItemData,
} from "../components/ui/BottomNavigation";
import { StatusBar } from "../components/ui/StatusBar";
import { Subtitle } from "../components/ui/Subtitle";
import { TopNavigation } from "../components/ui/TopNavigation";

function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

// Figma 원본: 5개 아이템. 3번째(인덱스 2) "마이케이티"가 선택 상태(Bold).
// 아이콘은 Figma export 자산(아이콘 라이브러리)을 재사용 — 임의 변경 없음.
const BOTTOM_NAV_ITEMS: BottomNavigationItemData[] = [
  { label: "메뉴", icon: <Menu /> },
  { label: "혜택", icon: <Benefit />, activeIcon: <BenefitFill /> },
  { label: "마이케이티", icon: <KtLogo />, activeIcon: <KtLogoFill /> },
  { label: "샵", icon: <ShopperBag />, activeIcon: <ShopperBagFill /> },
  { label: "마이K", icon: <KLogoRedFill /> },
];

export interface HomeVariationProps extends HTMLAttributes<HTMLDivElement> {}

/**
 * 마이케이티 KT 홈 화면 — 6월 프로모션 버전.
 * 기존 `Home` 의 컴포넌트 구조를 그대로 유지하고, 기획안(No.1~5)에 따라
 * 카드 텍스트·금액·네비게이션 베리언트만 교체한 변형 버전.
 * 뷰포트 360×780, 본문은 스크롤 가능.
 */
export function HomeVariation({ className, ...props }: HomeVariationProps) {
  return (
    <div
      className={cn(
        "mx-auto flex h-[780px] w-[360px] flex-col bg-surface-primary-02 font-sans",
        className
      )}
      {...props}
    >
      {/* 고정 상단 — StatusBar + TopNavigation(No.1: Logo 타입 베리언트, kt 로고+알림+검색) */}
      <div className="flex w-[360px] shrink-0 flex-col items-start">
        <StatusBar />
        <TopNavigation type="logo" />
      </div>

      {/* 스크롤 영역 */}
      <div className="flex flex-1 flex-col items-center gap-3 overflow-y-auto pb-6">
        {/* 1. Subtitle (No.2) */}
        <Subtitle line1="김케이티님" line2="여름이 살짝 다가왔어요" />

        {/* 2. 모바일 계정 정보 (No.3: 인터넷 → 모바일, 회선번호 마스킹) — labelType */}
        <CardContents
          titleArea={{
            type: "labelType",
            typeLabel: "모바일",
            label: "010-1234-****",
          }}
        />

        {/* 3. 나의 통신요금 (No.3: 기간·금액 텍스트 변경) */}
        <CardContents
          titleArea={{
            type: "labelText",
            title: "나의 통신요금",
            date: "26.06.01~26.06.30",
            description: "7월1일 명세서가 있습니다",
          }}
          contentsArea={
            <Main
              totalAmount="85,400"
              rows={[
                { label: "이용금액", amount: "125,400" },
                { label: "할인요금", amount: "-40,000", negative: true },
              ]}
              buttonArea={{
                primaryLabel: "즉시납부",
                secondaryLabel: "납부방법 변경",
              }}
            />
          }
        />

        {/* 4. 프로모션 배너 (No.4: 배너 텍스트 변경) — CardBanner/lg */}
        <CardBanner
          size="lg"
          alt="여름맞이 유심 개통 2만원 쿠폰"
          title="여름맞이 유심 개통 2만원 쿠폰"
          description="6.1 ~ 6.30"
        />

        {/* 5. KT 안심 정보 — labelIcon(타이틀 + 우측 chevron-up) + ListItem (변경 없음) */}
        <CardContents
          titleArea={{
            type: "labelIcon",
            title: "KT 안심 정보",
            titleIcon: false,
          }}
          contentsArea={
            <ListItem
              label="안심QR"
              title="큐싱 사기, 안심QR로 예방하세요"
              banner={{
                alt: "유심 셀프개통 배너",
                title: (
                  <>
                    <p>유심 셀프개통하고</p>
                    <p>최대 3만원 받자</p>
                  </>
                ),
              }}
            />
          }
        />

        {/* 6. 인기 메뉴 (No.5: labelArea 아이콘 삭제 + 칩 텍스트 변경) */}
        <CardContents
          titleArea={{
            type: "labelIcon",
            title: "인기 메뉴",
            titleIcon: false,
            description: "내게 유용한 서비스",
          }}
          contentsArea={
            <ChipGroup
              chips={[
                { label: "#데이터 선물하기" },
                { label: "#로밍" },
                { label: "#멤버십" },
                { label: "#부가서비스 관리" },
              ]}
            />
          }
        />

        {/* 7. 무엇을 도와드릴까요? — labelTextBtn(더보기) + BannerGroup (변경 없음) */}
        <CardContents
          titleArea={{
            type: "labelTextBtn",
            title: "무엇을 도와드릴까요?",
            buttonLabel: "더보기",
          }}
          contentsArea={
            <BannerGroup
              banners={[
                {
                  title: "고장진단케어",
                  description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
                },
                {
                  title: "고장진단케어",
                  description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
                },
                {
                  title: "고장진단케어",
                  description: "인터넷, tv, 인터넷 전화에 문제가 있나요?",
                },
              ]}
            />
          }
        />

        {/* 8. KT의 이런 상품 어떠세요? — labelText + ListTextGroup (변경 없음) */}
        <CardContents
          titleArea={{ type: "labelText", title: "KT의 이런 상품 어떠세요?" }}
          contentsArea={
            <ListTextGroup
              items={[
                {
                  icon: <Mobile size="xsmall" />,
                  text: "모바일 추천 상품보기",
                },
                { icon: <Desktop size="xsmall" />, text: "TV 추천 상품보기" },
              ]}
            />
          }
        />
      </div>

      {/* 고정 하단 — BottomNavigation + HomeIndicator (변경 없음) */}
      <BottomCombi
        className="shrink-0"
        items={BOTTOM_NAV_ITEMS}
        activeIndex={2}
      />
    </div>
  );
}
