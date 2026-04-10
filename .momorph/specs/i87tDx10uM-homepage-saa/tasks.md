# Tasks: Homepage SAA

**Frame**: `i87tDx10uM-homepage-saa`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, US4, US5, US6)
- **|**: File path affected by this task

---

## Phase 1: Setup (Assets)

**Purpose**: Copy media assets required by the homepage into the public directory

- [ ] T001 Copy 13 media assets from `.momorph/specs/i87tDx10uM-homepage-saa/assets/` to `public/assets/`: hero-bg.png, root-text.png, further-text.png, award-bg.png, award-top-talent.png, award-top-project.png, award-top-project-leader.png, award-best-manager.png, award-signature-creator.png, award-mvp.png, kudos-bg.png, kudos-logo.svg. Verify existing assets (logo-saa.png, root-further-logo.png) are already present | public/assets/

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Core infrastructure required by ALL user stories

**CRITICAL**: No user story work can begin until this phase is complete

- [ ] T002 Add Montserrat weight "600" to the existing font config's `weight` array (change `["400", "500", "700"]` to `["400", "500", "600", "700"]`) to enable semi-bold text used in nav links, section captions, and card link text | src/app/layout.tsx
- [ ] T003 Add homepage design tokens to globals.css: colors (--color-card-bg, --color-card-border, --color-notification-dot, --color-btn-outline-border, --color-accent-gold-hover, --color-accent-gold-active), spacing (--spacing-section-gap, --spacing-countdown-unit-gap, --spacing-digit-gap, --spacing-card-grid-gap, --spacing-card-inner-x, --spacing-card-inner-y, --spacing-kudos-x, --spacing-kudos-y), borders/radius (--radius-card, --radius-card-image, --radius-widget, --radius-btn), shadows (--shadow-card-glow, --shadow-btn-hover, --shadow-widget) | src/app/globals.css
- [ ] T004 Create homepage translations file with Vietnamese (default) and English translations for all homepage text: nav link labels, section headers, event info, CTA button labels, award titles and descriptions, Kudos section text, footer links, "Coming soon" subtitle. Export `getHomepageTranslation(locale, key)` function following the same pattern as login-translations.ts | src/libs/i18n/homepage-translations.ts
- [ ] T005 Create awards data config: static array with 6 award categories, each with `{ id, slug, titleKey, descriptionKey, thumbnail }`. Slugs map to anchor hashes on the Awards Information page (top-talent, top-project, top-project-leader, best-manager, signature-2025-creator, mvp). Title/description keys reference homepage-translations.ts for i18n support | src/data/awards.ts
- [ ] T006 [P] Create NotificationBellIcon component: inline SVG React component (40x40px viewBox), accepts `className` prop | src/components/icons/NotificationBellIcon.tsx
- [ ] T007 [P] Create ArrowUpIcon component: inline SVG arrow-up icon for CTA buttons, accepts `className` prop | src/components/icons/ArrowUpIcon.tsx
- [ ] T008 [P] Create PenIcon component: inline SVG pen icon for widget button, accepts `className` prop | src/components/icons/PenIcon.tsx
- [ ] T009 Add optional `size` prop (`"default" | "small"`, default: `"default"`) to DigitBox. When `"small"`: container `w-[33px] h-[53px] sm:w-[42px] sm:h-[67px] lg:w-[51px] lg:h-[82px]`, font `text-[32px] sm:text-[40px] lg:text-[49px]`. Default behavior unchanged | src/components/countdown/DigitBox.tsx
- [ ] T010 Add optional `size` prop to CountdownUnit, pass through to DigitBox. Adjust gap and label font size for `"small"` variant | src/components/countdown/CountdownUnit.tsx
- [ ] T011 Add optional `size` prop (pass through to CountdownUnit) and `showSeconds` prop (default: `true`) to CountdownTimer. When `showSeconds={false}`, the SECONDS unit is not rendered. Adjust gap between units for `"small"` variant | src/components/countdown/CountdownTimer.tsx

**Checkpoint**: Foundation ready — user story implementation can begin

---

## Phase 3: User Story 1 + User Story 2 — Core Page + Header Navigation (Priority: P1)

