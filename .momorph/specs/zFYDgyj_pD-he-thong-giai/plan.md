# Implementation Plan: Hệ thống giải (Awards System)

**Frame**: `zFYDgyj_pD-he-thong-giai`
**Date**: 2026-04-10
**Spec**: `specs/zFYDgyj_pD-he-thong-giai/spec.md`

---

## Summary

Implement the Awards System page (`/awards-information`) — a detailed breakdown of all 6 award categories for Sun Annual Awards 2025. The page displays a simplified hero banner with "ROOT FURTHER" branding (no countdown or CTAs), a gold section title, and a two-column layout with a sticky sidebar navigation on the left and vertically stacked award detail cards on the right. Each card shows the award image (336x336 with glow effect), title, full description, prize count, and prize value. The sidebar uses IntersectionObserver scrollspy to highlight the active award as the user scrolls, and supports deep-link hash anchor navigation from Homepage "Chi tiết" links. The page reuses AppHeader, AppFooter, KudosSection, and WidgetButton components from the Homepage.

**Existing codebase**: Homepage SAA is already implemented. AppHeader, AppFooter, KudosSection, and WidgetButton components exist and can be reused directly. AwardCard exists on the Homepage with "Chi tiết" links pointing to `/awards-information#${slug}`. Award data config exists at `src/data/awards.ts` with `AwardCategory` type (id, slug, titleKey, descriptionKey, thumbnail). Homepage translations exist at `src/libs/i18n/homepage-translations.ts`. All design tokens (colors, spacing, shadows) are already defined in `globals.css`. Montserrat weights 400/500/600/700 + italic are already loaded. No new image assets needed — the page reuses existing award images, hero-bg.png, and root-further-logo.png from `public/assets/`. No new npm dependencies required.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router, React 19)
**Primary Dependencies**: React, TailwindCSS v4, @supabase/ssr, next/image, next/font
**Database**: None (page is entirely content-driven; award data is static config)
**Testing**: Vitest + React Testing Library (already set up)
**State Management**: React useState (local — activeAwardId, isScrollingFromClick), IntersectionObserver (scrollspy), Supabase Auth session (server), cookies (locale)
**API Style**: No new API endpoints needed — all award data from static config, auth handled by existing middleware

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

| # | Principle | Compliance | How |
|---|-----------|------------|-----|
| I | Clean Architecture | ✅ | Feature-based folder `src/components/awards/`, shared components reused from `src/components/shared/`, custom hook in `src/hooks/`, kebab-case files, PascalCase components, `@/*` imports, < 200 lines/file, award data extended in `src/data/awards.ts` |
| II | Next.js & Supabase Best Practices | ✅ | Server Component wrapper (`page.tsx`) for layout, `'use client'` only for interactive components (AwardsSidebar with scrollspy), no Supabase calls from Client Components, env vars follow `NEXT_PUBLIC_` prefix convention, route protected by existing middleware |
| III | Responsive & Accessible UI | ✅ | 3 breakpoints (mobile < 640px, tablet 640-1024px, desktop >= 1024px), TailwindCSS utilities, `next/image` for all images, `role="navigation"` + `aria-label` on sidebar, `aria-current="true"` on active sidebar item, semantic `<section>` elements with `id` attributes, proper heading hierarchy, visible focus indicators, keyboard navigation support |
| IV | Secure Coding (OWASP) | ✅ | Protected route via existing middleware matcher (covers `/awards-information`), no user input on page, no secrets exposed, session verified server-side before render |
| V | Test-Driven Development | ✅ | Vitest + RTL tests for new components, scrollspy hook logic tests, award detail card rendering tests, deep-link navigation tests |
| VI | Performance & Optimization | ✅ | `next/image` with `priority` for hero, lazy-loading for below-fold award images, `next/font` with `display: swap`, IntersectionObserver (native API, no external library), target LCP < 2.5s |
| VII | Error Handling & Observability | ✅ | Graceful fallback for missing award data, placeholder state for failed images, invalid hash anchor defaults to top of page, no internal errors exposed |
| VIII | Code Review & Documentation | ✅ | PR references spec/task ID, inline docs for scrollspy threshold logic and award data extension structure |

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| None | All principles satisfied | N/A |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based — awards-specific components in `src/components/awards/`, reusing shared components from `src/components/shared/` (AppHeader, AppFooter) and `src/components/homepage/` (KudosSection, WidgetButton), new icons in `src/components/icons/`.
- **Styling Strategy**: TailwindCSS v4 utility classes with CSS custom properties from `globals.css` for design tokens. No CSS modules. Responsive via Tailwind breakpoint prefixes (`sm:`, `lg:`).
- **Data Fetching**: Server Component (`page.tsx`) renders the page layout. Award data is a static config array imported synchronously from `src/data/awards.ts`. No API calls needed on page load.
- **Page Architecture**:
  - `src/app/awards-information/page.tsx` — Server Component: renders page layout with all sections, passes award data to child components
  - `src/components/awards/AwardsHero.tsx` — Server Component: simplified hero with background image and "ROOT FURTHER" logo only (no countdown, no CTAs)
  - `src/components/awards/AwardsSidebar.tsx` — Client Component (`'use client'`): sticky sidebar navigation with scrollspy via IntersectionObserver, handles click-to-scroll and active state management
  - `src/components/awards/AwardDetailCard.tsx` — Server Component: individual award detail card with image, title, description, prize info
  - `src/components/awards/PrizeInfo.tsx` — Server Component: prize count + value display rows with icons
  - `src/hooks/use-scrollspy.ts` — Custom hook: IntersectionObserver-based scrollspy for tracking active section

