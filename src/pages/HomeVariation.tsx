import type { HTMLAttributes } from "react";
import {
  Benefit,
  BenefitFill,
  Desktop,
  Info,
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
 * 마이케이티 KT 홈 화면 — 상품 미가입자용 베리언트(`Home.tsx` 기반).
 * 기존 디자인 시스템 컴포넌트와 레이아웃을 그대로 유지하고, 기획 No.1~6의
 * 텍스트·아이콘·상태(빈 상태)만 교체한다.
 * 고정 상단(StatusBar + TopNavigation logo) → 스크롤 컨테이너(섹션들) → 고정 하단(BottomCombi).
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
      {/* 고정 상단 — No.1: StatusBar + TopNavigation(logo: kt 로고 + 알림 + 검색) */}
      <div className="flex w-[360px] shrink-0 flex-col items-start">
        <StatusBar />
        <TopNavigation type="logo" />
      </div>

      {/* 스크롤 영역 */}
      <div className="flex flex-1 flex-col items-center gap-3 overflow-y-auto pb-6">
        {/* 1. Subtitle — No.2 텍스트 변경 */}
        <Subtitle line1="김케이티님" line2="여름이 살짝 다가왔어요" />

        {/* 2. 인터넷 — No.3: 상품 미가입자용 안내(textOnly) */}
        {/* Subtitle과의 간격 40px: 컨테이너 gap-3(12px) + margin-top 28px = var(--space-40) */}
        <CardContents
          style={{
            marginTop: "calc(var(--space-40, 40px) - var(--space-12, 12px))",
          }}
          titleArea={{
            type: "textOnly",
            title: "KT 모바일, 인터넷, TV 등 일반 상품 가입해보세요",
          }}
        />

        {/* 3. 나의 통신요금 — No.4: 타이틀 아이콘 교체(Info) + 빈 상태(mainDisabled) */}
        <CardContents
          titleArea={{
            type: "labelIcon",
            title: "나의 통신요금",
            titleIcon: <Info size="xsmall" className="shrink-0" />,
            rightIcon: false,
          }}
          contentsArea={
            <Main
              type="mainDisabled"
              emptyText="이용중인 상품이 없습니다."
              buttonArea={{
                primaryLabel: "해지명세서 조회",
                secondaryLabel: "해지상품 요금납부",
              }}
            />
          }
        />

        {/* 4. 프로모션 배너 (CardBanner/lg) — No.5: 제목/기간 텍스트 변경(두 줄) */}
        <CardBanner
          size="lg"
          alt="여름맞이 유심 개통 2만원 쿠폰"
          title={
            <>
              <p>여름맞이 유심 개통</p>
              <p>2만원 쿠폰</p>
            </>
          }
          description="6.1 ~ 6.30"
        />

        {/* 5. KT 안심 정보 — labelIcon(타이틀 + 우측 chevron-up) + ListItem (유지) */}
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

        {/* 6. 인기 메뉴 — No.6: titleArea 아이콘(Refresh) 삭제 + 칩 텍스트 변경 */}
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

        {/* 7. 무엇을 도와드릴까요? — labelTextBtn(더보기) + BannerGroup (유지) */}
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

        {/* 8. KT의 이런 상품 어떠세요? — labelText + ListTextGroup (유지) */}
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

      {/* 고정 하단 — BottomNavigation + HomeIndicator (유지) */}
      <BottomCombi
        className="shrink-0"
        items={BOTTOM_NAV_ITEMS}
        activeIndex={2}
      />
    </div>
  );
}
