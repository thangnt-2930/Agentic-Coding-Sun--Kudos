# Feature Specification: Hệ thống giải (Awards System)

**Frame ID**: `313:8436`
**Frame Name**: `Hệ thống giải`
**Screen ID**: `zFYDgyj_pD`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-04-10
**Status**: Draft

---

## Overview

The Awards System page (`/awards-information`) is a detailed breakdown of all 6 award categories for Sun Annual Awards 2025. It presents a hero banner with the "ROOT FURTHER" branding (decorative only, without countdown or CTA buttons), a section title in gold, and a two-column layout with a sticky sidebar navigation on the left and vertically stacked award detail cards on the right. Each award card displays the award image, title, description, prize count, and prize value. The sidebar uses scrollspy (IntersectionObserver) to highlight the active award as the user scrolls, and clicking a sidebar item smooth-scrolls to the corresponding card. The page also supports deep-link navigation via URL hash anchors (e.g., `#top-talent`) from the Homepage award card "Chi tiết" links. The page reuses AppHeader, AppFooter, and KudosSection components from the Homepage.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Awards System (Priority: P1)

An authenticated user visits the Awards System page and sees the hero banner, section title, and all 6 award detail cards with descriptions, prize counts, and prize values.

**Why this priority**: This is the core purpose of the page -- displaying complete award information for all categories.

**Independent Test**: Navigate to `/awards-information` as an authenticated user and verify all sections render correctly with the correct award data.

**Acceptance Scenarios**:

1. **Given** the user is authenticated, **When** they navigate to `/awards-information`, **Then** they see the full page with Header (Awards Information active), Key Visual hero, section title, sidebar navigation, 6 award detail cards, Kudos section, and Footer.
2. **Given** the user is not authenticated, **When** they attempt to access `/awards-information`, **Then** they are redirected to the Login page.
3. **Given** the page loads, **When** the hero section renders, **Then** the "ROOT FURTHER" branding and artwork background are visible without countdown timer or CTA buttons.
4. **Given** the section title area renders, **When** the user views it, **Then** they see "Sun* annual awards 2025" as a caption and "Hệ thống giải thưởng SAA 2025" as the main title in gold.
5. **Given** the awards section loads, **When** the user scrolls through the right column, **Then** they see 6 award detail cards (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP), each with an award image (336x336), title, description paragraph, prize count with icon, and prize value with icon.
6. **Given** the D.1 Top Talent card, **When** the user views it, **Then** it shows "Số lượng giải thưởng: 10 Đơn vị" and "Giá trị giải thưởng: 7.000.000 VNĐ cho mỗi giải thưởng".
7. **Given** the D.2 Top Project card, **When** the user views it, **Then** it shows "Số lượng: 02 Tập thể" and "Giá trị: 15.000.000 VNĐ".
8. **Given** the D.3 Top Project Leader card, **When** the user views it, **Then** it shows "Số lượng: 03 Cá nhân" and "Giá trị: 7.000.000 VNĐ".
9. **Given** the D.4 Best Manager card, **When** the user views it, **Then** it shows "Số lượng: 01 Cá nhân" and "Giá trị: 10.000.000 VNĐ".
10. **Given** the D.5 Signature 2025 - Creator card, **When** the user views it, **Then** it shows "Số lượng: 01" and "Giá trị: 5.000.000 VNĐ (cá nhân), 8.000.000 VNĐ (tập thể)".
11. **Given** the D.6 MVP card, **When** the user views it, **Then** it shows "Số lượng: 01" and "Giá trị: 15.000.000 VNĐ".

---

### User Story 2 - Navigate via Sidebar (Priority: P1)

A user uses the sticky sidebar navigation to jump between award categories and sees the active state update as they scroll.

**Why this priority**: The sidebar is the primary in-page navigation mechanism, essential for usability given the page length.

**Independent Test**: Click each sidebar item and verify smooth scroll to the corresponding card; scroll manually and verify the sidebar active state updates via scrollspy.

**Acceptance Scenarios**:

