// ─── Card/Contents 그룹 barrel ──────────────────────────────────────
// Figma "Card/Contents" 섹션 (node 40057208:75910) 1:1 매핑.
// 사용: import { CardContents, CardAssetTitle, Main, … } from "@/components/ui/Card/Contents"

// Composed card master
export { CardContents } from "./CardContents";
export type { CardContentsProps } from "./CardContents";

// CardAssetTitle (titleArea — 단일 component set, `type` variant)
export { CardAssetTitle } from "./CardAssetTitle";
export type { CardAssetTitleProps, CardAssetTitleType } from "./CardAssetTitle";

// ContentsArea 변형 (5)
export {
  Main,
  ListItem,
  ChipGroup,
  ListTextGroup,
  BannerGroup,
} from "./ContentsArea";
export type {
  MainProps,
  MainAmountRow,
  ListItemProps,
  ListItemBanner,
  ChipGroupProps,
  ChipGroupItem,
  ListTextGroupProps,
  ListTextGroupItem,
  BannerGroupProps,
  BannerGroupItem,
} from "./ContentsArea";

// ContentsAsset primitives (3)
export { ButtonArea, Thumbnail, ListText } from "./ContentsAsset";
export type {
  ButtonAreaProps,
  ThumbnailProps,
  ListTextProps,
} from "./ContentsAsset";
