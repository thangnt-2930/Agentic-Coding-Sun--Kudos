# Tasks: Sun* Kudos - Live Board

**Frame**: `MaZUn5xHXZ-live-board`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, etc.)
- **|**: File path affected by this task

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Download assets, install dependencies, create types, design tokens, icons, i18n translations, and font setup.

- [x] T001 Download media assets from Figma using `get_media_files` for screenId `MaZUn5xHXZ`: save `kv-background.png`, `kudos-logo.svg` to `public/assets/live-board/`, hero badge PNGs (New Hero, Legend Hero, Rising Hero, Super Hero) to `public/assets/live-board/badges/` | public/assets/live-board/
- [x] T002 Install `zod` dependency via `yarn add zod` | package.json
- [x] T003 Add Live Board CSS custom properties to `:root` — `--color-card-bg-cream`, `--color-bg-spotlight`, `--color-heart-active`, `--color-border-gold`, `--color-text-muted`, `--radius-card-kudos`, `--radius-pill`, `--text-shadow-hero` (values from design-style.md Design Tokens section) | src/app/globals.css
- [x] T004 Add SVN-Gotham font: place `SVN-Gotham.woff2` in `public/fonts/`, add `@font-face` rule to globals.css, register font variable in layout.tsx following existing Montserrat pattern | public/fonts/SVN-Gotham.woff2, src/app/globals.css, src/app/layout.tsx
- [x] T005 Create TypeScript interfaces: `KudosPost`, `UserSummary`, `SpotlightData`, `SpotlightEntry`, `UserStats`, `SecretBox`, `Hashtag`, `Department`, `GiftRecipient`, `RankUpgrade`, `PaginatedResponse<T>` — matching spec.md Key Entities (include `isLikedByCurrentUser` on KudosPost, populated `sender`/`receiver` as `UserSummary`) | src/types/live-board.ts
- [x] T006 [P] Create icon components: `HeartIcon` (accepts `filled` prop for active/inactive), `LinkIcon`, `SendIcon`, `GiftIcon` | src/components/icons/HeartIcon.tsx, src/components/icons/LinkIcon.tsx, src/components/icons/SendIcon.tsx, src/components/icons/GiftIcon.tsx
- [x] T007 [P] Create icon components: `SearchIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `PanZoomIcon` | src/components/icons/SearchIcon.tsx, src/components/icons/ChevronLeftIcon.tsx, src/components/icons/ChevronRightIcon.tsx, src/components/icons/PanZoomIcon.tsx
- [x] T008 Create i18n translations file with all UI text strings (vi + en) following `homepage-translations.ts` pattern — include: section titles, stat labels, button labels, placeholder texts, toast messages, error messages (see spec.md Notes for full list) | src/libs/i18n/live-board-translations.ts

---

## Phase 2: Foundation (Database & API Layer)

**Purpose**: Create database tables with RLS policies, Zod schemas, service modules, and Route Handlers. ALL user story work depends on this phase.

**CRITICAL**: No user story work can begin until this phase is complete.

### Database

- [x] T009 Create Supabase migration with tables: `profiles` (extends auth.users with star_count, hero_title, department, avatar_url), `kudos` (id, sender_id→profiles, receiver_id→profiles, message, images jsonb, created_at), `hearts` (id, kudos_id, user_id, created_at, UNIQUE(kudos_id, user_id)), `hashtags` (id, name), `kudos_hashtags` (kudos_id, hashtag_id), `departments` (id, name), `secret_boxes` (id, user_id, gift_description, opened, opened_at). Add RLS policies per plan.md Phase 1 step 1 | supabase/migrations/YYYYMMDDHHMMSS_create_kudos_tables.sql
- [x] T010 Seed local database with test data: 5+ users in profiles, 20+ kudos, 10+ hashtags, 50+ hearts, 5+ departments, 10+ secret boxes | supabase/seed.sql

### Validation & Services

- [x] T011 Create Zod validation schemas: `createKudosSchema` (receiverId, message, hashtags[], images[]), `listKudosSchema` (cursor?, hashtag?, department?), `heartActionSchema` (kudosId), `openSecretBoxSchema`, `profileQuerySchema` | src/services/kudos/schemas.ts
- [x] T012 [P] Create `kudos-service.ts` with `listKudos(cursor, filters)` returning `PaginatedResponse<KudosPost>` with populated sender/receiver via Supabase joins, `createKudos(data)`, `getHighlightKudos(filters)` returning top 5 by heart count. All queries use explicit `.select()` columns | src/services/kudos/kudos-service.ts
- [x] T013 [P] Create `heart-service.ts` with `toggleHeart(kudosId, userId)` using upsert/delete pattern on unique constraint, `isLiked(kudosId, userId)` | src/services/kudos/heart-service.ts
- [x] T014 [P] Create `stats-service.ts` with `getUserStats(userId)` returning `UserStats`, `openSecretBox(userId)` finding oldest unopened box and marking opened, `getGiftRecipients()` returning latest 10, `getRankUpgrades()` returning latest 10 | src/services/kudos/stats-service.ts
- [x] T015 [P] Create `spotlight-service.ts` with `getSpotlightData()` returning `SpotlightData` ({ totalKudos, recipients[] }) via aggregation query grouping by receiver with count | src/services/kudos/spotlight-service.ts

### Route Handlers

- [x] T016 [P] Create Route Handler for `GET /api/kudos` (cursor-based pagination, hashtag/department filters) and `POST /api/kudos` (create with Zod validation). Delegate to `kudos-service`. Return `{ data, nextCursor }` for GET | src/app/api/kudos/route.ts
- [x] T017 [P] Create Route Handler for `GET /api/kudos/highlights` (top 5 by hearts, supports hashtag/department filter params). Delegate to `kudos-service` | src/app/api/kudos/highlights/route.ts
- [x] T018 [P] Create Route Handler for `GET /api/kudos/spotlight` returning `SpotlightData`. Delegate to `spotlight-service` | src/app/api/kudos/spotlight/route.ts
- [x] T019 [P] Create Route Handler for `POST /api/kudos/[id]/heart` (like) and `DELETE /api/kudos/[id]/heart` (unlike). Delegate to `heart-service`. Verify auth via Supabase session | src/app/api/kudos/[id]/heart/route.ts
- [x] T020 [P] Create Route Handler for `GET /api/users/me/stats`. Delegate to `stats-service` | src/app/api/users/me/stats/route.ts
- [x] T021 [P] Create Route Handler for `POST /api/users/me/secret-box`. Delegate to `stats-service.openSecretBox()` | src/app/api/users/me/secret-box/route.ts
- [x] T022 [P] Create Route Handlers for `GET /api/users/gift-recipients` and `GET /api/users/rank-upgrades`. Delegate to `stats-service` | src/app/api/users/gift-recipients/route.ts, src/app/api/users/rank-upgrades/route.ts
- [x] T023 [P] Create Route Handler for `GET /api/users/[id]/profile` returning `UserSummary` (avatar, name, dept, star count, hero title). Delegate to a profile query | src/app/api/users/[id]/profile/route.ts
- [x] T024 [P] Create Route Handlers for `GET /api/hashtags` and `GET /api/departments` returning full lists | src/app/api/hashtags/route.ts, src/app/api/departments/route.ts

### Tests

- [x] T025 [P] Write unit tests for `kudos-service`: listKudos pagination, createKudos validation, getHighlightKudos returns top 5 | src/services/kudos/__tests__/kudos-service.test.ts
- [x] T026 [P] Write unit tests for `heart-service`: toggleHeart add/remove, unique constraint handling, isLiked query | src/services/kudos/__tests__/heart-service.test.ts
- [x] T027 [P] Write unit tests for `stats-service`: getUserStats returns all 5 metrics, openSecretBox finds oldest unopened, getGiftRecipients/getRankUpgrades return 10 items | src/services/kudos/__tests__/stats-service.test.ts
- [x] T028 [P] Write unit tests for `spotlight-service`: getSpotlightData aggregates correctly, returns totalKudos | src/services/kudos/__tests__/spotlight-service.test.ts

**Checkpoint**: Foundation ready — all API endpoints functional, database seeded. User story implementation can begin.

---

## Phase 3: User Story 1 - View Live Board (Priority: P1) MVP

**Goal**: Render the complete Kudos Live Board page with all sections displaying real data from SSR. This phase also delivers US2 (input bar trigger), US6 (sidebar stats + "Mở quà"), and US8 (header active state) since they are part of the core page render.

**Independent Test**: Navigate to `/kudos` as an authenticated user. Verify: hero banner with KV background + title + KUDOS branding + input bar; All Kudos section with cream cards showing sender/receiver/timestamp/message/images/hashtags/hearts; sidebar with 5 stats + "Mở quà" button + gift recipients list + rank upgrades list; header with "Sun* Kudos" in active state; footer.

### Page Structure (US1)

- [x] T029 [US1] Create Server Component page wrapper — fetch initial data via `Promise.all()` calling service modules directly (kudosService.listKudos, getHighlightKudos, spotlightService.getSpotlightData, statsService.getUserStats, getGiftRecipients, getRankUpgrades), pass as props to LiveBoardPage | src/app/kudos/page.tsx
- [x] T030 [US1] Create `LiveBoardPage` client component — "use client", receives all SSR data as props, orchestrates rendering of KudosHero, HighlightKudos (placeholder for Phase 4), SpotlightBoard (placeholder for Phase 6), AllKudos, Footer. Initialize i18n translations via `getLocale()` | src/components/live-board/LiveBoardPage.tsx

### Hero Section (US1 + US2)

- [x] T031 [P] [US1] Create `KudosHero` — KV background image (kv-background.png) with gradient overlay, "Hệ thống ghi nhận và cảm ơn" title (36px Montserrat), decorative "KUDOS" text (139px SVN-Gotham, color #DBD1C1), kudos-logo.svg, renders KudosInputBar. Ref: design-style.md A_KV Kudos section | src/components/live-board/KudosHero.tsx
- [x] T032 [P] [US1] Create `KudosInputBar` — pill-shaped bar (border-radius: 100px, bg: gold/10%, border: 0.5px solid gold), PenIcon left + placeholder text "Hôm nay, bạn muốn gửi lời cảm ơn..." + SearchIcon right. onClick: placeholder handler (dialog out of scope). Hover state: bg gold/40%. Focus state with outline. Ref: design-style.md A.1 section | src/components/live-board/KudosInputBar.tsx

### Shared Components (US1)

- [x] T033 [P] [US1] Create `DisplaySectionHeader` — subtitle (24px Montserrat w700, color gold) + title (57px Montserrat w700, white, text-shadow hero). Props: `subtitle: string`, `title: string`. Used by Highlight, Spotlight, and All Kudos sections | src/components/live-board/DisplaySectionHeader.tsx
- [x] T034 [P] [US1] Create `UserInfoBlock` — avatar (next/image, circular, hero badge overlay), name (22px w700), star count + department (14px, muted), send arrow icon between sender/receiver. Props: `user: UserSummary`, `variant: "dark" | "light"` (dark=white text for highlight cards, light=dark text for cream cards), `avatarSize: number`. Ref: design-style.md B.3 and C.3.1 sections | src/components/live-board/UserInfoBlock.tsx
- [x] T035 [P] [US1] Create `HashtagBadge` — red pill (#D4271D bg, white text, border-radius: 100px, padding: 4px 12px). Props: `tag: string`, `onClick?: (tag: string) => void`. Ref: design-style.md B.4.3 | src/components/live-board/HashtagBadge.tsx
- [x] T036 [P] [US1] Create `SunnerListItem` — avatar (48px circular) + name (22px w700, white) + description (16px, #999). Props: `user: UserSummary | GiftRecipient`, `description?: string`, `onClick?: () => void` | src/components/live-board/SunnerListItem.tsx

### All Kudos Section (US1)

- [x] T037 [US1] Create `AllKudos` — two-column layout (desktop: feed left + sidebar right, mobile: single column with sidebar below feed). Renders DisplaySectionHeader ("Sun* Annual Awards 2025", "ALL KUDOS"), KudoCard list, and KudosSidebar. Props: `initialKudos: KudosPost[]`, `userStats: UserStats`, `giftRecipients`, `rankUpgrades` | src/components/live-board/AllKudos.tsx
- [x] T038 [US1] Create `KudoCard` — cream bg (#FFF8E1), border-radius: 24px, padding: 24px. Renders: UserInfoBlock for sender + SendIcon + UserInfoBlock for receiver, timestamp (16px, #999, format "HH:mm - MM/DD/YYYY"), message content (20px, #00101A, 5-line clamp), attached images grid (max 5, 80x80px squares, border-radius: 8px), HashtagBadge row (max 5, 1 line), static action bar placeholder (heart count + "Copy Link" text — interactive buttons wired in Phase 5). Ref: design-style.md C.3 section | src/components/live-board/KudoCard.tsx

### Sidebar (US1 + US6)

- [x] T039 [US1] Create `KudosSidebar` — flex column, gap 32px. Renders StatsPanel, GiftRecipientsList, RankUpgradesList. Props: `userStats`, `giftRecipients`, `rankUpgrades` | src/components/live-board/KudosSidebar.tsx
- [x] T040 [P] [US1] Create `StatsPanel` — 5 stat rows (label 22px white + value 32px gold, space-between), divider (1px #2E3940) between hearts and secret box stats. Props: `stats: UserStats`. Stat order: kudos received, kudos sent, hearts received, divider, secret box opened, secret box unopened. Ref: design-style.md D.1 | src/components/live-board/StatsPanel.tsx
- [x] T041 [P] [US1] Create `OpenGiftButton` — gold bg (#FFEA9E), border-radius: 8px, GiftIcon + "Mở quà" text (16px, #00101A). Hover: #FFF8E1 + shadow. Disabled state when unopened=0 (opacity: 0.5). onClick: placeholder (dialog out of scope). Ref: design-style.md D.1.8 | src/components/live-board/OpenGiftButton.tsx
- [x] T042 [P] [US1] Create `GiftRecipientsList` — title "10 SUNNER NHẬN QUÀ MỚI NHẤT" (22px w700, white) + list of SunnerListItem. Props: `recipients: GiftRecipient[]` | src/components/live-board/GiftRecipientsList.tsx
- [x] T043 [P] [US1] Create `RankUpgradesList` — title "10 SUNNER CÓ SỰ THĂNG HẠNG MỚI NHẤT" (22px w700, white) + list of SunnerListItem with rank badge. Props: `upgrades: RankUpgrade[]` | src/components/live-board/RankUpgradesList.tsx

### Integration (US1 + US8)

- [x] T044 [US1] Integrate `AppHeader` with `activePath="/kudos"` and `AppFooter` in LiveBoardPage — verify "Sun* Kudos" nav link shows in selected state (gold, underline) | src/components/live-board/LiveBoardPage.tsx

### Tests (US1)

- [x] T045 [P] [US1] Write component test for KudosInputBar: renders pen icon + placeholder + search icon, onClick fires handler, hover state applies | src/components/live-board/__tests__/KudosInputBar.test.tsx
- [x] T046 [P] [US1] Write component test for KudoCard: renders sender/receiver info, timestamp, message with 5-line clamp, images, hashtags, action bar | src/components/live-board/__tests__/KudoCard.test.tsx
- [x] T047 [P] [US1] Write component test for StatsPanel: renders all 5 stats with correct labels and values, divider between hearts and secret box sections | src/components/live-board/__tests__/StatsPanel.test.tsx

**Checkpoint**: US1 complete — full page renders with real SSR data. US2 (input trigger), US6 (sidebar stats), US8 (header nav) also delivered. Independently testable by navigating to `/kudos`.

---

## Phase 4: User Story 3 - Browse Highlight Kudos (Priority: P1)

**Goal**: Implement the Highlight Kudos carousel with 5 cards, left/right navigation, pagination, filter dropdowns (hashtag + department), and touch swipe support.

**Independent Test**: Scroll to Highlight Kudos section. Verify 5 cards display. Click forward arrow — card advances, pagination updates. Back arrow disabled on card 1, forward disabled on card 5. Select a hashtag filter — carousel refreshes with filtered results.

### Hooks (US3)

- [x] T048 [P] [US3] Create `use-carousel` hook — manages currentIndex (0 to max-1), next()/prev() functions, boundary checks (isFirst, isLast), touch swipe support via touchstart/touchmove/touchend with 50px threshold, `touch-action: pan-y`. Returns `{ currentIndex, next, prev, isFirst, isLast, touchHandlers }` | src/hooks/use-carousel.ts
- [x] T049 [P] [US3] Create `use-highlight-kudos` hook — fetches from `GET /api/kudos/highlights?hashtag=&department=`, manages filter state `{ hashtag, department }`, provides `setHashtagFilter(id)`, `setDepartmentFilter(id)`, `refetch()`. Caches hashtag/department dropdown data. Returns `{ kudos, filters, setHashtagFilter, setDepartmentFilter, isLoading }` | src/hooks/use-highlight-kudos.ts

### Components (US3)

- [x] T050 [P] [US3] Create `HighlightKudoCard` — transparent bg (inherits dark page #00101A), white text. Renders: UserInfoBlock (variant "dark", 64px avatars, 1.869px white border), timestamp, message (20px w700, 3-line clamp), HashtagBadge row, action bar (heart count + copy link, static — interactive in Phase 5). Ref: design-style.md B.3 + B.4 sections | src/components/live-board/HighlightKudoCard.tsx
- [x] T051 [P] [US3] Create `CarouselPagination` — flex row: back arrow (ChevronLeftIcon, 32px, disabled state: opacity 0.3), page counter "{current}/{total}" (16px white), forward arrow (ChevronRightIcon). Props: `currentIndex`, `total`, `onPrev`, `onNext`, `isFirst`, `isLast`. Ref: design-style.md B.5 | src/components/live-board/CarouselPagination.tsx
- [x] T052 [P] [US3] Create `DropdownFilter` — button with label text (16px w700 white) + ChevronDownIcon (24px). Hover: bg rgba(255,255,255,0.08). Click: opens dropdown list (positioned absolute below). Props: `label`, `options: {id, name}[]`, `value`, `onChange`. Ref: design-style.md B.1.1/B.1.2 | src/components/live-board/DropdownFilter.tsx
- [x] T053 [US3] Create `KudosCarousel` — container with relative positioning, renders current HighlightKudoCard based on carousel index, inline arrows (B.2.1/B.2.2: absolute positioned left/right edges, 32px, border-radius 4px). Slide transition: translateX 300ms ease-out. Touch swipe via `use-carousel` touchHandlers. Ref: design-style.md B.2.1/B.2.2 | src/components/live-board/KudosCarousel.tsx
- [x] T054 [US3] Create `HighlightKudos` — section container rendering DisplaySectionHeader ("Sun* Annual Awards 2025", "HIGHLIGHT KUDOS"), two DropdownFilter buttons (Hashtag + Phòng ban), KudosCarousel, CarouselPagination. Wires use-highlight-kudos + use-carousel hooks. Replace placeholder in LiveBoardPage | src/components/live-board/HighlightKudos.tsx

### Tests (US3)

- [x] T055 [P] [US3] Write tests for use-carousel: next/prev updates index, boundary disabled states, touch swipe triggers advance | src/hooks/__tests__/use-carousel.test.ts
- [x] T056 [P] [US3] Write component test for KudosCarousel: renders card, arrow clicks change displayed card, pagination shows correct "{n}/{total}" | src/components/live-board/__tests__/KudosCarousel.test.tsx

**Checkpoint**: US3 complete — Highlight carousel navigable with filters. Independently testable.

---

## Phase 5: User Story 4 + 7 - Interact with Kudos + Infinite Scroll (Priority: P2)

**Goal**: Add interactive behaviors to kudos cards (heart toggle, copy link, hashtag filtering, avatar hover/click) and infinite scroll pagination for the All Kudos feed.

**Independent Test**: Click heart on a card — count increments, icon turns red; click again — reverts. Click "Copy Link" — toast appears, URL copied. Click a hashtag — feed filters. Scroll to bottom — more kudos load.

### Hooks (US4 + US7)

- [x] T057 [P] [US4] Create `use-heart-toggle` hook — manages optimistic state Map<kudosId, boolean>, toggleHeart(kudosId) debounced at 300ms, calls `POST/DELETE /api/kudos/:id/heart`, reverts on API failure. Returns `{ isLiked(id), heartCount(id), toggleHeart(id) }` | src/hooks/use-heart-toggle.ts
- [x] T058 [P] [US4] Create `use-clipboard` hook — `copyToClipboard(text)` using navigator.clipboard.writeText with fallback (textarea + execCommand). Returns `{ copy, showToast, toastMessage }`. Auto-dismiss toast after 2s | src/hooks/use-clipboard.ts
- [x] T059 [P] [US7] Create `use-kudos-feed` hook — manages kudos list with cursor-based infinite scroll. `loadMore()` calls `GET /api/kudos?cursor={lastId}`, appends results. `filterByHashtag(tag)` resets feed with filter. `prependKudos(newKudos)` for new submissions. Returns `{ kudos, loadMore, hasMore, isLoading, filterByHashtag, activeFilter }` | src/hooks/use-kudos-feed.ts
- [x] T060 [P] [US4] Create `use-user-stats` hook — wraps UserStats data with `refresh()` that re-fetches `GET /api/users/me/stats`. Called after heart toggle, kudos send, secret box open. Returns `{ stats, refresh, isLoading }` | src/hooks/use-user-stats.ts

### Components (US4)

- [x] T061 [P] [US4] Create `HeartButton` — heart icon + count text (16px w700). States: inactive (#999 icon + text, transparent bg), active (#F17676), hover (heart at 50% opacity, subtle bg), focus (outline). Props: `kudosId`, `initialCount`, `initialLiked`, `onToggle`. Ref: design-style.md C.4.1 | src/components/live-board/HeartButton.tsx
- [x] T062 [P] [US4] Create `CopyLinkButton` — LinkIcon + "Copy Link" text (16px). States: default (#999), hover (bg rgba(255,255,255,0.08), text gold), focus (outline). onClick: calls use-clipboard with `/kudos/{id}`. Ref: design-style.md C.4.2 | src/components/live-board/CopyLinkButton.tsx
- [x] T063 [P] [US4] Create `Toast` — fixed bottom-center, bg #00101A, border: 1px solid #998C5F, border-radius: 8px, white text 14px. Enter: opacity+translateY 200ms ease-out. Exit: opacity 150ms ease-in. Auto-dismiss 2s. Props: `message`, `onDismiss`. Ref: design-style.md Toast section | src/components/live-board/Toast.tsx

### Integration (US4 + US7)

- [x] T064 [US4] Wire `HeartButton` and `CopyLinkButton` into `KudoCard` replacing static action bar placeholder — connect to use-heart-toggle and use-clipboard hooks | src/components/live-board/KudoCard.tsx
- [x] T065 [US4] Wire `HeartButton` and `CopyLinkButton` into `HighlightKudoCard` replacing static action bar | src/components/live-board/HighlightKudoCard.tsx
- [x] T066 [US7] Wire `use-kudos-feed` hook into `AllKudos` — implement infinite scroll trigger (Intersection Observer on sentinel div at bottom of feed), wire loadMore. Show loading spinner during fetch | src/components/live-board/AllKudos.tsx
- [x] T067 [US4] Implement hashtag click filtering: clicking a HashtagBadge in any card calls `use-kudos-feed.filterByHashtag(tag)`, scrolls to All Kudos section | src/components/live-board/HashtagBadge.tsx, src/components/live-board/AllKudos.tsx
- [x] T068 [US4] Implement avatar hover (profile preview popup — show UserSummary on hover with debounce 300ms via `GET /api/users/:id/profile`) and click (navigate to profile page via Next.js router) on UserInfoBlock | src/components/live-board/UserInfoBlock.tsx
- [x] T069 [US4] Wire `use-user-stats` hook into `KudosSidebar` — call `refresh()` after heart toggle or secret box open to update sidebar stats | src/components/live-board/KudosSidebar.tsx

### Tests (US4 + US7)

- [x] T070 [P] [US4] Write tests for use-heart-toggle: toggle adds/removes, debounce prevents rapid API calls, API failure reverts state | src/hooks/__tests__/use-heart-toggle.test.ts
- [x] T071 [P] [US4] Write tests for use-clipboard: copies text, shows toast, fallback works, auto-dismiss after 2s | src/hooks/__tests__/use-clipboard.test.ts
- [x] T072 [P] [US7] Write tests for use-kudos-feed: loadMore appends, filterByHashtag resets, prependKudos adds to top | src/hooks/__tests__/use-kudos-feed.test.ts
- [x] T073 [P] [US4] Write component tests for HeartButton (toggle states, count update) and CopyLinkButton (click copies, toast appears) | src/components/live-board/__tests__/HeartButton.test.tsx, src/components/live-board/__tests__/CopyLinkButton.test.tsx
- [x] T074 [P] [US4] Write component test for Toast: renders message, auto-dismisses after 2s, enter/exit animations | src/components/live-board/__tests__/Toast.test.tsx

**Checkpoint**: US4 + US7 complete — all card interactions work, infinite scroll loads more kudos. Independently testable.

---

## Phase 6: User Story 5 - Explore Spotlight Board (Priority: P2)

**Goal**: Implement the interactive word cloud visualization with search, pan/zoom, and fade overlays.

**Independent Test**: Scroll to Spotlight Board. Verify word cloud renders with user names at varying sizes. Type a name in search — matching user highlights. Click pan/zoom toggle — mode switches. Total "N KUDOS" counter displays correct number.

- [x] T075 [US5] Install `d3-cloud` and `@types/d3-cloud` via `yarn add d3-cloud && yarn add -D @types/d3-cloud` | package.json
- [x] T076 [US5] Create `SpotlightBoard` — dynamically imported via `next/dynamic` (no SSR) to avoid d3-cloud in initial bundle. Dark bg (#00070C), 1440x791px container. Renders: DisplaySectionHeader ("Sun* Annual Awards 2025", "SPOTLIGHT BOARD"), "N KUDOS" counter (36px w700, gold), search input (8px 16px padding, border-radius 4px, border: 1px solid #998C5F, placeholder "Tìm kiếm"), pan/zoom toggle (PanZoomIcon), SVG/Canvas word cloud area, left/right fade overlays (linear-gradient). Dark image overlay (70% black) behind names. Word cloud: name sizes proportional to kudosCount, font Montserrat 6.66-11.34px w700 white. Props: `data: SpotlightData`. Ref: design-style.md B.7 section | src/components/live-board/SpotlightBoard.tsx
- [x] T077 [US5] Implement word cloud layout using d3-cloud: compute word positions from spotlightData.recipients, size mapping (min kudosCount → 6.66px, max → 11.34px), render as SVG text elements. Limit to top 200 names. Canvas fallback for >100 names | src/components/live-board/SpotlightBoard.tsx
- [x] T078 [US5] Implement search highlighting: typing in search input filters/highlights matching name in word cloud. Debounce input 300ms | src/components/live-board/SpotlightBoard.tsx
- [x] T079 [US5] Implement pan/zoom toggle: PanZoomIcon button switches between pan mode (drag to pan) and zoom mode (scroll to zoom). Tooltip "Pan/Zoom" on hover | src/components/live-board/SpotlightBoard.tsx
- [x] T080 [US5] Replace SpotlightBoard placeholder in LiveBoardPage with real component, passing spotlightData prop | src/components/live-board/LiveBoardPage.tsx
- [x] T081 [P] [US5] Write component test for SpotlightBoard: renders with data, shows correct KUDOS count, search input filters names | src/components/live-board/__tests__/SpotlightBoard.test.tsx

**Checkpoint**: US5 complete — Spotlight Board renders interactive word cloud. Independently testable.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Responsive design, accessibility, performance optimization, error handling, edge cases, and final validation.

### Responsive Layout

- [x] T082 [P] Implement mobile layout (< 640px): single column, sidebar moves below feed, display titles 36px (from 57px), avatar sizes 40px (from 64px), page padding-x 16px, Spotlight Board hidden or simplified | src/components/live-board/AllKudos.tsx, src/components/live-board/DisplaySectionHeader.tsx, src/components/live-board/SpotlightBoard.tsx
- [x] T083 [P] Implement tablet layout (640-1024px): single column, sidebar below feed, display titles 48px, page padding-x 40px | src/components/live-board/AllKudos.tsx, src/components/live-board/LiveBoardPage.tsx

### Accessibility

- [x] T084 Implement ARIA attributes: carousel `role="region"` + `aria-roledescription="carousel"`, carousel items `role="group"` + `aria-label="Kudo {N} of 5"`, HeartButton `aria-pressed`, CopyLinkButton `aria-label="Copy link"`, HashtagBadge `role="button"` + `aria-label="Filter by #{tag}"`, SpotlightBoard `aria-label="Kudos Spotlight Board"` | src/components/live-board/*.tsx
- [x] T085 Implement keyboard navigation: visible focus indicators on all interactive elements (outline styles from design-style.md states), Tab order per spec (Header → Hero CTA → Carousel → Spotlight → Feed cards → Sidebar → Footer) | src/components/live-board/*.tsx

### Performance

- [x] T086 [P] Lazy-load below-fold sections with `next/dynamic`: HighlightKudos, SpotlightBoard, AllKudos. Hero section loads immediately (priority) | src/components/live-board/LiveBoardPage.tsx
- [x] T087 [P] Configure hero image priority loading (`priority` prop on next/image for kv-background.png). All other images use default lazy loading. Attached image thumbnails use Intersection Observer for below-viewport images | src/components/live-board/KudosHero.tsx, src/components/live-board/KudoCard.tsx

### Error Handling & Edge Cases

- [x] T088 [P] Implement empty states: empty feed (prompt to send first kudos), empty highlights (hide carousel section or show message), empty sidebar lists (hide section) | src/components/live-board/AllKudos.tsx, src/components/live-board/HighlightKudos.tsx, src/components/live-board/KudosSidebar.tsx
- [x] T089 [P] Implement loading skeletons for all data-dependent sections: skeleton cards for feed (4 placeholders), skeleton rows for stats panel, skeleton for carousel, loading spinner for Spotlight Board | src/components/live-board/AllKudos.tsx, src/components/live-board/StatsPanel.tsx, src/components/live-board/HighlightKudos.tsx
- [x] T090 [P] Implement inline error banners with retry buttons for failed API calls — each section handles its own error state independently (partial failures don't block entire page) | src/components/live-board/AllKudos.tsx, src/components/live-board/HighlightKudos.tsx, src/components/live-board/KudosSidebar.tsx
- [x] T091 Implement concurrent like handling: server count reconciliation after optimistic update, rapid-click debounce at 300ms | src/hooks/use-heart-toggle.ts

### Final Validation

- [x] T092 Final i18n review — verify ALL visible text goes through live-board-translations, no hardcoded Vietnamese/English strings | src/components/live-board/*.tsx
- [x] T093 Run full lint pass `yarn lint` — fix any warnings/errors | (project-wide)
- [x] T094 Run full test suite `yarn test` — all tests must pass | (project-wide)
- [x] T095 Run build verification `yarn build` — build must succeed for Cloudflare Workers deployment | (project-wide)

**Checkpoint**: All user stories complete. Page is responsive, accessible, performant, and handles all edge cases.

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1 (Setup)           → No dependencies, start immediately
Phase 2 (Foundation/API)  → Depends on Phase 1 (types, zod needed)
Phase 3 (US1 - MVP)       → Depends on Phase 2 (services needed for SSR)
Phase 4 (US3 - Carousel)  → Depends on Phase 3 (page structure needed)
Phase 5 (US4+7 - Actions) → Depends on Phase 3 (cards needed to add interactions)
Phase 6 (US5 - Spotlight)  → Depends on Phase 2 only (independent of Phase 3-5)
Phase 7 (Polish)           → Depends on Phases 3-6 (all features must exist)
```