### Scrollspy Strategy

The sidebar scrollspy uses `IntersectionObserver` with `threshold: 0.3` and `rootMargin: "-100px 0px -50% 0px"` to detect which award card is currently in the viewport. The `rootMargin` accounts for the fixed header height (80px + 20px buffer). An `isScrollingFromClick` state flag temporarily disables scrollspy updates during programmatic smooth scrolls triggered by sidebar clicks, preventing conflicting active state updates. The flag is reset after the scroll completes (via a `setTimeout` of ~800ms or `scrollend` event).

### Deep-Link Hash Anchor Strategy

On initial page load, `useEffect` reads `window.location.hash`, finds the corresponding DOM element by `id`, and calls `scrollIntoView({ behavior: 'smooth', block: 'start' })`. A `requestAnimationFrame` delay ensures the target element has rendered before scrolling. Invalid or missing hashes default to the top of the page with the first sidebar item (Top Talent) as active.

### Data Extension Strategy

The existing `AwardCategory` type in `src/data/awards.ts` is extended with new optional fields: `prizeCount`, `prizeValue`, `prizeUnit`, and `fullDescriptionKey`. This backward-compatible extension ensures the Homepage `AwardCard` component continues to work unchanged — it only reads the existing fields. The awards page components read the new fields for the detail view.

### Integration Points

- **Existing Services**: `AppHeader` (pass `activePath="/awards-information"`), `AppFooter`, `KudosSection`, `WidgetButton`, `LanguageSelector`, `src/libs/i18n/locale.ts`
- **Shared Components**: All reused directly — no modifications needed
- **Static Data**: Award categories extended in `src/data/awards.ts`, new translations in `src/libs/i18n/awards-translations.ts`

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/zFYDgyj_pD-he-thong-giai/
├── spec.md              # Feature specification
├── design-style.md      # Visual specifications
├── plan.md              # This file
├── tasks.md             # Task breakdown (next step)
├── assets/              # Figma screenshots & media
│   └── frame.png
└── assets-map.md        # Media asset mapping
```

### Source Code (affected areas)

```text
src/
├── app/
│   └── awards-information/
│       └── page.tsx                        # NEW: Awards System page route (Server Component)
├── components/
│   ├── awards/
│   │   ├── AwardsHero.tsx                  # NEW: Simplified hero (no countdown, no CTAs)
│   │   ├── AwardsSidebar.tsx               # NEW: Sticky sidebar with scrollspy ('use client')
│   │   ├── AwardDetailCard.tsx             # NEW: Full award detail card (image, desc, prize info)
│   │   └── PrizeInfo.tsx                   # NEW: Prize count + value display with icons
│   ├── homepage/
│   │   ├── KudosSection.tsx                # NO CHANGES — reused directly
│   │   ├── WidgetButton.tsx                # NO CHANGES — reused directly
│   │   └── AwardCard.tsx                   # NO CHANGES — already links to /awards-information#slug
│   ├── shared/
│   │   ├── AppHeader.tsx                   # NO CHANGES — pass activePath="/awards-information"
│   │   └── AppFooter.tsx                   # NO CHANGES — reused directly
│   └── icons/
│       ├── TargetIcon.tsx                  # NEW: Target/crosshair icon for sidebar + prize count
│       ├── DiamondIcon.tsx                 # NEW: Diamond/gem icon for prize value
│       └── LicenseIcon.tsx                 # NEW: License/document icon for prize details link
├── data/
│   └── awards.ts                           # MODIFY: Extend AwardCategory type + add prize data
├── hooks/
│   └── use-scrollspy.ts                    # NEW: Custom scrollspy hook using IntersectionObserver
├── libs/
│   └── i18n/
│       ├── homepage-translations.ts        # NO CHANGES — existing translations
│       └── awards-translations.ts          # NEW: Awards page i18n translations (vi, en)
# Tests
src/components/awards/__tests__/
│   ├── AwardDetailCard.test.tsx            # NEW: Award detail card rendering + prize info
│   ├── AwardsSidebar.test.tsx              # NEW: Sidebar rendering, active state, click behavior
│   └── PrizeInfo.test.tsx                  # NEW: Prize row rendering with icons
src/hooks/__tests__/
│   └── use-scrollspy.test.ts               # NEW: Scrollspy hook logic tests
public/
└── assets/
    ├── hero-bg.png                         # EXISTS — reused from Homepage
    ├── root-further-logo.png               # EXISTS — reused from Homepage
    ├── award-bg.png                        # EXISTS — reused from Homepage
    ├── award-top-talent.png                # EXISTS — reused from Homepage
    ├── award-top-project.png               # EXISTS — reused from Homepage
    ├── award-top-project-leader.png        # EXISTS — reused from Homepage
    ├── award-best-manager.png              # EXISTS — reused from Homepage
    ├── award-signature-creator.png         # EXISTS — reused from Homepage
    ├── award-mvp.png                       # EXISTS — reused from Homepage
    ├── kudos-bg.png                        # EXISTS — reused from Homepage
    ├── kudos-logo.svg                      # EXISTS — reused from Homepage
    └── logo-saa.png                        # EXISTS
