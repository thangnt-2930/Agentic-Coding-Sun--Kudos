# Implementation Plan: Sun* Kudos - Live Board

**Frame**: `MaZUn5xHXZ-live-board`
**Date**: 2026-04-13
**Spec**: `specs/MaZUn5xHXZ-live-board/spec.md`

---

## Summary

The Sun* Kudos Live Board is a social-feed page for sending and browsing appreciation messages ("kudos") within the SAA 2025 application. It features a hero banner with kudos input, a Highlight Kudos carousel, an interactive Spotlight Board (word cloud), an All Kudos feed with infinite scroll, a statistics sidebar, and a Secret Box gifting mechanism. The page follows the existing Server Component + Client sub-component pattern established by the Homepage SAA and Awards Information pages, reusing the shared `AppHeader`/`AppFooter` components, and introducing new Supabase tables for the kudos data layer.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15.5 (App Router)
**Primary Dependencies**: React 19, TailwindCSS v4, Supabase JS 2.90, next/image
**Database**: Supabase (PostgreSQL) — new tables required
**Testing**: Vitest 4.1 + React Testing Library 16.3
**State Management**: React useState/useReducer + custom hooks (no global state library; real-time push is out of scope per spec — client-side updates via user actions and manual refresh only)
**API Style**: Next.js Route Handlers (REST) + Supabase client
**Deployment**: Cloudflare Workers via @opennextjs/cloudflare

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

- [x] **I. Clean Architecture**: Feature components in `src/components/live-board/`, types in `src/types/`, hooks in `src/hooks/`, services in `src/services/`. Imports use `@/*` alias. Files kebab-case, components PascalCase.
- [x] **II. Next.js & Supabase**: Server Component page wrapper with `createClient()` from `@/libs/supabase/server`. Client components use `createClient()` from `@/libs/supabase/client`. Route Handlers delegate to service modules.
- [x] **III. Responsive & Accessible UI**: TailwindCSS v4 utilities with CSS custom properties. All breakpoints (mobile < 640px, tablet 640-1024px, desktop > 1024px). `next/image` for all images. Keyboard navigation + ARIA roles.
- [x] **IV. Secure Coding (OWASP)**: Zod validation on all Route Handler inputs. Auth verified via middleware. Parameterized Supabase queries. No secrets exposed to client.
- [x] **V. Test-Driven Development**: Unit tests for hooks and services. Component tests for UI. Integration tests for API routes. Tests before implementation (Red-Green-Refactor).
- [x] **VI. Performance & Optimization**: Lazy loading below-fold sections (`next/dynamic`). Cursor-based pagination. Image optimization via `next/image`. Code splitting per section.
- [x] **VII. Error Handling**: Structured error types from services. User-facing error messages. Graceful degradation when APIs fail. Inline retry banners.
- [x] **VIII. Code Review**: PR per phase. Spec/task ID in PR descriptions.

**Violations**: None. All requirements align with constitution.

---

## Architecture Decisions

### Frontend Approach

- **Page Pattern**: Server Component wrapper (`src/app/kudos/page.tsx`) fetches initial data via `createClient()` server-side, passes to client components as props. Matches existing `page.tsx` (homepage) pattern.
- **Component Structure**: Feature-organized in `src/components/live-board/`. Each major section is a separate client component. Sub-components are co-located.
- **Styling Strategy**: TailwindCSS v4 utilities with CSS custom properties from `globals.css`. New design tokens added to `:root` for Live Board-specific values.
- **Data Fetching**: Server Components for initial page data (kudos feed, highlights, spotlight, stats, sidebar lists). Client-side fetching via Route Handlers for pagination (infinite scroll), filtering, and user actions (heart toggle, secret box). Real-time push (WebSocket/SSE) is **out of scope** per spec — new kudos from other users appear on manual refresh or page revisit.
- **SSR Data Flow**: The Server Component `page.tsx` imports service modules directly (NOT via `fetch()` to Route Handlers) for initial data. It calls `Promise.all()` to run queries in parallel, then passes results as props to `LiveBoardPage`:
  ```
  page.tsx (Server Component)
    → Promise.all([
        kudosService.listKudos(null, {}),        // initial feed page
        kudosService.getHighlightKudos({}),       // top 5
        spotlightService.getSpotlightData(),      // word cloud data
        statsService.getUserStats(userId),         // personal stats
        statsService.getGiftRecipients(),          // sidebar list
        statsService.getRankUpgrades(),            // sidebar list
      ])
    → <LiveBoardPage
        initialKudos={kudos}
        highlightKudos={highlights}
        spotlightData={spotlight}
        userStats={stats}
        giftRecipients={recipients}
        rankUpgrades={upgrades}
      />
  ```
  Route Handlers are used only by client-side hooks (infinite scroll, heart toggle, filter changes).