### Parallel Opportunities

```
Phase 1: T006 + T007 (icon groups) can run in parallel
Phase 2: T012-T015 (services) in parallel, T016-T024 (route handlers) in parallel, T025-T028 (tests) in parallel
Phase 3: T031-T036 + T040-T043 (independent components) in parallel
Phase 4: T048-T049 (hooks) in parallel, T050-T052 (components) in parallel
Phase 5: T057-T060 (hooks) in parallel, T061-T063 (components) in parallel, T070-T074 (tests) in parallel
Phase 6: Can run in parallel with Phases 4-5 (only depends on Phase 2)
Phase 7: T082-T083 (responsive) in parallel, T086-T087 (perf) in parallel, T088-T090 (error handling) in parallel
```

### Within Each User Story

1. Hooks before components that use them
2. Independent components (marked [P]) before composite components
3. Composite/integration components after their children exist
4. Tests after the code they test (or alongside for TDD)

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 3 (US1 — View Live Board)
3. **STOP and VALIDATE**: Navigate to `/kudos`, verify all sections render with real data
4. Deploy if ready — this is the MVP

### Incremental Delivery

1. Setup + Foundation (Phase 1 + 2)
2. US1 (Phase 3) → Test → Deploy (**MVP**)
3. US3 (Phase 4) → Test → Deploy (adds carousel)
4. US4+US7 (Phase 5) → Test → Deploy (adds interactions + infinite scroll)
5. US5 (Phase 6) → Test → Deploy (adds Spotlight Board)
6. Polish (Phase 7) → Test → Deploy (final release)

---

## Notes

- Commit after each task or logical group of parallel tasks
- Run `yarn lint` and `yarn test` before moving to next phase
- Update spec.md if requirements change during implementation
- Mark tasks complete as you go: `[x]`
- Phase 6 (Spotlight Board) can start as soon as Phase 2 is done — it doesn't depend on the page being built. Consider starting it in parallel with Phase 3 if team capacity allows
- The Send Kudos dialog and Secret Box dialog are **out of scope** — only the trigger buttons (KudosInputBar onClick, OpenGiftButton onClick) are implemented with placeholder handlers
- US2 (Send a Kudos), US6 (Stats + Secret Box), and US8 (Header Navigation) are delivered as part of US1 (Phase 3) since they're part of the core page render