```

### Dependencies

| Package | Version | Purpose | Status |
|---------|---------|---------|--------|
| react | 19.1.4 | Framework | Installed |
| next | 15.5.9 | Framework | Installed |
| @supabase/ssr | ^0.8.0 | SSR auth | Installed |
| vitest | ^4 | Testing | Installed |
| @testing-library/react | ^16 | Component testing | Installed |

> No new dependencies required. IntersectionObserver is a native browser API. All new components use existing React, Next.js, and TailwindCSS features.

---

## Implementation Strategy

### Phase 0: Asset Preparation

- No asset preparation needed. All image assets (hero-bg.png, root-further-logo.png, award-*.png, kudos-bg.png, kudos-logo.svg) already exist in `public/assets/` from the Homepage implementation.
- Verify existing assets are present by checking `public/assets/` directory.

### Phase 1: Foundation (Data, Translations, Icons, Hook)

**Step 1a: Extend Award Data Config**
- Modify `src/data/awards.ts`: Extend the `AwardCategory` type with optional fields: `prizeCount?: string`, `prizeValue?: string`, `prizeUnit?: string`, `fullDescriptionKey?: string`. Add prize data to each of the 6 existing award entries:
  - Top Talent: prizeCount "10", prizeUnit "Đơn vị", prizeValue "7.000.000 VNĐ cho mỗi giải thưởng"
  - Top Project: prizeCount "02", prizeUnit "Tập thể", prizeValue "15.000.000 VNĐ"
  - Top Project Leader: prizeCount "03", prizeUnit "Cá nhân", prizeValue "7.000.000 VNĐ"
  - Best Manager: prizeCount "01", prizeUnit "Cá nhân", prizeValue "10.000.000 VNĐ"
  - Signature 2025 - Creator: prizeCount "01", prizeUnit "", prizeValue "5.000.000 VNĐ (cá nhân), 8.000.000 VNĐ (tập thể)"
  - MVP: prizeCount "01", prizeUnit "", prizeValue "15.000.000 VNĐ"
- Add `fullDescriptionKey` to each entry referencing the awards-translations.ts keys for the detailed description paragraph.
- Backward-compatible: Homepage AwardCard only reads `titleKey`, `descriptionKey`, `thumbnail`, `slug` — the new optional fields do not break it.

**Step 1b: Awards Page Translations**
- Create `src/libs/i18n/awards-translations.ts`: Translation keys for all awards page text content in Vietnamese (default) and English. Includes:
  - Section title: "Hệ thống giải thưởng SAA 2025"
  - Section caption: "Sun* annual awards 2025"
  - Full descriptions for each of the 6 award categories (longer paragraphs than the Homepage short descriptions)
  - Prize info labels: "Số lượng giải thưởng:", "Giá trị giải thưởng:", "Chi tiết giải thưởng"
  - Sidebar navigation item labels
- Export a `getAwardsTranslation(locale, key)` function following the same pattern as `homepage-translations.ts`.

**Step 1c: New Icon Components**
- Create `src/components/icons/TargetIcon.tsx`: Inline SVG target/crosshair icon (24x24 viewBox), accepts `className` prop. Used in sidebar nav items and prize count rows.
- Create `src/components/icons/DiamondIcon.tsx`: Inline SVG diamond/gem icon (24x24 viewBox), accepts `className` prop. Used in prize value rows.
- Create `src/components/icons/LicenseIcon.tsx`: Inline SVG license/document icon (24x24 viewBox), accepts `className` prop. Used in prize details link rows.

**Step 1d: Custom Scrollspy Hook**
- Create `src/hooks/use-scrollspy.ts`: Custom hook that accepts an array of section `id` strings and returns the currently active `id`. Implementation:
  - Creates an `IntersectionObserver` with `threshold: 0.3` and `rootMargin: "-100px 0px -50% 0px"` to account for fixed header.
  - Observes all elements matching the provided `id` values.
  - Updates `activeId` state when a section enters the viewport.
  - Accepts an optional `enabled` boolean (default `true`) to allow disabling scrollspy temporarily (used during programmatic scroll from sidebar click).
  - Cleans up observer on unmount.
  - Returns `{ activeId, setActiveId }` for external control (sidebar click sets it directly).

### Phase 2: Core Page — US1 + US2 (Hero, Sidebar, Detail Cards, Page Assembly)

**Step 2a: AwardsHero Component**
- Create `src/components/awards/AwardsHero.tsx`: Simplified hero banner. Layers:
  - Background image: `hero-bg.png` via `next/image` with `priority`, `fill`, `object-cover`, `object-position: center top`.
  - Cover gradient overlay: `linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%)`.
  - Content container: "ROOT FURTHER" logo (`root-further-logo.png` via `next/image`, width 451px).
  - Height: 400px on desktop, 340px on tablet, auto (min-height 280px) on mobile.
  - Background image uses `aria-hidden="true"` (decorative).
- No countdown timer, no event info, no CTA buttons (per spec — simplified version of Homepage hero).

**Step 2b: PrizeInfo Component**
- Create `src/components/awards/PrizeInfo.tsx`: Displays prize information rows below the award description. Props: `prizeCount`, `prizeUnit`, `prizeValue`, `slug`, `locale`. Layout:
  - Row 1 — Prize count: TargetIcon (24x24, gold) + label "Số lượng giải thưởng:" (16px 500, white/70%) + value in gold pill badge (e.g., "02", background `rgba(255,234,158,0.15)`, padding 2px 10px, border-radius 4px) + unit text.
  - Row 2 — Prize value: DiamondIcon (24x24, gold) + label "Giá trị giải thưởng:" (16px 500, white/70%) + value text (20px 700, gold).
  - Row 3 — Prize details link: LicenseIcon (24x24, gold) + "Chi tiết giải thưởng" text (16px 600, gold) + right chevron arrow. Cursor pointer, hover underline.
  - Each row uses `aria-label` for screen reader context (e.g., `aria-label="Số lượng giải thưởng: 10 Đơn vị"`).
  - Container: flex-col, gap 12px, margin-top 16px.

**Step 2c: AwardDetailCard Component**
- Create `src/components/awards/AwardDetailCard.tsx`: Individual award detail card. Props: award data object (from extended `AwardCategory`), locale. Layout:
  - Horizontal flex layout on desktop (flex-row, gap 40px), vertical on mobile (flex-col, gap 24px).
  - Image area (left): 336x336px container with circular glow background (`radial-gradient(circle, rgba(255,234,158,0.15) 0%, transparent 70%)`, blur 20px) and award icon image (280x280, `next/image`, lazy loading, `object-fit: contain`).
  - Content area (right): flex-1, flex-col, gap 20px, padding-top 20px.
    - Award title: `<h3>` element, 24px bold white (Montserrat).
    - Award description: 16px regular, white/70% opacity, full paragraph (uses `fullDescriptionKey` translation).
    - PrizeInfo component with prize count, unit, and value data.
  - Semantic `<section>` element with `id` attribute matching the award `slug` for hash anchor navigation.
  - `scroll-margin-top: 100px` to account for fixed header offset when scrolling to anchor.
  - Card separator: 1px line, `rgba(255,234,158,0.15)`, between cards (rendered by parent, not the card itself).

**Step 2d: AwardsSidebar Component**
- Create `src/components/awards/AwardsSidebar.tsx` (`'use client'`): Sticky sidebar navigation with scrollspy. Props: award categories array, locale. Implementation:
  - Uses `useScrollspy` hook with the 6 award section `id` values.
  - Desktop layout: sticky sidebar (width 240px, `position: sticky`, `top: 100px`, `align-self: flex-start`), flex-col, gap 8px.
  - Each nav item: flex row with TargetIcon (20x20) + text label, padding 12px 16px, border-left 3px (transparent for normal, gold for active), border-radius 0 8px 8px 0, transition 200ms ease.
  - States: Normal (text white/70%, weight 600), Hover (text white, bg white/5%), Active (text gold, weight 700, border-left gold, bg gold/8%).
  - Click handler: Sets `activeId` directly, disables scrollspy temporarily (`isScrollingFromClick` flag), calls `document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth', block: 'start' })`, re-enables scrollspy after ~800ms timeout.
  - Mobile layout (< 640px): Sidebar hidden, replaced by horizontal scrollable tab bar. Sticky at `top: 80px`, z-index 10, bg `#00101A`, border-bottom gold/15%. Tab items: padding 8px 16px, white-space nowrap, border-radius 20px, font-size 14px. Active tab: bg gold/15%, text gold, weight 700.
  - Tablet layout (640-1024px): Same as desktop but width 200px.
  - `role="navigation"`, `aria-label="Award categories navigation"`. Active item: `aria-current="true"`.
  - Deep-link hash anchor: `useEffect` on mount reads `window.location.hash`, if valid slug found, sets `activeId` and scrolls to element after `requestAnimationFrame` delay.