1. **Given** the user is on the Awards System page, **When** the sidebar renders, **Then** it displays 6 navigation items: Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025, MVP -- each with a target icon and text label.
2. **Given** the sidebar is visible, **When** the first award card (Top Talent) is in the viewport, **Then** the "Top Talent" sidebar item is in the active state (gold text with underline).
3. **Given** the user clicks "Top Project" in the sidebar, **When** the click is registered, **Then** the page smooth-scrolls to the D.2 Top Project award card and the sidebar updates "Top Project" to the active state.
4. **Given** the user clicks "MVP" in the sidebar, **When** the click is registered, **Then** the page smooth-scrolls to the D.6 MVP award card and the sidebar updates "MVP" to the active state.
5. **Given** the user manually scrolls down past the Top Talent card into the Top Project card, **When** the Top Project card enters the viewport threshold, **Then** the scrollspy automatically updates the sidebar active item from "Top Talent" to "Top Project".
6. **Given** the user scrolls through multiple cards rapidly, **When** they stop on Best Manager, **Then** the sidebar shows "Best Manager" as the active item.
7. **Given** a desktop viewport, **When** the user scrolls past the section title, **Then** the sidebar becomes sticky and remains visible in the left column while the user scrolls through award cards.

---

### User Story 3 - Deep Link to Award (Priority: P2)

A user arrives at the Awards System page via a URL hash anchor from the Homepage award card "Chi tiết" links and is automatically scrolled to the corresponding award card.

**Why this priority**: Provides seamless cross-page navigation from the Homepage but is not the sole way to access award details.

**Independent Test**: Navigate to `/awards-information#top-project` and verify the page scrolls to the Top Project card with the sidebar showing the correct active state.

**Acceptance Scenarios**:

1. **Given** the user clicks "Chi tiết" on the Top Talent card on the Homepage, **When** the page loads at `/awards-information#top-talent`, **Then** the page scrolls to the D.1 Top Talent card and the sidebar shows "Top Talent" as active.
2. **Given** the user clicks "Chi tiết" on the MVP card on the Homepage, **When** the page loads at `/awards-information#mvp`, **Then** the page scrolls to the D.6 MVP card and the sidebar shows "MVP" as active.
3. **Given** the user arrives with an invalid hash (e.g., `#nonexistent`), **When** the page loads, **Then** the page renders at the top with the first sidebar item (Top Talent) as active.
4. **Given** the user arrives without a hash (e.g., `/awards-information`), **When** the page loads, **Then** the page renders at the top with normal scrollspy behavior.
5. **Given** the user arrives via deep link and the page finishes scrolling, **When** they subsequently scroll manually, **Then** the scrollspy resumes normal operation and updates the sidebar active state accordingly.

---

### User Story 4 - Responsive Layout (Priority: P3)

A user accesses the Awards System page from a mobile or tablet device and the layout adapts correctly.

**Why this priority**: Responsive design is important for accessibility but the desktop two-column layout is the primary target.

**Independent Test**: Open the page at 320px, 768px, and 1440px widths and verify layout adapts correctly for each viewport.

**Acceptance Scenarios**:

1. **Given** the user is on a desktop (>= 1024px), **When** they view the awards section, **Then** the layout shows a two-column design with sticky sidebar on the left and award cards on the right.
2. **Given** the user is on a tablet (640-1024px), **When** they view the awards section, **Then** the sidebar collapses into a horizontal scrollable navigation bar above the award cards, or into a collapsible menu.
3. **Given** the user is on a mobile (< 640px), **When** they view the page, **Then** the sidebar is hidden or collapses into a horizontal tab bar / dropdown, award cards stack full-width, and the hero section scales down with reduced padding.
4. **Given** any viewport, **When** the user scrolls, **Then** the header remains fixed at the top.

---

### Edge Cases

