# Tasks: Hệ thống giải (Awards System)

**Frame**: `zFYDgyj_pD-he-thong-giai`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, US4)
- **|**: File path affected by this task

---

## Phase 1: Setup (Asset Verification)

**Purpose**: Verify all existing assets are present before implementation begins

- [ ] T001 Verify all existing assets are present in `public/assets/` — confirm hero-bg.png, root-further-logo.png, award-bg.png, award-top-talent.png, award-top-project.png, award-top-project-leader.png, award-best-manager.png, award-signature-creator.png, award-mvp.png, kudos-bg.png, kudos-logo.svg, logo-saa.png exist (no copying needed) | public/assets/

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Core data, translations, icons, and hooks required before building page components

**CRITICAL**: No user story work can begin until this phase is complete

- [ ] T002 Extend `AwardCategory` type in awards.ts with optional fields (`prizeCount?: string`, `prizeValue?: string`, `prizeUnit?: string`, `fullDescriptionKey?: string`) and add prize data to all 6 entries (Top Talent: 10/Đơn vị/7.000.000 VNĐ, Top Project: 02/Tập thể/15.000.000 VNĐ, Top Project Leader: 03/Cá nhân/7.000.000 VNĐ, Best Manager: 01/Cá nhân/10.000.000 VNĐ, Signature 2025: 01//5.000.000+8.000.000 VNĐ, MVP: 01//15.000.000 VNĐ). Backward compatible — Homepage AwardCard unchanged | src/data/awards.ts
- [ ] T003 Create awards-translations.ts with Vietnamese and English translations for section title ("Hệ thống giải thưởng SAA 2025"), caption ("Sun* annual awards 2025"), full award descriptions for all 6 categories, prize labels ("Số lượng giải thưởng:", "Giá trị giải thưởng:", "Chi tiết giải thưởng"), and sidebar navigation labels. Export `getAwardsTranslation(locale, key)` following homepage-translations.ts pattern | src/libs/i18n/awards-translations.ts
- [ ] T004 [P] Create TargetIcon component — inline SVG target/crosshair icon (24x24 viewBox), accepts `className` prop. Used in sidebar nav items and prize count rows | src/components/icons/TargetIcon.tsx
- [ ] T005 [P] Create DiamondIcon component — inline SVG diamond/gem icon (24x24 viewBox), accepts `className` prop. Used in prize value rows | src/components/icons/DiamondIcon.tsx
- [ ] T006 [P] Create LicenseIcon component — inline SVG license/document icon (24x24 viewBox), accepts `className` prop. Used in prize details link rows | src/components/icons/LicenseIcon.tsx
- [ ] T007 Create useScrollspy custom hook — accepts array of section `id` strings, returns `{ activeId, setActiveId }`. Uses IntersectionObserver with `threshold: 0.3` and `rootMargin: "-100px 0px -50% 0px"` for fixed header offset. Accepts optional `enabled` boolean to temporarily disable during programmatic scroll. Cleans up observer on unmount | src/hooks/use-scrollspy.ts

**Checkpoint**: Foundation ready — award data extended, translations created, icons built, scrollspy hook available

---

## Phase 3: US1 + US2 — Core Page + Sidebar Navigation (Priority: P1)

**Goal**: Display all 6 award detail cards with descriptions, prize counts, and prize values. Sticky sidebar navigation with scrollspy for in-page navigation.

**Independent Test**: Navigate to `/awards-information` as authenticated user, verify all sections render correctly, click sidebar items to smooth-scroll, scroll manually and verify sidebar active state updates.

### Components (US1 + US2)

- [ ] T008 [US1] Create AwardsHero component — simplified hero banner with hero-bg.png background (next/image, priority), gradient overlay (`linear-gradient(18deg, #00101A 15.48%, rgba(0,18,29,0.46) 52.13%, rgba(0,19,32,0) 63.41%)`), "ROOT FURTHER" logo (root-further-logo.png, 451px width). No countdown timer, no CTA buttons. Background images use `aria-hidden="true"`. Height: 400px desktop, 340px tablet, auto/min-280px mobile | src/components/awards/AwardsHero.tsx
- [ ] T009 [US1] Create PrizeInfo component — displays prize information rows. Row 1: TargetIcon + "Số lượng giải thưởng:" label + count in gold pill badge + unit text. Row 2: DiamondIcon + "Giá trị giải thưởng:" label + value text (gold, 20px bold). Row 3: LicenseIcon + "Chi tiết giải thưởng" link (gold, hover underline). Each row has `aria-label` for accessibility. Props: `prizeCount`, `prizeUnit`, `prizeValue`, `slug`, `locale` | src/components/awards/PrizeInfo.tsx
- [ ] T010 [US1] Create AwardDetailCard component — individual award detail card. Semantic `<section>` with `id={slug}` and `scroll-margin-top: 100px`. Horizontal layout on desktop (flex-row, gap 40px): left image area (336x336 container with radial glow, 280x280 award image via next/image lazy), right content (title `<h3>`, full description paragraph, PrizeInfo). Vertical on mobile (flex-col). Props: award data object, locale | src/components/awards/AwardDetailCard.tsx
- [ ] T011 [US2] Create AwardsSidebar component (`'use client'`) — sticky sidebar navigation with scrollspy. Uses useScrollspy hook with 6 award section ids. Desktop: sticky (width 240px, top 100px), flex-col, gap 8px. Nav items: TargetIcon + label, border-left 3px (gold when active). States: normal (white/70%), hover (white, bg white/5%), active (gold, weight 700, bg gold/8%). Click handler: sets activeId, disables scrollspy via isScrollingFromClick flag, calls scrollIntoView smooth, re-enables after ~800ms. Mobile: horizontal scrollable tab bar (sticky top 80px). `role="navigation"`, `aria-label="Award categories navigation"`, active item `aria-current="true"` | src/components/awards/AwardsSidebar.tsx
- [ ] T012 [US1] Create page.tsx — Server Component assembling all sections. AppHeader with `activePath="/awards-information"`, AwardsHero, section title block (caption + gold divider + title), two-column layout (AwardsSidebar left + AwardDetailCards right with gold/15% dividers), KudosSection, WidgetButton, AppFooter. Import award data from awards.ts and translations from awards-translations.ts. Responsive padding (144px/48px/16px) | src/app/awards-information/page.tsx

### Tests (US1 + US2)

- [ ] T013 [P] [US1] Write component tests for AwardDetailCard — renders award image, title as h3, description paragraph, PrizeInfo with correct prize count/unit/value, section element has correct id attribute, scroll-margin-top applied | src/components/awards/__tests__/AwardDetailCard.test.tsx
- [ ] T014 [P] [US2] Write component tests for AwardsSidebar — renders 6 navigation items with correct labels, active state applies to first item by default, click handler calls scrollIntoView, has role="navigation" and aria-label, active item has aria-current="true" | src/components/awards/__tests__/AwardsSidebar.test.tsx
- [ ] T015 [P] [US1] Write component tests for PrizeInfo — renders prize count row with TargetIcon and value, renders prize value row with DiamondIcon and value, renders prize details link row with LicenseIcon, each row has correct aria-label | src/components/awards/__tests__/PrizeInfo.test.tsx
- [ ] T016 [P] [US2] Write unit tests for useScrollspy hook — returns first id as default activeId, updates activeId when observer callback fires, respects enabled flag (does not update when disabled), cleans up observer on unmount, setActiveId allows external control | src/hooks/__tests__/use-scrollspy.test.ts

**Checkpoint**: User Story 1 + 2 complete — all award cards visible with sidebar navigation and scrollspy

---

## Phase 4: US3 — Deep Link Hash Anchor (Priority: P2)

**Goal**: Support deep-link navigation via URL hash anchors from Homepage "Chi tiết" links

**Independent Test**: Navigate to `/awards-information#top-project` and verify the page scrolls to the Top Project card with sidebar showing correct active state.

- [ ] T017 [US3] Add hash anchor scroll on mount — useEffect in AwardsSidebar reads `window.location.hash`, validates slug against known award ids, if valid: sets activeId and calls `scrollIntoView({ behavior: 'smooth', block: 'start' })` after `requestAnimationFrame` delay. Invalid/missing hash defaults to top with "Top Talent" active. After scroll completes, enable normal scrollspy | src/components/awards/AwardsSidebar.tsx
- [ ] T018 [US3] Verify Homepage AwardCard deep links match section IDs — confirm existing AwardCard "Chi tiết" links use `/awards-information#${slug}` format and slugs (top-talent, top-project, top-project-leader, best-manager, signature-2025-creator, mvp) match the `id` attributes on AwardDetailCard `<section>` elements | src/components/homepage/AwardCard.tsx

**Checkpoint**: User Story 3 complete — deep links from Homepage work correctly

---

## Phase 5: US4 — Responsive Layout + Polish (Priority: P3)

**Goal**: Page renders correctly on mobile, tablet, and desktop with accessibility and animations

**Independent Test**: Open page at 320px, 768px, and 1440px widths and verify layout adapts correctly for each viewport.

### Responsive (US4)

- [ ] T019 [P] [US4] Add responsive styles to AwardsSidebar — mobile (< 640px): hide sidebar, show horizontal scrollable tab bar (sticky top 80px, bg #00101A, tab items 14px, active tab bg gold/15%). Tablet (640-1024px): width 200px. Desktop (>= 1024px): width 240px sticky | src/components/awards/AwardsSidebar.tsx
- [ ] T020 [P] [US4] Add responsive styles to AwardDetailCard and AwardsHero — AwardDetailCard: mobile flex-col gap-24 with centered image (max-280px), tablet flex-row gap-32 (image 260x260), desktop flex-row gap-40 (image 336x336). AwardsHero: height auto/min-280px mobile, 340px tablet, 400px desktop. Logo: max-280px mobile, 350px tablet, 451px desktop | src/components/awards/AwardDetailCard.tsx, src/components/awards/AwardsHero.tsx

### Accessibility & Animation (US4)

- [ ] T021 [US4] Accessibility audit — verify ARIA roles (role="navigation", aria-label on sidebar, aria-current on active item), semantic section elements with id attributes, h3 heading hierarchy on card titles, aria-label on prize rows, aria-hidden on decorative images, visible focus indicators (outline/ring on :focus-visible) on all interactive elements, tab order (Header -> Sidebar -> Cards -> Kudos -> Footer), scrollspy does not interfere with keyboard focus | src/components/awards/AwardsSidebar.tsx, src/components/awards/AwardDetailCard.tsx, src/components/awards/PrizeInfo.tsx
- [ ] T022 [US4] Add animations and transitions — sidebar active state transition (200ms ease for color, background, border-left), sidebar item hover (200ms ease), smooth scroll via scrollIntoView, prize details link hover underline transition | src/components/awards/AwardsSidebar.tsx, src/components/awards/PrizeInfo.tsx

**Checkpoint**: User Story 4 complete — page is responsive, accessible, and polished

---

## Phase 6: Final Polish & Cross-Cutting Concerns

**Purpose**: Final validation, linting, build verification, and compliance review

- [ ] T023 [P] Run `yarn lint` and fix any ESLint warnings/errors across all awards feature files | src/components/awards/, src/hooks/, src/data/, src/libs/i18n/, src/app/awards-information/
- [ ] T024 [P] Run `yarn build` and verify awards-information page builds successfully with no TypeScript errors | src/app/awards-information/page.tsx
- [ ] T025 Run `yarn test:run` and verify all new tests pass (AwardDetailCard, AwardsSidebar, PrizeInfo, useScrollspy) | src/components/awards/__tests__/, src/hooks/__tests__/
- [ ] T026 Constitution compliance review — verify all new files: < 200 lines/file, `@/*` imports, no `any` types, kebab-case filenames, PascalCase components, no Node.js-only APIs (Cloudflare Workers compatible), proper error handling | src/components/awards/, src/hooks/, src/app/awards-information/
- [ ] T027 Full flow E2E test — `make dev` then: (1) navigate to `/awards-information` as authenticated user, verify header shows active state, hero renders without countdown/CTAs, all 6 cards display with correct prize data; (2) click sidebar items, verify smooth scroll and active state; (3) navigate to `/awards-information#mvp`, verify scroll to MVP card; (4) test at 320px/768px/1440px viewports | src/app/awards-information/page.tsx

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundation)**: Depends on Phase 1 (T001). Within Phase 2: T002 first (data), T003 second (translations reference data keys), T004+T005+T006 parallel (icons, independent files), T007 after T002 (hook references award ids)
- **Phase 3 (US1+US2)**: Depends on Phase 2 completion. Within Phase 3: T008 (hero, standalone) → T009 (PrizeInfo, needs icons) → T010 (AwardDetailCard, needs PrizeInfo) → T011 (sidebar, needs scrollspy hook) → T012 (page, needs all components) → T013+T014+T015+T016 parallel (tests)
- **Phase 4 (US3)**: Depends on Phase 3 completion (sidebar and page must exist)
- **Phase 5 (US4)**: Depends on Phase 4 completion (all features must work before polish)
- **Phase 6 (Polish)**: Depends on all user stories complete

### Parallel Opportunities

**Phase 2**: T004 + T005 + T006 all parallel (independent icon files)
**Phase 3**: T013 + T014 + T015 + T016 all parallel (independent test files)
**Phase 5**: T019 + T020 parallel (responsive styles on different components)
**Phase 6**: T023 + T024 parallel (lint + build are independent checks)

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 3 (User Story 1 + 2 — Core page with sidebar)
3. **STOP and VALIDATE**: Run `yarn test:run`, verify page displays all 6 awards correctly with working sidebar
4. Deploy if ready — users can browse all award details

### Incremental Delivery

1. Setup + Foundation → verify `yarn build` passes
2. Add US1 + US2 (Core Page + Sidebar) → Test → Deploy
3. Add US3 (Deep Link Hash Anchors) → Test → Deploy
4. Add US4 (Responsive + Polish) → Test → Deploy

---

## Notes

- Commit after each task or logical group
- Run `yarn lint` and `yarn test:run` before moving to next phase
- Mark tasks complete as you go: `[x]`
- No new image assets needed — all reused from Homepage implementation
- No new npm dependencies needed — IntersectionObserver is a native browser API
- The `/awards-information` route is **protected** (requires authentication via existing middleware)
- The `AwardCategory` type extension is backward-compatible — all new fields are optional
- The AwardsSidebar is the only `'use client'` component — all others can be Server Components
- Homepage AwardCard already links to `/awards-information#${slug}` — verify slugs match section ids