**Step 2e: Awards Information Page**
- Create `src/app/awards-information/page.tsx`: Server Component page route. Layout:
  - `<AppHeader activePath="/awards-information" />` — header with "Awards Information" nav link in active state.
  - `<AwardsHero />` — simplified hero banner.
  - Awards content section (padding 0 144px desktop, 0 48px tablet, 0 16px mobile):
    - Section title block: "Sun* annual awards 2025" caption (16px 600, white/50%, uppercase, letter-spacing 2px) + gold divider (80x2px) + "Hệ thống giải thưởng SAA 2025" title (40px 700, gold). Gap 16px between elements, margin-bottom 48px.
    - Two-column layout (flex-row, gap 48px desktop, 32px tablet):
      - Left: `<AwardsSidebar />` with award categories data.
      - Right: Content area with 6 `<AwardDetailCard />` components, separated by 1px gold/15% dividers. Cards rendered by mapping over `awardCategories` array from `src/data/awards.ts`.
  - `<KudosSection />` — reused from Homepage.
  - `<WidgetButton />` — reused from Homepage.
  - `<AppFooter />` — reused from Homepage.
- Import award data from `src/data/awards.ts` and translations from `src/libs/i18n/awards-translations.ts`.

### Phase 3: Deep Link Hash Anchor Support — US3

