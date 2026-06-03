# Figma Code Connect 운영 가이드

공식 Figma Code Connect(`@figma/code-connect`) 도입 결과 및 운영 절차.

> 참고: 이 프로젝트에는 Claude Code MCP용 `figma-code-connect.json`(커스텀 매핑)도
> 별도로 존재한다. **둘은 다른 시스템**이다. 이 문서는 **공식 CLI** 파이프라인을 다룬다.

## 구성 요소

| 항목     | 위치                                  | 역할                                   |
| -------- | ------------------------------------- | -------------------------------------- |
| CLI      | `@figma/code-connect` (devDependency) | parse/publish 실행                     |
| 설정     | `figma.config.json`                   | React 파서 + `.figma.tsx` include 범위 |
| 매핑     | `src/components/ui/**/*.figma.tsx`    | Figma 노드 ↔ 코드 컴포넌트 연결        |
| 스크립트 | `package.json`                        | 아래 npm run 명령                      |

## npm 스크립트

```bash
npm run connect:parse      # 매핑 파일 → JSON 변환 검증 (토큰 불필요)
npm run connect:create -- <figma-node-url>   # 노드 URL로 .figma.tsx 보일러플레이트 생성 (토큰 필요)
npm run connect:publish    # Figma 서버에 매핑 업로드 (토큰 필요)
npm run connect:unpublish  # 매핑 제거
```

## 최초 1회: Figma 토큰 설정 (사용자 수행)

1. Figma → Settings → Security → **Personal access tokens** 발급
   - 스코프: **Code Connect → Write**, **File content → Read**
2. 셸 환경변수로 설정 (`.env`는 git 제외됨):
   ```bash
   export FIGMA_ACCESS_TOKEN="figd_..."
   ```
   또는 `--token` 플래그로 전달: `npm run connect:publish -- --token figd_...`

## 새 컴포넌트 매핑 추가 절차

1. **생성**: `npm run connect:create -- "<figma-node-url>"`
   → 해당 컴포넌트 폴더에 `<Name>.figma.tsx` 보일러플레이트 생성
2. **수정**: `props`/`example`을 실제 코드 컴포넌트 props에 맞게 보정
   - `figma.string("레이어명")`, `figma.enum("Variant명", {...})`, `figma.instance("슬롯명")`
3. **검증**: `npm run connect:parse` (에러 없는지 확인)
4. **배포**: `npm run connect:publish`
5. Figma Dev Mode에서 해당 컴포넌트 선택 → 코드 스니펫 노출 확인

## 현재 매핑 현황

`src/components/ui/`의 전체 컴포넌트 **25개 매핑·배포 완료** (`*.figma.tsx`). 각 파일은 해당 컴포넌트 폴더에 위치.

| 컴포넌트             | Figma 노드                                | 매핑된 prop (Figma→코드)                                              |
| -------------------- | ----------------------------------------- | --------------------------------------------------------------------- |
| BannerTitle          | `40057217:76205` SET                      | `size`→`size`                                                         |
| CardBanner           | `40057217:76187` SET                      | `size`→`size`                                                         |
| Image                | `40057217:76192` SET                      | `size`→`size`                                                         |
| BottomNavigationItem | `40057217:79211` SET                      | `label`→`label`, `state`→`state`, `icon`→`icon`, `icon2`→`activeIcon` |
| BottomNavigation     | `40057217:79325` CMP                      | (props 없음)                                                          |
| BottomCombi          | `40057217:80914` CMP                      | (props 없음)                                                          |
| Button               | `40057082:26016` SET                      | `Label`→children, `Type`→`variant`                                    |
| CardAssetTitle       | `40057208:75650` SET                      | `type`→`type`, `titleIcon`→`titleIcon`, `rightIcon`→`rightIcon`       |
| CardContents         | `40057208:75758` CMP                      | (slot 예시)                                                           |
| Main                 | `40057208:75805` SET `type=main`          | (variant restriction)                                                 |
| ChipGroup            | `40057208:75805` SET `type=chipGroup`     | (variant restriction)                                                 |
| ListItem             | `40057208:75805` SET `type=listItem`      | (variant restriction)                                                 |
| ListTextGroup        | `40057208:75805` SET `type=listTextGroup` | (variant restriction)                                                 |
| BannerGroup          | `40057208:75805` SET `type=bannerGroup`   | (variant restriction)                                                 |
| ButtonArea           | `40057208:75699` CMP                      | (props 없음)                                                          |
| ListText             | `40057217:75950` CMP                      | (children 예시)                                                       |
| Thumbnail            | `40057217:76281` CMP                      | (props 없음)                                                          |
| HomeIndicator        | `40057217:78088` CMP                      | (props 없음)                                                          |
| Logo                 | `40057217:77983` CMP                      | (props 없음)                                                          |
| SelectChip           | `40057084:96856` SET                      | `Text`→children, `Active`→`active`                                    |
| StatusBar            | `40057217:78113` CMP                      | (props 없음)                                                          |
| Subtitle             | `40057208:75886` CMP                      | (props 없음)                                                          |
| TextButton           | `40057082:25524` SET                      | `Label`→children                                                      |
| TopArea              | `40057217:78148` CMP                      | (props 없음)                                                          |
| TopNavigation        | `40057082:60341` SET                      | `Type`→`type`, `Menu Button`→`showMenuButton`                         |

> **변형(variant) 매핑 참고:** ContentsArea(SET `40057208:75805`)는 코드상 5개 컴포넌트(Main/ChipGroup/ListItem/ListTextGroup/BannerGroup)로 분리되어, 각 `.figma.tsx`가 `variant: { type: ... }` restriction으로 동일 SET에 연결됨.
> **State 변형 미매핑:** Button/TextButton/SelectChip의 Hover/Pressed/Disabled 등 상태 variant는 코드에서 CSS(`:hover`/`:active`/`disabled`)로 처리되어 prop 매핑하지 않음(Default 기준 스니펫).
>
> Figma 파일 key: `4KU6pBQi5NMtAsciEC6xCp`. 노드 ID는 URL에서 `:` → `-`로 변환해 사용.