- **Cross-section State**: The Highlight carousel and All Kudos feed display overlapping kudos data (a liked kudos in the feed could be the same one in the highlights). Rather than synchronizing state between sections, accept **eventual consistency**: liking a kudos in the feed updates the feed card immediately (optimistic), but the highlight carousel reflects changes only on next fetch/filter. This avoids complex shared state and is acceptable since the highlight section fetches independently from the API.
- **Section Header Pattern**: The existing `SectionHeader` component (caption/divider/title at 40px) does NOT match the Live Board design (subtitle/display-title at 57px with text-shadow). A new `DisplaySectionHeader` component will be created for the 57px display style used across Highlight, Spotlight, and All Kudos sections.

### Backend Approach

- **API Design**: Next.js Route Handlers in `src/app/api/`. Thin controllers that delegate to service modules in `src/services/`.
- **Data Access**: Supabase client with typed queries. Service functions return `{ data, error }` result types (no thrown exceptions, per constitution VII).
- **Validation**: Zod schemas in `src/services/kudos/schemas.ts` for all Route Handler inputs.
- **Database**: New Supabase tables (kudos, hearts, hashtags, kudos_hashtags, secret_boxes). Profiles table extends existing auth.users or is a separate `profiles` table.

### Integration Points

- **Shared Components**: `AppHeader` (with `activePath="/kudos"`), `AppFooter`, icon components (`PenIcon`, `ChevronDownIcon`, `NotificationBellIcon`).
- **Existing Hooks**: None directly reusable. `useCountdown` pattern informs hook structure.
- **Existing i18n**: Add `src/libs/i18n/live-board-translations.ts` following the `homepage-translations.ts` pattern.
- **Auth**: Middleware already protects all routes except `/login` and `/auth/callback`. No changes needed.

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/MaZUn5xHXZ-live-board/
├── spec.md              # Feature specification ✅
├── design-style.md      # Design specifications ✅
├── plan.md              # This file ✅
├── tasks.md             # Task breakdown (next step)
├── assets/              # Screenshots and media ✅
└── assets-map.md        # Asset-to-node mapping ✅
```

### Source Code (affected areas)

```text
# New Files
src/
├── app/
│   └── kudos/
│       └── page.tsx                          # Server Component page wrapper
│
├── components/
│   └── live-board/
│       ├── LiveBoardPage.tsx                 # Client root component
│       ├── KudosHero.tsx                     # A: Hero banner + KV
│       ├── KudosInputBar.tsx                 # A.1: Pill input bar
│       ├── DisplaySectionHeader.tsx          # Shared: 57px display section header
│       ├── HighlightKudos.tsx                # B: Highlight section (carousel + filters)
│       ├── HighlightKudoCard.tsx             # B.3: Single highlight card
│       ├── KudosCarousel.tsx                 # B.2: Carousel container + arrows
│       ├── CarouselPagination.tsx            # B.5: Pagination controls
│       ├── DropdownFilter.tsx                # B.1.1/B.1.2: Filter dropdown button
│       ├── SpotlightBoard.tsx                # B.7: Word cloud / interactive diagram
│       ├── AllKudos.tsx                      # C: All kudos section (feed + sidebar)
│       ├── KudoCard.tsx                      # C.3: Single kudos card (cream bg)
│       ├── UserInfoBlock.tsx                 # Shared: Avatar + name + badge + dept
│       ├── HashtagBadge.tsx                  # Shared: Hashtag pill
│       ├── HeartButton.tsx                   # C.4.1: Like/heart button
│       ├── CopyLinkButton.tsx                # C.4.2: Copy link button
│       ├── KudosSidebar.tsx                  # D: Right sidebar
│       ├── StatsPanel.tsx                    # D.1: Statistics summary
│       ├── OpenGiftButton.tsx                # D.1.8: "Mở quà" CTA
│       ├── GiftRecipientsList.tsx            # D.3: Gift recipients list
│       ├── RankUpgradesList.tsx              # D.2: Rank upgrades list
│       ├── SunnerListItem.tsx                # Shared: Avatar + name + description row
│       ├── Toast.tsx                         # Toast notification component
│       └── __tests__/
│           ├── KudosInputBar.test.tsx
│           ├── HighlightKudoCard.test.tsx
│           ├── KudoCard.test.tsx
│           ├── HeartButton.test.tsx
│           ├── CopyLinkButton.test.tsx
│           ├── StatsPanel.test.tsx
│           ├── KudosCarousel.test.tsx
│           ├── SpotlightBoard.test.tsx
│           └── Toast.test.tsx
│
├── components/icons/
│   ├── ChevronLeftIcon.tsx                   # Carousel back
│   ├── ChevronRightIcon.tsx                  # Carousel forward
│   ├── HeartIcon.tsx                         # Like button (outline + filled)
│   ├── LinkIcon.tsx                          # Copy link
│   ├── SendIcon.tsx                          # Sent indicator
│   ├── GiftIcon.tsx                          # Open gift
│   ├── SearchIcon.tsx                        # Search
│   └── PanZoomIcon.tsx                       # Spotlight control
│
├── hooks/
│   ├── use-kudos-feed.ts                     # Infinite scroll kudos list
│   ├── use-highlight-kudos.ts                # Highlight kudos with filters
│   ├── use-heart-toggle.ts                   # Optimistic like with debounce
│   ├── use-clipboard.ts                      # Copy to clipboard + toast
│   ├── use-carousel.ts                       # Carousel state (index, nav, touch swipe)
│   ├── use-user-stats.ts                     # User stats + refresh
│   └── __tests__/
│       ├── use-kudos-feed.test.ts
│       ├── use-highlight-kudos.test.ts
│       ├── use-heart-toggle.test.ts
│       ├── use-clipboard.test.ts
│       ├── use-carousel.test.ts
│       └── use-user-stats.test.ts
│
├── services/
│   └── kudos/
│       ├── kudos-service.ts                  # Kudos CRUD, pagination, filtering
│       ├── heart-service.ts                  # Heart/like operations
│       ├── stats-service.ts                  # User stats queries, secret box
│       ├── spotlight-service.ts              # Spotlight aggregation query
│       ├── schemas.ts                        # Zod validation schemas
│       └── __tests__/
│           ├── kudos-service.test.ts
│           ├── heart-service.test.ts
│           ├── stats-service.test.ts
│           └── spotlight-service.test.ts
│
├── types/
│   └── live-board.ts                         # All Live Board TypeScript types
│
├── libs/i18n/
│   └── live-board-translations.ts            # i18n translations (vi + en)
│
└── app/api/
    ├── kudos/
    │   ├── route.ts                          # GET (list), POST (create)
    │   ├── highlights/
    │   │   └── route.ts                      # GET (highlight kudos)
    │   ├── spotlight/
    │   │   └── route.ts                      # GET (spotlight data)
    │   └── [id]/
    │       └── heart/
    │           └── route.ts                  # POST (like), DELETE (unlike)
    ├── users/
    │   ├── me/
    │   │   ├── stats/
    │   │   │   └── route.ts                  # GET (user stats)
    │   │   └── secret-box/
    │   │       └── route.ts                  # POST (open box)
    │   ├── gift-recipients/
    │   │   └── route.ts                      # GET (gift recipients)
    │   ├── rank-upgrades/
    │   │   └── route.ts                      # GET (rank upgrades)
    │   └── [id]/
    │       └── profile/
    │           └── route.ts                  # GET (profile preview)
    ├── hashtags/
    │   └── route.ts                          # GET (all hashtags)
    └── departments/
        └── route.ts                          # GET (all departments)