**Step 3a: Hash Anchor Scrolling**
- Already integrated in AwardsSidebar component (Phase 2, Step 2d). The `useEffect` on mount handles `window.location.hash`:
  1. Read hash from `window.location.hash` (e.g., `#top-project`).
  2. Remove `#` prefix to get the slug.
  3. Validate slug against known award `id` values.
  4. If valid: set `activeId` to the slug, use `requestAnimationFrame` to wait for DOM ready, then call `document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth', block: 'start' })`.
  5. If invalid or missing: default to top of page with "Top Talent" as active.
  6. After scroll completes, enable normal scrollspy behavior.

**Step 3b: Verify Homepage Deep Links**
- Verify that the existing Homepage `AwardCard` component's "Chi tiết" links use the correct `href` format: `/awards-information#${slug}`. The slugs are: `top-talent`, `top-project`, `top-project-leader`, `best-manager`, `signature-2025-creator`, `mvp`. These must match the `id` attributes on the `AwardDetailCard` `<section>` elements.

### Phase 4: Responsive + Polish — US4

**Step 4a: Responsive Layout**
- Apply responsive breakpoints to all new components per design-style.md responsive table:
  - **AwardsHero**: height 400px desktop, 340px tablet, auto/min-280px mobile. Padding adjusts (160px 144px 60px desktop, 140px 48px 48px tablet, 120px 16px 40px mobile). Root Further Logo: 451px desktop, 350px tablet, max-280px mobile.
  - **Section Title**: font-size 40px desktop, 32px tablet, 28px mobile. Padding follows page padding (144px/48px/16px).
  - **AwardsSidebar**: 240px sticky desktop, 200px sticky tablet, horizontal tab bar mobile (hidden sidebar, show tab bar).
  - **Two-Column Layout**: flex-row gap-48 desktop, flex-row gap-32 tablet, flex-col mobile.
  - **AwardDetailCard**: flex-row gap-40 desktop, flex-row gap-32 tablet, flex-col gap-24 mobile. Image: 336x336 desktop, 260x260 tablet, 100%/max-280px/aspect-1 mobile (centered). Title: 24px desktop, 22px tablet, 20px mobile.
  - **KudosSection**: margin 0 144px desktop, 0 48px tablet, 0 16px mobile.
  - **Widget Button**: 105x64 desktop/tablet, 80x52 mobile (bottom 16px right 16px).