**Goal**: Authenticated users see the full homepage with hero banner, countdown, event info, CTAs, and can navigate via the extended header and footer

**Independent Test**: Navigate to the homepage as an authenticated user, verify Header with nav links, hero section with countdown and CTAs, and Footer with nav links all render correctly

### Shared Navigation Components (US1 + US2)

- [ ] T012 [P] [US1] Create NavLink component: props `href`, `label`, `isActive`. Active state: gold text (`--color-accent-gold`), font-weight 700, bottom underline. Normal state: white text, font-weight 600. Hover: gold text. Uses `next/link` for client-side navigation | src/components/shared/NavLink.tsx
- [ ] T013 [P] [US2] Create NotificationBell component: bell icon button, props `unreadCount` (optional number). When `unreadCount > 0`, shows red badge dot. `aria-label="Notifications"`. Click handler placeholder (panel deferred) | src/components/shared/NotificationBell.tsx
- [ ] T014 [P] [US2] Create UserAvatar component: user profile icon button (40x40px). `aria-label="User profile"`. Click handler placeholder (dropdown deferred) | src/components/shared/UserAvatar.tsx

### AppHeader & AppFooter (US1 + US2)

- [ ] T015 [US2] Create AppHeader component (`'use client'`): fixed position, semi-transparent bg with backdrop blur. Layout: logo (left, clickable to `/`) | nav links center (NavLink x3: "About SAA 2025" active, "Awards Information", "Sun* Kudos") | notification bell + LanguageSelector (reused) + user avatar (right). Uses i18n translations | src/components/shared/AppHeader.tsx
- [ ] T016 [US1] Create AppFooter component: top row (logo left, nav links center-right: "About SAA 2025", "Awards Information", "Sun* Kudos", "Tiêu chuẩn chung"), bottom row (copyright text "Bản quyền thuộc về Sun* © 2025"). Border-top divider. Uses `next/link` and i18n translations | src/components/shared/AppFooter.tsx

### Hero Section Components (US1)

- [ ] T017 [US1] Create EventInfo component: event details — time "18h30", location "Nhà hát nghệ thuật quân đội", broadcast note "Tường thuật trực tiếp...". Uses i18n translations. Static display | src/components/homepage/EventInfo.tsx
- [ ] T018 [US1] Create CTAButton component: props `variant` (`"filled" | "outline"`), `href`, `label`, `icon` (optional). Filled: gold bg, dark text. Outline: transparent bg, white text, white/50 border. Hover/active/focus states per design-style.md. Uses `next/link` | src/components/homepage/CTAButton.tsx
- [ ] T019 [US1] Create HeroSection component (`'use client'`): background image (hero-bg.png, `next/image` with `priority`), gradient overlay (18deg), "ROOT FURTHER" branding images, CountdownTimer with `size="small"` and `showSeconds={false}`, "Coming soon" subtitle (hidden when event started), EventInfo, two CTA buttons ("ABOUT AWARDS" filled, "ABOUT KUDOS" outline). Uses `useCountdown` hook | src/components/homepage/HeroSection.tsx

### Page Assembly (US1)

- [ ] T020 [US1] Modify page.tsx: replace placeholder with full homepage layout. When event has started, render AppHeader, HeroSection, RootFurtherSection (placeholder initially), AwardsSection (placeholder initially), KudosSection (placeholder initially), WidgetButton (placeholder initially), AppFooter. Keep existing redirect-to-countdown logic for pre-event state | src/app/page.tsx

### Tests (US1 + US2)

- [ ] T021 [P] [US1] Write integration test for HeroSection: renders countdown timer with small size, displays event info, renders CTA buttons with correct hrefs, shows "Coming soon" when event not started | src/components/homepage/__tests__/HeroSection.test.tsx
- [ ] T022 [P] [US2] Write unit tests for AppHeader: renders 3 nav links, "About SAA 2025" in active state, notification bell present, language selector reused, user avatar present. Navigation targets correct | src/components/shared/__tests__/AppHeader.test.tsx
- [ ] T023 [P] [US2] Write unit tests for NavLink: renders with correct href, active state shows gold text + underline, normal state shows white text, hover state applies gold text | src/components/shared/__tests__/NavLink.test.tsx