```

### Modified Files

| File | Changes |
|------|---------|
| `src/app/globals.css` | Add Live Board design tokens (new CSS custom properties) |
| `src/app/layout.tsx` | Add SVN-Gotham font loading (if not already loaded) |

### Dependencies

| Package | Version | Purpose | Justification |
|---------|---------|---------|---------------|
| `zod` | ^3.23 | Server-side validation | Constitution IV requires Zod for input validation |
| `d3-cloud` | ^1.2 | Word cloud layout for Spotlight Board | TR-004 specifies Canvas/SVG word cloud; d3-cloud is the standard library |

> **Note**: No state management library (Zustand/Redux) needed. React useState + custom hooks provide sufficient state management. Real-time push is out of scope — feed updates via user actions (heart, send) and page refresh only.

---

## Implementation Strategy

### Phase 0: Asset Preparation & Foundation

**Goal**: Download media assets, set up design tokens, create type definitions and icon components.

1. Download media assets from Figma using `get_media_files` tool:
   - `kv-background.png` → `public/assets/live-board/kv-background.png`
   - `kudos-logo.svg` → `public/assets/live-board/kudos-logo.svg`
   - Hero badge PNGs (New Hero, Legend Hero, Rising Hero, Super Hero) → `public/assets/live-board/badges/`
2. Add new CSS custom properties to `globals.css`:
   - `--color-card-bg-cream: #FFF8E1`
   - `--color-bg-spotlight: #00070C`
   - `--color-heart-active: #F17676`
   - `--color-border-gold: #998C5F`
   - `--color-text-muted: #999`
   - `--radius-card-kudos: 24px`
   - `--radius-pill: 100px`
   - `--text-shadow-hero: 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287`