**Step 4b: Accessibility**
- Sidebar nav: `<nav role="navigation" aria-label="Award categories navigation">`.
- Sidebar items: `<a>` elements (or `<button>`) with `aria-current="true"` for the active item.
- Award detail cards: semantic `<section>` elements with `id` attributes. Titles: `<h3>` heading hierarchy (page title is effectively `<h1>`, section title is `<h2>`, card titles are `<h3>`).
- Prize count and prize value rows: `aria-label` with full descriptive text (e.g., `aria-label="Số lượng giải thưởng: 10 Đơn vị"`).
- Hero background image: `aria-hidden="true"` (decorative).
- Header nav: `aria-current="page"` on "Awards Information" link (handled by AppHeader `activePath` prop).
- All interactive elements (sidebar items, prize details link): visible focus indicators (outline or ring on `:focus-visible`).
- Tab order: Header nav -> Sidebar items -> Award card content -> Kudos section -> Footer links.
- Scrollspy must not interfere with keyboard navigation focus management.

**Step 4c: Animations & Transitions**
- Sidebar active state transition: 200ms ease (color, background, border-left).
- Sidebar item hover: 200ms ease (color, background).
- Smooth scroll behavior: `scrollIntoView({ behavior: 'smooth', block: 'start' })` for sidebar click navigation.
- Prize details link hover: text underline transition.

**Step 4d: Performance Optimization**
- Hero background image: `priority` loading via `next/image`, responsive `sizes` attribute.
- Award card images: lazy-loaded (`loading="lazy"`) as they are below the fold.
- Award images: proper `width`/`height` attributes to prevent CLS.
- Target LCP < 2.5s: hero image is the LCP element — `priority` loading ensures fast paint.
- CLS < 0.1: explicit dimensions on all images, `scroll-margin-top` on card sections.
- IntersectionObserver: lightweight native API, no performance overhead.

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Scrollspy conflicts with programmatic scroll from sidebar click | Medium | Medium | `isScrollingFromClick` flag disables scrollspy during smooth scroll; re-enable after ~800ms timeout or `scrollend` event |
| Deep-link hash scroll fires before DOM elements render | Medium | Medium | Use `requestAnimationFrame` delay; fallback to `setTimeout(100ms)` if element not found on first attempt |
| Extending AwardCategory type breaks Homepage AwardCard | Low | High | New fields are optional (`?` suffix); Homepage AwardCard only reads existing fields; verify with existing tests |
| Mobile horizontal tab bar overflow on small screens | Low | Medium | `overflow-x: auto` with `white-space: nowrap` ensures horizontal scrolling; test at 320px width |
| Sidebar sticky positioning breaks with dynamic content height | Low | Low | `align-self: flex-start` ensures sidebar sticks to top of its flex container; `top: 100px` accounts for fixed header |
| Award image glow effect performance on low-end devices | Low | Low | CSS `radial-gradient` + `blur(20px)` is GPU-accelerated; can simplify to solid color fallback if needed |
| Cloudflare Workers compatibility | Low | Medium | Page is primarily static/client-side; no server-only APIs used. IntersectionObserver is browser-only (client component). Test with `yarn preview` early |
| Translation file growing too large | Low | Low | Separate `awards-translations.ts` keeps translations modular; does not bloat existing `homepage-translations.ts` |

### Estimated Complexity