**Checkpoint**: User Stories 1 & 2 complete — homepage renders with hero, header navigation, and footer

---

## Phase 4: User Story 3 — Awards Section (Priority: P2)

**Goal**: Users see the 6 award category cards in a responsive grid and can click "Chi tiết" to navigate to award details

**Independent Test**: Scroll to the awards section, verify 6 cards render with correct titles, thumbnails, descriptions, and "Chi tiết" links with correct anchor hashes

### Implementation (US3)

- [ ] T024 [US3] Create SectionHeader component: props `caption`, `title`, `description`. Layout: caption text (uppercase, gold, letter-spacing 2px), title text (40px bold), gold divider line, description text. Reusable by Awards and Kudos sections | src/components/homepage/SectionHeader.tsx
- [ ] T025 [US3] Create AwardCard component: props `title`, `description`, `thumbnail`, `slug`. Layout: thumbnail image area (award-bg.png background + award icon overlay, lazy-loaded via `next/image`), content area with title, description (2-line clamp with `line-clamp-2`, `title` attribute for full text), "Chi tiết" link button navigating to `/awards-information#${slug}`. Card border: 1px solid rgba(255,234,158,0.3), radius 12px, dark bg (#0A1218). `role="article"`, `aria-label` with award title | src/components/homepage/AwardCard.tsx
- [ ] T026 [US3] Create AwardsSection component: composes SectionHeader (caption: "Sun* annual awards 2025", title: "Hệ thống giải thưởng", description) and responsive grid of 6 AwardCard components. Grid: `lg:grid-cols-3`, `grid-cols-2`. Card data from `src/data/awards.ts` config | src/components/homepage/AwardsSection.tsx

### Tests (US3)

- [ ] T027 [P] [US3] Write component tests for AwardCard: renders thumbnail, title, truncated description, "Chi tiết" link with correct href including anchor hash, has `role="article"` and `aria-label` | src/components/homepage/__tests__/AwardCard.test.tsx
- [ ] T028 [P] [US3] Write component tests for AwardsSection: renders SectionHeader with correct caption/title, renders 6 award cards, grid layout applies correct classes | src/components/homepage/__tests__/AwardsSection.test.tsx

**Checkpoint**: User Story 3 complete — awards grid renders with navigation to detail pages

---

## Phase 5: User Story 4 + User Story 6 — Countdown + Widget + Content Sections (Priority: P2/P3)

**Goal**: Root Further content section, Sun* Kudos promotion block, and floating widget button are rendered

**Independent Test**: Scroll through full page verifying Root Further description, Kudos block with "Chi tiết" button, and widget button fixed at bottom-right

### Implementation (US4 + US6)

- [ ] T029 [US4] Create RootFurtherSection component: content section below hero. Large "ROOT" and "FURTHER" text images (root-text.png, further-text.png via `next/image`), multi-paragraph description text. Uses i18n translations. Horizontal padding 144px on desktop | src/components/homepage/RootFurtherSection.tsx
- [ ] T030 [US4] Create KudosSection component: background image (kudos-bg.png). Left side: label ("Phong trào ghi nhận"), title ("Sun* Kudos"), description paragraph, "Chi tiết" CTA button navigating to `/kudos`. Right side: Kudos logo (kudos-logo.svg). Uses i18n translations | src/components/homepage/KudosSection.tsx
- [ ] T031 [US6] Create WidgetButton component (`'use client'`): fixed position bottom-right, 105x64px, gold bg (`--color-accent-gold`), pill shape (border-radius: 32px), pen icon + SAA icon. `aria-label="Quick action"`, `role="button"`. Shadow: `--shadow-widget`. Placeholder href `/nominate`. Subtle entrance animation (fade-in + slide-up on mount) | src/components/homepage/WidgetButton.tsx

### Page Update & Tests (US4 + US6)

- [ ] T032 [P] [US4] Write component tests for RootFurtherSection: renders "ROOT" and "FURTHER" images, renders description text, applies correct padding | src/components/homepage/__tests__/RootFurtherSection.test.tsx
- [ ] T033 [P] [US6] Write component tests for WidgetButton: renders with fixed position, has `aria-label="Quick action"`, pen icon is present, has correct gold background styling | src/components/homepage/__tests__/WidgetButton.test.tsx

**Checkpoint**: User Stories 4 & 6 complete — all content sections and widget button rendered

---

## Phase 6: User Story 5 — Responsive + Polish (Priority: P3)

**Goal**: Homepage renders correctly on mobile, tablet, and desktop with full accessibility and polished interactions

**Independent Test**: Open homepage at 320px, 768px, 1024px, 1440px and verify all sections adapt correctly

### Responsive (US5)

- [ ] T034 [P] [US5] Add responsive styles to AppHeader: mobile (collapse nav links or simplified layout, px: 16px), tablet (px: 48px). Use Tailwind responsive prefixes | src/components/shared/AppHeader.tsx
- [ ] T035 [P] [US5] Add responsive styles to AppFooter: mobile (stack nav links vertically, px: 16px, py: 24px), tablet (px: 48px, py: 32px) | src/components/shared/AppFooter.tsx
- [ ] T036 [P] [US5] Add responsive styles to HeroSection: scale background, branding images, countdown size, event info, CTA buttons for mobile/tablet. Add responsive `sizes` attribute to hero background image | src/components/homepage/HeroSection.tsx
- [ ] T037 [US5] Add responsive styles to AwardsSection grid (3 cols desktop, 2 cols mobile/tablet with appropriate card sizing) and KudosSection (stack vertically on mobile, reduce padding). Adjust WidgetButton size slightly on mobile | src/components/homepage/AwardsSection.tsx, src/components/homepage/KudosSection.tsx, src/components/homepage/WidgetButton.tsx

### Accessibility (US5)

- [ ] T038 [US5] Accessibility audit: verify `<nav role="navigation">` and `aria-current="page"` on active header link, `aria-live="polite"` on countdown, `role="article"` and `aria-label` on award cards, truncated text has `title` attribute, background images have `aria-hidden="true"`, `<footer role="contentinfo">`, all interactive elements have visible focus indicators, tab order follows Header nav -> Hero CTAs -> Award cards -> Kudos button -> Widget button -> Footer links | src/components/shared/AppHeader.tsx, src/components/homepage/HeroSection.tsx, src/components/homepage/AwardsSection.tsx, src/components/homepage/KudosSection.tsx, src/components/shared/AppFooter.tsx

### Animations & Performance (US5)

- [ ] T039 [US5] Add animations and transitions: button hover states (150ms ease-in-out), countdown digit transitions (300ms ease-out, reuse pattern from Countdown Prelaunch), widget button entrance (fade-in + translateY on mount), smooth scroll for internal anchor links, hero background fade-in on page load (opacity 0→1, 300ms) | src/components/homepage/HeroSection.tsx, src/components/homepage/CTAButton.tsx, src/components/homepage/WidgetButton.tsx
- [ ] T040 [US5] Performance optimization: verify `next/image` uses `priority` on hero background (LCP element), award card thumbnails use `loading="lazy"`, Kudos background is lazy-loaded, explicit `width`/`height` on all images to prevent CLS, `next/font` uses `display: swap`. Target LCP < 2.5s, CLS < 0.1. Test with `yarn build` and `yarn preview` | src/app/page.tsx, src/components/homepage/HeroSection.tsx, src/components/homepage/AwardCard.tsx

**Checkpoint**: User Story 5 complete — homepage is fully responsive, accessible, and performant

---

## Phase 7: Final Polish & Cross-Cutting Concerns

**Purpose**: Final validation across all homepage files

- [ ] T041 [P] Run `yarn lint` and fix any ESLint warnings/errors across all new and modified homepage files
- [ ] T042 [P] Run `yarn build` and verify successful build with no TypeScript errors
- [ ] T043 [P] Run `yarn test:run` and verify all tests pass (homepage + existing login + countdown tests)
- [ ] T044 Review all new files for constitution compliance: < 200 lines/file, `@/*` imports, no `any` types, kebab-case files, PascalCase components, feature-based folder structure
- [ ] T045 Test full flow end-to-end: `make dev` → login → verify redirect logic (countdown vs homepage) → verify all homepage sections render → navigate via header links → click award card "Chi tiết" → click Kudos "Chi tiết" → click widget button → verify footer links → test at 320px, 768px, 1024px, 1440px viewports

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundation)**: Depends on Phase 1 (assets must be copied before components reference them)
- **Phase 3 (US1+US2)**: Depends on Phase 2 completion. Within Phase 3: NavLink + NotificationBell + UserAvatar parallel (T012-T014) → AppHeader (T015) depends on NavLink + NotificationBell + UserAvatar + LanguageSelector → AppFooter (T016) parallel with AppHeader → EventInfo + CTAButton (T017-T018) parallel → HeroSection (T019) depends on EventInfo + CTAButton + CountdownTimer → page.tsx (T020) depends on all components → Tests (T021-T023) after implementations
- **Phase 4 (US3)**: Depends on Phase 3 completion (page.tsx needs to compose AwardsSection). Within Phase 4: SectionHeader (T024) → AwardCard (T025) parallel with SectionHeader → AwardsSection (T026) depends on both → Tests (T027-T028) after implementations
- **Phase 5 (US4+US6)**: Can run in parallel with Phase 4 for RootFurtherSection and WidgetButton. KudosSection depends on SectionHeader from Phase 4. Within Phase 5: T029 + T031 parallel → T030 depends on SectionHeader → Tests (T032-T033) after implementations
- **Phase 6 (US5)**: Depends on Phase 4 + Phase 5 completion (all components must exist before responsive/polish work)
- **Phase 7 (Polish)**: Depends on all user stories complete