3. Create `src/types/live-board.ts` with all TypeScript interfaces:
   - `KudosPost`, `UserSummary`, `HeartAction`, `SpotlightEntry`, `UserStats`, `SecretBox`, `Hashtag`, `Department`, `GiftRecipient`, `RankUpgrade`
4. Create new icon components: `HeartIcon`, `LinkIcon`, `SendIcon`, `GiftIcon`, `SearchIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `PanZoomIcon`
5. Install `zod` dependency
6. Create `src/libs/i18n/live-board-translations.ts` with all UI text strings (vi + en)
7. Add SVN-Gotham font: place `SVN-Gotham.woff2` in `public/fonts/`, add `@font-face` to `globals.css`, update `layout.tsx` if font variable registration is needed (see existing Montserrat pattern in `layout.tsx`)

### Phase 1: Database & API Layer (Backend)

**Goal**: Create database tables, implement Route Handlers and service modules so the frontend has real data.

1. Create Supabase database migration (tables: `profiles`, `kudos`, `hearts`, `hashtags`, `kudos_hashtags`, `departments`, `secret_boxes`). Migration file at `supabase/migrations/YYYYMMDDHHMMSS_create_kudos_tables.sql`. Run locally via `make up`. Key relationships:
   - `kudos.sender_id` → `profiles.id`, `kudos.receiver_id` → `profiles.id`
   - `hearts` → unique constraint on `(kudos_id, user_id)` to prevent double-likes
   - `kudos_hashtags` → many-to-many junction table
   - `profiles` → extends Supabase auth.users with `star_count`, `hero_title`, `department`, `avatar_url`
   - **RLS policies** (required for security — constitution IV):
     - `kudos`: SELECT for all authenticated; INSERT where `sender_id = auth.uid()`
     - `hearts`: SELECT for all authenticated; INSERT/DELETE where `user_id = auth.uid()`
     - `secret_boxes`: SELECT/UPDATE where `user_id = auth.uid()`
     - `profiles`: SELECT for all authenticated (public profile data only)
     - `hashtags`, `departments`: SELECT for all authenticated (reference data)
2. Create Zod validation schemas (`src/services/kudos/schemas.ts`)
3. Create service modules (all Supabase queries MUST use explicit `.select()` columns to exclude sensitive fields per constitution IV):
   - `kudos-service.ts` — `listKudos(cursor, filters)`, `createKudos(data)`, `getHighlightKudos(filters)`
   - `heart-service.ts` — `toggleHeart(kudosId, userId)`, `isLiked(kudosId, userId)`
   - `stats-service.ts` — `getUserStats(userId)`, `openSecretBox(userId)`, `getGiftRecipients()`, `getRankUpgrades()`
   - `spotlight-service.ts` — `getSpotlightData()` (aggregates recipient names + kudos counts)
4. Create Route Handlers (thin controllers delegating to services):
   - `GET/POST /api/kudos` → pagination, filtering, creation
   - `GET /api/kudos/highlights` → top 5 by heart count
   - `GET /api/kudos/spotlight` → aggregated word cloud data
   - `POST/DELETE /api/kudos/[id]/heart` → like/unlike
   - `GET /api/users/me/stats` → personal stats
   - `POST /api/users/me/secret-box` → open box
   - `GET /api/users/gift-recipients`, `GET /api/users/rank-upgrades`
   - `GET /api/users/[id]/profile` → profile preview
   - `GET /api/hashtags`, `GET /api/departments`
5. Write tests for service modules (unit: `src/services/kudos/__tests__/`) and route handlers (integration with local Supabase)

### Phase 2: Core Page & Layout (US1 - View Live Board, P1)

**Goal**: Render the full page with all sections and real data.

1. Create `src/app/kudos/page.tsx` — Server Component that fetches initial data and renders `LiveBoardPage`
2. Create `LiveBoardPage.tsx` — Client component orchestrating all sections
3. Create `KudosHero.tsx` — Hero banner with KV background, title, KUDOS branding
4. Create `KudosInputBar.tsx` — Pill input bar (click opens dialog — dialog itself is out of scope)
5. Create `DisplaySectionHeader.tsx` — Reusable 57px display section header (subtitle + title)
6. Create `AllKudos.tsx` — Two-column layout (feed left, sidebar right)
7. Create `KudoCard.tsx` — Single kudos card (cream bg) with full layout: UserInfoBlock (sender/receiver), timestamp, message content (5-line clamp), attached images grid, hashtag badges, and a **static action bar placeholder** (heart count display + copy link text — interactive behavior wired in Phase 3 when HeartButton and CopyLinkButton are created)
8. Create `UserInfoBlock.tsx` — Sender/receiver info (avatar, name, star count, department, hero badge)
9. Create `HashtagBadge.tsx` — Red pill hashtag
10. Create `KudosSidebar.tsx`, `StatsPanel.tsx`, `GiftRecipientsList.tsx`, `RankUpgradesList.tsx`, `SunnerListItem.tsx`
11. Create `OpenGiftButton.tsx` — Gold CTA
12. Integrate `AppHeader` (activePath="/kudos") and `AppFooter`
13. Write component tests

### Phase 3: Interactive Features (US2-US4, P1-P2)

**Goal**: Add carousel, user interactions (heart, copy link, filters), and client-side data fetching hooks.

1. Create `use-kudos-feed.ts` — Infinite scroll with cursor-based pagination
2. Create `use-heart-toggle.ts` — Optimistic UI with 300ms debounce
3. Create `use-clipboard.ts` — Copy to clipboard with toast
4. Create `HeartButton.tsx` with states (inactive, active, hover, focus)
5. Create `CopyLinkButton.tsx` with toast
6. Create `Toast.tsx` — Bottom-center, auto-dismiss (2s)
7. Create `use-carousel.ts` — Index, next/prev, boundary disabled, touch swipe support (TR-009: use `touchstart`/`touchmove`/`touchend` events with swipe-distance threshold of 50px)
8. Create `KudosCarousel.tsx`, `HighlightKudoCard.tsx`, `CarouselPagination.tsx` — carousel container must have `touch-action: pan-y` to allow vertical scroll while capturing horizontal swipes
9. Create `HighlightKudos.tsx` — Section with filters + carousel
10. Create `DropdownFilter.tsx` — Hashtag and department dropdowns
11. Create `use-highlight-kudos.ts` — Fetch with filter support
12. Implement hashtag click filtering in All Kudos feed
13. Implement avatar hover (profile preview) and click (navigate to profile)
14. Write tests for hooks and interactive components

### Phase 4: Spotlight Board (US5, P2)

**Goal**: Implement the interactive word cloud visualization.

1. Install `d3-cloud` dependency
2. Create `SpotlightBoard.tsx` — SVG/Canvas word cloud container
3. Implement word cloud rendering with name sizes based on kudos count
4. Add search input (B.7.3) with highlight matching
5. Add pan/zoom toggle (B.7.2)
6. Add fade overlays (left/right gradients)
7. Write tests for Spotlight Board

### Phase 5: Polish & Optimization (US7-US8, P2-P3)

**Goal**: Responsive design, accessibility, performance, edge cases.

1. Responsive layout:
   - Mobile: single column, sidebar below feed, reduced display title sizes
   - Tablet: single column, sidebar below feed
   - Desktop: two-column All Kudos layout
2. Accessibility:
   - ARIA roles on carousel, heart buttons, hashtag badges
   - Keyboard navigation (Tab order per spec)
   - Visible focus indicators on all interactive elements
3. Performance:
   - Lazy-load below-fold sections with `next/dynamic`
   - Image lazy loading via Intersection Observer
   - Hero image priority loading
4. Error handling & edge cases:
   - Empty states (no kudos, no highlights)
   - Loading skeletons for all sections
   - Inline error banners with retry
   - Concurrent like race condition handling
   - Session expiry redirect
5. Final i18n review — all text through translations
6. Full lint pass (`yarn lint`)
7. Full test suite pass (`yarn test`)
8. Build verification (`yarn build`)

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Spotlight Board performance with large datasets (1000+ names) | Medium | High | Limit to top 200 names in word cloud; use Canvas rendering for >100 names. SVG for smaller sets. Debounce search input. |
| Supabase RLS policies blocking legitimate queries | Medium | High | Test every service function against RLS policies with authenticated and unauthenticated contexts. Ensure `service_role` key is NEVER used client-side. |
| SVN-Gotham font not available via standard font loading | Low | Low | Load as local font file in `public/fonts/`. Use `@font-face` in globals.css with Montserrat as fallback. |
| d3-cloud bundle size impact | Low | Medium | Dynamic import (`next/dynamic`) for SpotlightBoard so d3-cloud doesn't inflate initial bundle. |
| No existing database schema for kudos | High | High | Phase 1 step 1 creates the Supabase migration. Run locally before services development. Phase 2 can start with mock data in parallel if migration is delayed. |

### Estimated Complexity

- **Frontend**: **High** — 23 new components, 6 hooks, complex carousel + word cloud interactions
- **Backend**: **Medium** — 13 Route Handlers, 4 service modules, straightforward CRUD
- **Testing**: **Medium** — Component tests for interactive elements, hook tests, route handler integration tests

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: Carousel navigation, heart toggle state, infinite scroll pagination, filter→feed refresh
- [x] **External dependencies**: Supabase data layer, clipboard API
- [x] **Data layer**: Kudos CRUD, heart toggle, stats refresh, cursor-based pagination
- [x] **User workflows**: Send kudos → appears in feed, like kudos → count updates, open secret box → stats update

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI ↔ Logic | Yes | Carousel nav updates index and pagination; heart click triggers optimistic update; filter change refreshes highlight list |
| Service ↔ Service | Yes | kudos-service returns populated sender/receiver from Supabase joins |
| App ↔ External API | Yes | Supabase queries via services, Route Handler fetch calls from hooks |
| App ↔ Data Layer | Yes | CRUD operations, pagination cursors, heart toggles |
| Cross-platform | Yes | Responsive layout at 320px, 768px, 1440px; touch swipe on carousel |

### Test Environment

- **Environment type**: Local (Vitest jsdom for unit/component; local Supabase for integration via `make up`)
- **Test data strategy**: Factories for Kudos, User, Heart objects. Seeded local Supabase for integration tests.
- **Isolation approach**: Fresh state per test. Supabase transaction rollback for integration tests.

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase client | Mock | Unit tests mock Supabase to isolate component logic |
| Clipboard API | Mock | Not available in jsdom |
| next/image | Mock | Not needed for component logic tests |
| Route Handlers | Real (local) | Integration tests hit real local Supabase |

### Test Scenarios Outline

1. **Happy Path**
   - [x] Page renders all sections with data
   - [x] Carousel navigates forward/backward, pagination updates
   - [x] Heart button toggles and count updates optimistically
   - [x] Copy link copies URL and shows toast
   - [x] Infinite scroll loads next page of kudos
   - [x] Filter by hashtag/department refreshes highlight carousel
   - [x] Stats panel displays correct values

2. **Error Handling**
   - [x] API failure shows inline error with retry
   - [x] Heart API failure reverts optimistic update
   - [x] Clipboard API failure shows fallback toast
   - [x] Session expiry redirects to login

3. **Edge Cases**
   - [x] Empty kudos feed shows empty state
   - [x] Fewer than 5 highlight kudos adjusts pagination
   - [x] Rapid heart clicks debounce to single API call
   - [x] Carousel at boundary disables correct arrow

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Hooks (use-heart-toggle, use-carousel, use-kudos-feed) | 90%+ | High |
| Interactive components (HeartButton, CopyLinkButton, KudosCarousel) | 85%+ | High |
| Service modules (kudos-service, heart-service) | 85%+ | High |
| Page layout components | 70%+ | Medium |
| Route Handlers | 80%+ | Medium |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved (3 review passes completed)
- [x] `design-style.md` approved (3 review passes completed)
- [ ] Database migration planned (Supabase tables for kudos, hearts, hashtags, profiles, secret_boxes)
- [ ] SVN-Gotham font file obtained and added to `public/fonts/`
- [ ] Hero badge PNGs downloaded from Figma

### External Dependencies

- Supabase project with tables migrated and RLS policies applied
- SVN-Gotham font file (for decorative "KUDOS" text in hero) — add to `public/fonts/SVN-Gotham.woff2` with `@font-face` in `globals.css`
- d3-cloud library + `@types/d3-cloud` (for Spotlight Board word cloud rendering — install in Phase 4, not Phase 0)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following phase order (Phase 0 → Phase 5)

---

## Notes

- The page route is `/kudos` which matches the existing `AppHeader` nav link (`{ href: "/kudos", label: t.navSunKudos }`). No header modification needed.
- The `SectionHeader` component from Homepage SAA is NOT reusable for Live Board sections because the design uses 57px display titles with text-shadow (vs 40px titles with gold divider). A new `DisplaySectionHeader` component is needed.
- The Send Kudos dialog and Secret Box dialog are **out of scope** for this plan. Only the triggers (input bar click, "Mở quà" click) are implemented. The dialogs will be separate features.
- Consider starting Phase 2 with **mock data** (hardcoded arrays) while Phase 1 API work proceeds in parallel, then wire up real data.
- The Spotlight Board is the highest-risk component due to word cloud rendering complexity. If d3-cloud integration proves problematic on Cloudflare Workers, fallback to a simpler CSS-grid visualization.
- All Vietnamese text must go through the i18n system, not hardcoded. This includes section titles, stat labels, button labels, placeholder text, and error messages.
- The `UserInfoBlock` component is shared between Highlight cards (64px avatar, white text on dark bg) and All Kudos cards (48px avatar, dark text on cream bg). It needs a `variant: "dark" | "light"` prop.