- **Frontend**: Medium — Simplified hero (reuse existing background), sidebar with scrollspy (main complexity), 6 detail cards (data-driven), hash anchor navigation, responsive layout
- **Backend**: None — fully static/client-side content, no new API endpoints, auth handled by existing middleware
- **Testing**: Medium — Component rendering tests, scrollspy hook logic tests, deep-link navigation tests, responsive layout verification

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: AwardsSidebar scrollspy <-> AwardDetailCard scroll positions, hash anchor navigation <-> sidebar active state, AppHeader `activePath` <-> "Awards Information" active styling
- [x] **External dependencies**: `useScrollspy` hook integration in AwardsSidebar, `next/image` for award images, `next/link` for navigation
- [ ] **Data layer**: N/A — no direct DB operations (award data is static config)
- [x] **User workflows**: View all award details, navigate via sidebar, arrive via deep link from Homepage, responsive layout adaptation

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI <-> Logic | Yes | Scrollspy updates sidebar active state, sidebar click triggers smooth scroll, hash anchor sets initial active state |
| Service <-> Service | No | N/A — no server-side services |
| App <-> External API | No | N/A — no external API calls |
| App <-> Data Layer | No | N/A — static config |
| Cross-platform | Yes | Responsive layout at 320px, 768px, 1024px, 1440px; sidebar vs. tab bar behavior |

### Test Environment

- **Environment type**: Local (Vitest + jsdom)
- **Test data strategy**: Static award config imported directly, mock IntersectionObserver for scrollspy tests
- **Isolation approach**: Fresh state per test, mock reset between tests

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| IntersectionObserver | Mock (vi.fn()) | jsdom does not support IntersectionObserver; mock to control entry/exit callbacks |
| window.location.hash | Mock/set directly | Control hash anchor for deep-link navigation tests |
| scrollIntoView | Mock (vi.fn()) | jsdom does not support smooth scrolling; verify it is called with correct arguments |
| next/navigation | Mock (useRouter, usePathname) | Standard Next.js test pattern for navigation verification |
| next/image | Pass-through | No need to mock image optimization |
| next/link | Pass-through (or mock for href verification) | Verify navigation targets |
| getAwardsTranslation | Import directly | Static function, no side effects |

### Test Scenarios Outline

1. **Happy Path**
   - [ ] Awards Information page renders all sections (header, hero, section title, sidebar, 6 award cards, kudos, footer)
   - [ ] AppHeader shows "Awards Information" nav link in active state (gold text, underline)
   - [ ] AwardsHero displays "ROOT FURTHER" logo without countdown or CTAs
   - [ ] Section title displays "Sun* annual awards 2025" caption and "Hệ thống giải thưởng SAA 2025" gold title
   - [ ] AwardsSidebar renders 6 navigation items with correct labels
   - [ ] Each AwardDetailCard renders award image, title, description, prize count, and prize value
   - [ ] Top Talent card shows "Số lượng giải thưởng: 10 Đơn vị" and "Giá trị giải thưởng: 7.000.000 VNĐ cho mỗi giải thưởng"
   - [ ] Clicking sidebar item calls scrollIntoView on the correct element
   - [ ] Sidebar active state updates when scrollspy detects a new section
   - [ ] Deep link `/awards-information#top-project` scrolls to Top Project card

2. **Error Handling**
   - [ ] Invalid hash anchor (e.g., `#nonexistent`) defaults to top of page, first sidebar item active
   - [ ] Missing hash (no anchor) renders page at top with normal scrollspy behavior
   - [ ] Award card with missing image shows fallback/placeholder

3. **Edge Cases**
   - [ ] All 6 award cards have correct `id` attributes matching their slugs
   - [ ] `scroll-margin-top` correctly offsets for fixed header on hash navigation
   - [ ] Sidebar scrollspy does not fire during programmatic scroll (isScrollingFromClick flag)
   - [ ] Rapid scrolling through multiple cards settles on correct active sidebar item
   - [ ] Page renders correctly at 320px, 768px, 1024px, 1440px widths
   - [ ] Mobile: sidebar hidden, horizontal tab bar visible and scrollable
   - [ ] Keyboard navigation: Tab through sidebar items -> award card content
   - [ ] All sidebar items have visible focus indicators
   - [ ] Vietnamese text renders with proper Unicode diacritics (Hệ thống, Số lượng, Giá trị, Đơn vị, Cá nhân, Tập thể)

### Tooling & Framework