- What happens when the user's session expires while on the page? Redirect to the Login page on the next navigation attempt or API call.
- What happens when award data fails to load from the config? Display a fallback error state or empty placeholder in the awards section with a retry option.
- What happens when the URL hash references a valid slug but the corresponding section has not yet rendered (slow load)? Wait for the target element to exist in the DOM before scrolling.
- What happens on extremely narrow viewports (< 320px)? Maintain minimum content widths and allow vertical stacking with appropriate padding.
- What happens when a user resizes the browser from mobile to desktop? The sidebar should transition from collapsed/horizontal to sticky vertical layout.
- What happens when JavaScript is disabled? The page should still render all award cards in a single-column layout; sidebar clicks degrade to standard anchor navigation.
- What happens when award images fail to load? Display a placeholder image or the award background with a fallback icon.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| Header | (reused) | Fixed navigation bar — same AppHeader as Homepage | "Awards Information" nav link in active/selected state |
| 3_Keyvisual | 313:8437 | Hero banner with "ROOT FURTHER" branding and artwork background | Decorative only, no countdown or CTA buttons |
| A_Title | 313:8453 | Section header: "Sun* annual awards 2025" caption + "Hệ thống giải thưởng SAA 2025" gold title | Static text |
| B_Hệ thống giải thưởng | 313:8458 | Two-column layout container (sidebar + award cards) | Layout wrapper |
| C_Menu list | 313:8459 | Sticky sidebar navigation with 6 items | Click scrolls to card, scrollspy updates active |
| C.1 Top Talent | 313:8460 | Sidebar nav item: target icon + "Top Talent" label | Click scrolls to D.1, active state: gold + underline |
| C.2 Top Project | 313:8461 | Sidebar nav item: target icon + "Top Project" label | Click scrolls to D.2 |
| C.3 Top Project Leader | 313:8462 | Sidebar nav item: target icon + "Top Project Leader" label | Click scrolls to D.3 |
| C.4 Best Manager | 313:8463 | Sidebar nav item: target icon + "Best Manager" label | Click scrolls to D.4 |
| C.5 Signature 2025 | 313:8464 | Sidebar nav item: target icon + "Signature 2025" label | Click scrolls to D.5 |
| C.6 MVP | 313:8465 | Sidebar nav item: target icon + "MVP" label | Click scrolls to D.6 |
| D.1 Top Talent | 313:8467 | Award detail card: image (336x336), title, description, prize count ("10 Đơn vị"), prize value ("7.000.000 VNĐ") | Scroll target for sidebar C.1 and hash `#top-talent` |
| D.2 Top Project | 313:8468 | Award detail card: prize count ("02 Tập thể"), prize value ("15.000.000 VNĐ") | Scroll target for C.2 and hash `#top-project` |
| D.3 Top Project Leader | 313:8469 | Award detail card: prize count ("03 Cá nhân"), prize value ("7.000.000 VNĐ") | Scroll target for C.3 and hash `#top-project-leader` |
| D.4 Best Manager | 313:8470 | Award detail card: prize count ("01 Cá nhân"), prize value ("10.000.000 VNĐ") | Scroll target for C.4 and hash `#best-manager` |
| D.5 Signature 2025 - Creator | 313:8471 | Award detail card: prize count ("01"), prize value ("5.000.000 VNĐ (cá nhân), 8.000.000 VNĐ (tập thể)") | Scroll target for C.5 and hash `#signature-2025-creator` |
| D.6 MVP | 313:8510 | Award detail card: prize count ("01"), prize value ("15.000.000 VNĐ") | Scroll target for C.6 and hash `#mvp` |
| D1_Sunkudos | 335:12023 | Sun* Kudos promotion block (reuse KudosSection from Homepage) | "Chi tiết" button navigates to Sun* Kudos page |
| Footer | (reused) | Footer — same AppFooter as Homepage | "Awards Information" link in active state |

### Navigation Flow

- **From**: Homepage (via header nav "Awards Information" link) / Homepage award card "Chi tiết" links (with hash anchor) / Direct URL access
- **To**: Homepage (via header nav "About SAA 2025" link or logo click) / Sun* Kudos page (via header nav or Kudos "Chi tiết" button) / In-page scroll to award cards (via sidebar clicks or hash anchors)
- **Triggers**: Header nav clicks, sidebar nav clicks, hash anchor on page load, scrollspy on manual scroll

### Visual Requirements