### Within Each Phase

- Icon components before components that use them
- Shared components before page components that compose them
- Data config (awards.ts) before components that consume it
- Tests written alongside or after their corresponding implementation
- Story complete before moving to next priority

### Parallel Opportunities

**Phase 1**: Single task (T001)
**Phase 2**: T006 + T007 + T008 all parallel (icon components). T009 → T010 → T011 sequential (countdown size prop chain).
**Phase 3**: T012 + T013 + T014 parallel (shared nav components). T017 + T018 parallel (hero sub-components). T021 + T022 + T023 parallel (tests).
**Phase 4**: T027 + T028 parallel (tests).
**Phase 5**: T029 + T031 parallel (RootFurther + Widget). T032 + T033 parallel (tests).
**Phase 6**: T034 + T035 + T036 parallel (responsive styles for header, footer, hero). T041 + T042 + T043 parallel (lint, build, test).
**Phase 7**: T041 + T042 + T043 parallel (validation commands).

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 3 (US1+US2 — Core Page + Header Navigation)
3. **STOP and VALIDATE**: Run `yarn test:run`, manually verify homepage renders with hero, countdown, header nav, and footer
4. Deploy if ready — users see the homepage with core layout

### Incremental Delivery

1. Setup + Foundation → verify `yarn build` passes
2. Add US1+US2 (Core Page + Header Nav) → Test → Deploy
3. Add US3 (Awards Section) → Test → Deploy
4. Add US4+US6 (Content Sections + Widget) → Test → Deploy
5. Add US5 (Responsive/Polish) → Test → Deploy
6. Final Polish → Full E2E validation → Deploy

---

## Notes

- Commit after each task or logical group of tasks
- Run `yarn lint` and `yarn test:run` before moving to next phase
- Update spec.md if requirements change during implementation
- Mark tasks complete as you go: `[x]`
- The existing `Header.tsx` and `Footer.tsx` are **not modified** — new `AppHeader.tsx` and `AppFooter.tsx` are created for the homepage to avoid regressions on Login and Countdown Prelaunch pages
- The `useCountdown` hook is reused **as-is** — no modifications needed
- The homepage countdown shows **Days, Hours, Minutes** only (no Seconds) via `showSeconds={false}` prop on CountdownTimer
- Award categories are **static data** in `src/data/awards.ts` with i18n translation keys for language support
- SVG icons (NotificationBellIcon, ArrowUpIcon, PenIcon) are **inline SVG React components**, NOT files in `public/assets/`
- The notification bell badge and user profile dropdown are **triggers only** — panel/menu contents are out of scope
- Widget button uses placeholder URL `/nominate` — to be confirmed with design team
- The "Tiêu chuẩn chung" footer link uses placeholder URL `/standards` — to be confirmed
- Copyright text uses `©` (Unicode U+00A9), matching the existing Footer component