- **Test framework**: Vitest + React Testing Library
- **Supporting tools**: @testing-library/jest-dom for assertions, `vi.mock()` for IntersectionObserver/router mocking
- **CI integration**: `yarn test:run` in pre-merge checks

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| AwardDetailCard (rendering, prize info, image, id) | 90%+ | High |
| AwardsSidebar (rendering, active state, click handler) | 90%+ | High |
| PrizeInfo (rendering, icons, labels, values) | 90%+ | High |
| useScrollspy hook (observer setup, active tracking, enable/disable) | 85%+ | High |
| AwardsHero (rendering, no countdown, no CTAs) | 85%+ | Medium |
| Awards page assembly (all sections present) | 80%+ | Medium |
| Awards translations (key coverage) | 80%+ | Medium |
| Responsive layout | Visual regression | Low |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved
- [x] `design-style.md` complete with all visual specs
- [x] Homepage SAA implemented (AppHeader, AppFooter, KudosSection, WidgetButton, AwardCard available)
- [x] Award data config exists (`src/data/awards.ts`) — needs extension with prize fields
- [x] Homepage translations exist (`src/libs/i18n/homepage-translations.ts`)
- [x] All image assets exist in `public/assets/` (hero-bg, root-further-logo, award-*.png, kudos-bg, kudos-logo)
- [x] Design tokens already in `globals.css`
- [x] Montserrat weights 400/500/600/700 + italic already loaded
- [x] Middleware auth already covers `/awards-information` route (catch-all matcher)

### External Dependencies

- **Figma**: All image assets already exported and available — no new exports needed
- **Design team**: Confirm "Chi tiết giải thưởng" link target per award card (deep link to a further detail page or modal — currently renders as a clickable row within the card)
- **Design team**: Confirm mobile hamburger menu behavior for header (or simplified header — handled by existing AppHeader responsive behavior)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order (Phase 0 -> 1 -> 2 -> 3 -> 4)

---

## Notes

- The existing `AppHeader`, `AppFooter`, `KudosSection`, and `WidgetButton` components are **reused directly** with no modifications. `AppHeader` already accepts an `activePath` prop — pass `"/awards-information"` to highlight the correct nav link.
- The existing `AwardCategory` type in `src/data/awards.ts` is **extended backward-compatibly** with optional fields (`prizeCount?`, `prizeValue?`, `prizeUnit?`, `fullDescriptionKey?`). The Homepage `AwardCard` component does not read these fields, so it continues to work unchanged.
- The scrollspy hook uses **native `IntersectionObserver` API** — no external library needed. The hook is generic and reusable for other pages that may need scrollspy behavior in the future.
- The `isScrollingFromClick` flag is critical to prevent the scrollspy from "fighting" with programmatic scrolls triggered by sidebar clicks. Without it, the scrollspy would detect intermediate sections during the smooth scroll animation and rapidly change the active item. The flag is set `true` on click, and reset to `false` after ~800ms (typical smooth scroll duration).
- **Deep-link hash anchors** are the bridge between the Homepage and the Awards System page. The Homepage `AwardCard` "Chi tiết" links already use `/awards-information#${slug}` format. The award detail card `<section>` elements must use matching `id` attributes. The 6 valid slugs are: `top-talent`, `top-project`, `top-project-leader`, `best-manager`, `signature-2025-creator`, `mvp`.
- **SVG icons** (TargetIcon, DiamondIcon, LicenseIcon) are implemented as **inline SVG React components** — the SVG markup is embedded directly in the `.tsx` files. They are NOT served from `public/assets/`.
- The sidebar becomes a **horizontal scrollable tab bar** on mobile (< 640px). This is a different visual treatment from the desktop sticky sidebar but maintains the same scrollspy functionality. The tab bar is sticky at `top: 80px` to stay visible below the fixed header.
- The hero section on this page is a **simplified version** of the Homepage hero — same "ROOT FURTHER" branding and artwork background, but **without** the countdown timer, event info, or CTA buttons. It is a separate component (`AwardsHero`) rather than a variant of the Homepage `HeroSection`, keeping the two independent.
- The `KudosSection` component from `src/components/homepage/KudosSection.tsx` is reused as-is. If more pages need it in the future, consider moving it to `src/components/shared/`.
- Vietnamese text content MUST use proper Unicode diacritics throughout: "Hệ thống giải thưởng" (Awards System), "Số lượng giải thưởng" (Prize count), "Giá trị giải thưởng" (Prize value), "Đơn vị" (Unit), "Cá nhân" (Individual), "Tập thể" (Team/Group).
- The copyright text in the footer is "Bản quyền thuộc về Sun* © 2025" — reused from AppFooter, no changes needed.
- The middleware auth check at `middleware.ts` already covers `/awards-information` via the catch-all matcher pattern `/((?!_next/static|_next/image|favicon.ico|...).*)`  — no middleware changes needed.
