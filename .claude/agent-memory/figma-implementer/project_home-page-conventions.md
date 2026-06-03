---
name: home-page-conventions
description: Conventions for page-level composition (routing, tests, fixed-width frame) in kt-test
metadata:
  type: project
---

Page composition conventions discovered while building `/home`:

- **Routing:** `react-router-dom` v7 is the chosen router. `main.tsx` wraps `<App/>` in `<BrowserRouter>`; `App.tsx` holds `<Routes>` with `'/' → <Navigate to="/home" replace/>`. Pages live in `src/pages/<Name>/` with 4-file rule (tsx/stories/test/index).
- **Tests (no installed runner):** the repo has NO `vitest` or `@testing-library/react` installed; `tsconfig` includes `src` so `.test.tsx` files are type-checked by `npm run build`. Existing `.test.tsx` (e.g. BottomNavigation) follow a smoke-test pattern: import `{ expect }` from `@storybook/test`, render via `react-dom` `createRoot` + `act`, export a `run<Name>SmokeTests()` function, guarded by an `import.meta.vitest` block. Match this — do NOT import vitest/@testing-library.
- **Router in stories/tests:** wrap with `MemoryRouter` decorator (stories) / element (tests) so router-aware components don't throw.
- **Fixed-width exception:** `w-[360px]` / `w-[320px]` / `w-[280px]` arbitrary widths are the documented, accepted "디자인 원본 고정 폭 (토큰 외)" idiom across TopArea/BottomCombi/CardContents — NOT a hardcoding violation. The design-token check script (`scripts/check-design-tokens.sh`) passes them.

**Why:** keeps new pages consistent with the established design-system codebase and passes the PostToolUse gate hooks (check-design-tokens.sh, check-story-exists.sh).
**How to apply:** reuse this exact stack when adding more pages. See [[figma-mcp-unavailable]].