- **Background**: Dark (#00101A) consistent with Homepage
- **Responsive breakpoints**: Mobile (< 640px), Tablet (640-1024px), Desktop (>= 1024px)
- **Two-column layout**: Left sidebar (~250px fixed width) + right content column (flexible) on desktop; single-column on mobile/tablet
- **Sidebar**: Sticky positioning (`position: sticky`), offset below header (top: 80px), gold active state with underline, hover highlight effect
- **Award cards**: Stacked vertically with consistent spacing, each card contains image with glow effect, title, description, prize count icon + text, prize value icon + text
- **Award images**: 336x336px with glow/gradient overlay effect
- **Animations/Transitions**:
  - Smooth scroll behavior (`scroll-behavior: smooth` or `scrollIntoView({ behavior: 'smooth' })`)
  - Sidebar active state transition (150ms ease-in-out)
  - Sidebar item hover highlight (150ms ease-in-out)
- **Accessibility**:
  - WCAG 2.1 AA compliant contrast ratios for all text elements
  - Header nav: `aria-current="page"` on "Awards Information" link
  - Sidebar nav: `role="navigation"`, `aria-label="Award categories navigation"`
  - Sidebar items: `role="link"` or `<a>` elements with `aria-current="true"` for the active item
  - Award detail cards: semantic `<section>` or `<article>` elements with `id` attributes matching hash anchors
  - Award card titles: proper heading hierarchy (`<h2>` or `<h3>`)
  - Prize count and prize value: use descriptive `aria-label` (e.g., `aria-label="Số lượng giải thưởng: 10 Đơn vị"`)
  - Hero background images: `aria-hidden="true"` (decorative)
  - Tab order: Header nav -> Sidebar items -> Award card content -> Kudos section -> Footer links
  - All interactive elements MUST have visible focus indicators
  - Scrollspy should not interfere with keyboard navigation focus management
- **Detailed visual specs**: See `design-style.md` for complete color tokens, typography, spacing, and component styles

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display the Awards System page with all sections (Header, Key Visual, Title, Sidebar, 6 Award Cards, Kudos, Footer) to authenticated users.
- **FR-002**: System MUST protect the `/awards-information` route with authentication middleware, redirecting unauthenticated users to Login.
- **FR-003**: System MUST display a hero banner with "ROOT FURTHER" branding and artwork background, without countdown timer or CTA buttons.
- **FR-004**: System MUST display the section header with "Sun* annual awards 2025" caption and "Hệ thống giải thưởng SAA 2025" main title in gold.
- **FR-005**: System MUST display a two-column layout on desktop with a sticky sidebar navigation on the left and vertically stacked award detail cards on the right.
- **FR-006**: Sidebar MUST display 6 navigation items (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025, MVP) each with a target icon and text label.
- **FR-007**: Clicking a sidebar item MUST smooth-scroll the page to the corresponding award detail card.
- **FR-008**: Sidebar MUST implement scrollspy behavior using IntersectionObserver to automatically update the active item as the user scrolls through award cards.
- **FR-009**: Each award detail card MUST display: award image (336x336 with glow effect), title, description paragraph, prize count with icon, and prize value with icon.
- **FR-010**: Award detail card content MUST match the following data:
  - D.1 Top Talent: 10 Đơn vị, 7.000.000 VNĐ cho mỗi giải thưởng
  - D.2 Top Project: 02 Tập thể, 15.000.000 VNĐ
  - D.3 Top Project Leader: 03 Cá nhân, 7.000.000 VNĐ
  - D.4 Best Manager: 01 Cá nhân, 10.000.000 VNĐ
  - D.5 Signature 2025 - Creator: 01, 5.000.000 VNĐ (cá nhân) / 8.000.000 VNĐ (tập thể)
  - D.6 MVP: 01, 15.000.000 VNĐ
- **FR-011**: Each award card MUST have an `id` attribute matching its slug (e.g., `id="top-talent"`) for hash anchor navigation.
- **FR-012**: System MUST support deep-link navigation via URL hash anchors (`#top-talent`, `#top-project`, `#top-project-leader`, `#best-manager`, `#signature-2025-creator`, `#mvp`), scrolling to the target card on page load.
- **FR-013**: Header MUST show "Awards Information" navigation link in the active/selected state (gold text with underline).
- **FR-014**: System MUST display the Sun* Kudos promotion block (reuse KudosSection component from Homepage).
- **FR-015**: Footer MUST show "Awards Information" link in the active state.
- **FR-016**: All Vietnamese text MUST use proper Unicode diacritics (e.g., "Hệ thống giải thưởng", "Số lượng", "Giá trị", "Đơn vị", "Cá nhân", "Tập thể").

### Technical Requirements

- **TR-001**: Page MUST be a protected route, using Next.js middleware to verify Supabase Auth session. Route: `/awards-information`.
- **TR-002**: Header MUST reuse the `AppHeader` component (`src/components/shared/AppHeader.tsx`) with `activePath="/awards-information"`.
- **TR-003**: Footer MUST reuse the `AppFooter` component (`src/components/shared/AppFooter.tsx`).
- **TR-004**: Kudos section MUST reuse the `KudosSection` component (`src/components/homepage/KudosSection.tsx`).
- **TR-005**: Award data MUST be driven from the existing configuration file (`src/data/awards.ts`), extended with additional fields: `prizeCount`, `prizeValue`, `prizeUnit`, and `fullDescription`.
- **TR-006**: The existing `AwardCategory` type in `src/data/awards.ts` MUST be extended (or a new `AwardDetail` type created) to include: `prizeCount: string`, `prizeValue: string`, `prizeUnit: string`, `fullDescriptionKey: string`.
- **TR-007**: Sidebar scrollspy MUST use `IntersectionObserver` API to detect which award card is currently in the viewport and update the active sidebar item accordingly.
- **TR-008**: Sidebar MUST use CSS `position: sticky` with `top` offset accounting for the fixed header height (80px).
- **TR-009**: Deep-link hash anchor scrolling MUST execute after the page has fully rendered (use `useEffect` with `window.location.hash` check).
- **TR-010**: Background artwork and award images MUST use `next/image` with appropriate loading strategy (hero: `priority`, award images: `lazy`).
- **TR-011**: Page MUST achieve LCP < 2.5s by optimizing hero images and lazy-loading below-fold content.
- **TR-012**: All server-side code MUST be compatible with Cloudflare Workers runtime (no Node.js-only APIs).
- **TR-013**: Fonts (Montserrat, Montserrat Alternates) MUST be loaded optimally via `next/font` or preload.
- **TR-014**: Smooth scroll behavior MUST use `scrollIntoView({ behavior: 'smooth', block: 'start' })` or equivalent for sidebar click navigation.

### Key Entities *(if feature involves data)*

- **User Session**: Supabase Auth session containing user ID, email, access token, refresh token. Checked by middleware.
- **Award Detail**: Extended from `AwardCategory` with additional fields:
  ```
  {
    id: string,
    slug: string,
    titleKey: string,
    descriptionKey: string,
    fullDescriptionKey: string,
    thumbnail: string,
    prizeCount: string,
    prizeValue: string,
    prizeUnit: string
  }
  ```
  6 predefined categories: Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP.
- **Language Preference**: User's selected language, stored in cookie (`locale`).

---

## State Management

### Local Component State
- **activeAwardId**: String — The `id` of the currently active award in the sidebar, updated by scrollspy or sidebar click. Default: `"top-talent"` (first item).
- **isScrollingFromClick**: Boolean — Flag to temporarily disable scrollspy updates while a programmatic smooth scroll (from sidebar click) is in progress, preventing conflicting active state updates.

### Global/Server State
- **session**: Supabase Auth session — Checked server-side by middleware. If absent, redirect to Login.
- **locale**: String — Current language preference, stored in cookie. Read by middleware for i18n.

### Loading & Error States
- **Page loading**: Server-side session check happens in middleware before page render. The page shell (Header, hero, sidebar) renders immediately; award cards below the fold can lazy-load images.
- **Image loading**: Hero background uses `priority` loading. Award card images use `lazy` loading with a blur-up placeholder or low-quality fallback.
- **Hash scroll loading**: If the page loads with a hash anchor, the scroll-to-target executes after the DOM is ready. A brief delay may be needed to ensure all card elements have rendered before scrolling.
- **Error state**: If award configuration data is malformed or missing, display a generic error message in place of the awards section.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| (middleware auth check) | - | Verify Supabase session on page load | Exists (reuse from Login/Homepage) |

> Note: The Awards System page is entirely content-driven. All award data (titles, descriptions, prize counts, prize values) is sourced from a static configuration file (`src/data/awards.ts`). No server-side API calls are needed for page content. The only server interaction is the authentication middleware check, which already exists.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Authenticated users navigate to `/awards-information` and see all 6 award detail cards with correct titles, descriptions, prize counts, and prize values.
- **SC-002**: Clicking any sidebar navigation item smooth-scrolls to the corresponding award card and updates the sidebar active state.
- **SC-003**: Scrollspy correctly tracks the active award card as the user scrolls and updates the sidebar active item in real-time.
- **SC-004**: Navigating to `/awards-information#top-project` (or any valid hash) from the Homepage scrolls to the correct award card and highlights the correct sidebar item.
- **SC-005**: Header shows "Awards Information" in the active/selected state.
- **SC-006**: Page renders correctly across mobile (< 640px), tablet (640-1024px), and desktop (>= 1024px) viewports with appropriate layout changes.
- **SC-007**: Page achieves Core Web Vitals targets: LCP < 2.5s, FID < 100ms, CLS < 0.1.
- **SC-008**: All interactive elements (header nav, sidebar items) are fully keyboard-navigable with visible focus indicators.
- **SC-009**: All Vietnamese text renders with proper Unicode diacritics.

---

## Out of Scope

- Award voting or nomination functionality from this page
- Award detail modal or expanded view beyond the card information shown
- Dynamic award data from a backend API (all data is static config for now)
- Countdown timer in the hero section (Homepage-only feature)
- CTA buttons in the hero section (Homepage-only feature)
- Notification bell interactions (handled by shared Header component)
- User profile dropdown actions (handled by shared Header component)
- Search or filter functionality for awards
- Animation of award card images beyond the static glow effect
- Print-friendly layout for awards information

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/contexts/api-docs.yaml`)
- [ ] Database design completed (`.momorph/contexts/database-schema.sql`)
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)
- [x] Login screen implemented (authentication flow and shared Header/Footer)
- [x] Homepage SAA implemented (AppHeader, AppFooter, KudosSection components available for reuse)
- [x] Award categories config exists (`src/data/awards.ts`) — needs extension with prize detail fields

---

## Notes

- The `AppHeader` component (`src/components/shared/AppHeader.tsx`) already accepts an `activePath` prop. Pass `activePath="/awards-information"` to highlight the correct nav link.
- The existing `AwardCategory` type in `src/data/awards.ts` has `id`, `slug`, `titleKey`, `descriptionKey`, and `thumbnail` fields. This type needs to be extended with `prizeCount`, `prizeValue`, `prizeUnit`, and `fullDescriptionKey` fields to support the award detail cards on this page. The extension should be backward-compatible so the Homepage `AwardCard` component continues to work with the same data.
- The `KudosSection` component (`src/components/homepage/KudosSection.tsx`) can be reused as-is. Consider moving it to `src/components/shared/` if it will be used on multiple pages.
- The hero section on this page is a simplified version of the Homepage hero -- same "ROOT FURTHER" branding and artwork background, but without the countdown timer, event info, or CTA buttons. It may be worth creating a shared `HeroBanner` component with configurable children, or simply building a lightweight variant for this page.
- The sidebar scrollspy implementation should use `IntersectionObserver` with a `threshold` value (e.g., `0.3` or `0.5`) and `rootMargin` to account for the fixed header offset (`-80px 0px 0px 0px`). The `isScrollingFromClick` state flag prevents the scrollspy from fighting with programmatic scrolls triggered by sidebar clicks.
- Hash anchor scrolling on initial page load should use `useEffect` to read `window.location.hash`, find the corresponding DOM element by `id`, and call `scrollIntoView()`. A small delay (`requestAnimationFrame` or `setTimeout`) may be needed to ensure the target element has rendered.
- Award card images should use the existing thumbnail paths from `src/data/awards.ts` (e.g., `/assets/award-top-talent.png`). The `award-bg.png` asset can be reused as a background for the image section of each detail card, consistent with the Homepage `AwardCard` component.
- Vietnamese text content (titles, descriptions, prize info, section headers) MUST use proper Unicode diacritics and should be managed via the i18n system for language switching support. Key Vietnamese terms: "Hệ thống giải thưởng" (Awards System), "Số lượng giải thưởng" (Prize count), "Giá trị giải thưởng" (Prize value), "Đơn vị" (Unit/Individual), "Cá nhân" (Individual), "Tập thể" (Team/Group).
- The `AwardCard` component on the Homepage (`src/components/homepage/AwardCard.tsx`) already links to `/awards-information#${slug}`, confirming the deep-link contract between the two pages. The slug values used are: `top-talent`, `top-project`, `top-project-leader`, `best-manager`, `signature-2025-creator`, `mvp`.
- The page background color is dark (#00101A), consistent with the rest of the application.
