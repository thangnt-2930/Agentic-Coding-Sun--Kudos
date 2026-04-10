# Feature Specification: Homepage SAA

**Frame ID**: `2167:9026`
**Frame Name**: `Homepage SAA`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-04-10
**Status**: Draft

---

## Overview

The Homepage SAA is the main landing page of the Sun Annual Awards (SAA) 2025 application, visible to authenticated users after the event countdown has completed. It showcases the "ROOT FURTHER" hero banner with a live countdown timer, event details, award categories, and the Sun* Kudos promotion block. The page is structured into distinct sections: a fixed header with navigation, a full-bleed key visual hero, a countdown timer, event information with CTA buttons, a "Root Further" content description, the awards system grid, a Kudos section, a floating widget button, and a footer. The page serves as the central hub from which users navigate to Awards Information, Sun* Kudos, and other areas of the application.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Homepage (Priority: P1)

An authenticated user visits the SAA 2025 Homepage and sees the hero banner, countdown timer, awards grid, and Kudos section.

**Why this priority**: This is the primary page of the application. All authenticated users land here after login/countdown completion.

**Independent Test**: Navigate to the homepage as an authenticated user and verify all major sections (hero, countdown, awards, kudos, footer) render correctly.

**Acceptance Scenarios**:

1. **Given** the user is authenticated, **When** they navigate to the homepage, **Then** they see the full page with Header, Key Visual hero, Countdown, Awards section, Kudos section, Widget button, and Footer.
2. **Given** the user is not authenticated, **When** they attempt to access the homepage URL, **Then** they are redirected to the Login page.
3. **Given** the page loads, **When** the hero section renders, **Then** the "ROOT FURTHER" branding, background artwork, countdown timer, event info (time "18h30", location "Nhà hát nghệ thuật quân đội"), and CTA buttons are visible.
4. **Given** the user scrolls down, **When** the awards section is in view, **Then** 6 award category cards are displayed in a grid layout.
5. **Given** the user scrolls to the bottom, **When** the Kudos section is in view, **Then** the Sun* Kudos promotion block with title, description, and "Chi tiết" button is visible.

---

### User Story 2 - Navigate via Header (Priority: P1)

An authenticated user uses the header navigation bar to switch between different pages of the SAA application.

**Why this priority**: Navigation is essential for accessing all areas of the application.

**Independent Test**: Click each navigation link in the header and verify the correct page loads.

**Acceptance Scenarios**:

1. **Given** the user is on the homepage, **When** they see the header, **Then** it displays the logo, navigation links ("About SAA 2025", "Awards Information", "Sun* Kudos"), notification bell, language selector, and user profile icon.
2. **Given** the user is on the homepage, **When** they view the "About SAA 2025" nav link, **Then** it appears in the selected/active state (gold color with underline).
3. **Given** the user clicks "Awards Information", **When** the navigation completes, **Then** they are taken to the Awards Information page.
4. **Given** the user clicks "Sun* Kudos", **When** the navigation completes, **Then** they are taken to the Sun* Kudos page.
5. **Given** the user clicks the SAA logo (A1.1), **When** the navigation completes, **Then** they are returned to the homepage.
6. **Given** the user clicks the notification bell (A1.6), **When** there are unread notifications, **Then** a badge indicator is visible on the bell icon.
7. **Given** the user clicks the language selector (A1.7), **When** the dropdown opens, **Then** available language options are displayed.
8. **Given** the user clicks the user profile icon (A1.8), **When** the dropdown opens, **Then** a profile/settings menu is displayed.

---

### User Story 3 - View Awards Categories (Priority: P2)

A user views the awards categories grid and clicks on a specific award to see its details.

**Why this priority**: Award information is a key feature but secondary to page rendering and navigation.

**Independent Test**: Scroll to the awards section, verify 6 cards are rendered, and click "Chi tiết" on one card.

**Acceptance Scenarios**:

1. **Given** the awards section is visible, **When** the user sees the grid, **Then** 6 award cards are displayed: Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, and MVP.
2. **Given** each award card, **When** the user views it, **Then** it shows a thumbnail image, title, description (max 2 lines with truncation), and a "Chi tiết" button.
3. **Given** the user clicks "Chi tiết" on an award card, **When** the navigation completes, **Then** they are taken to the Awards Information page, scrolled to the corresponding award section (via hashtag/anchor).
4. **Given** a desktop viewport (>= 1024px), **When** the awards grid renders, **Then** cards are arranged in 3 columns.
5. **Given** a mobile viewport (< 640px), **When** the awards grid renders, **Then** cards are arranged in 2 columns.

---

### User Story 4 - Countdown Timer (Priority: P2)

A user sees a live countdown timer in the hero section that counts down to the event start time.

**Why this priority**: The countdown provides time-sensitive event context but is not a navigation blocker.

**Independent Test**: Load the homepage, verify the countdown displays days/hours/minutes, and confirm it updates in real-time.

**Acceptance Scenarios**:

1. **Given** the event has not started, **When** the hero section loads, **Then** the countdown timer displays days, hours, and minutes with the "Coming soon" subtitle visible.
2. **Given** the countdown is active, **When** one minute passes, **Then** the minutes value decrements by 1 and updates automatically.
3. **Given** the event has started (countdown reaches zero), **When** the page loads or countdown expires, **Then** the "Coming soon" subtitle is hidden and the countdown section may show "00" values or be hidden.
4. **Given** the countdown digits, **When** they render, **Then** each digit is displayed in its own glassmorphism box (same pattern as Countdown Prelaunch page).

---

### User Story 5 - Responsive Layout (Priority: P3)

A user accesses the homepage from a mobile or tablet device.

**Why this priority**: Responsive design is important for accessibility but the desktop experience is the primary target.

**Independent Test**: Open the homepage at 320px, 768px, and 1440px widths and verify layout adapts correctly for each section.

**Acceptance Scenarios**:

1. **Given** the user is on a mobile device (< 640px), **When** they view the homepage, **Then** the hero section scales down, the awards grid shows 2 columns, and all sections stack vertically with appropriate padding.
2. **Given** the user is on a tablet (640-1024px), **When** they view the homepage, **Then** the layout uses intermediate sizes with the awards grid adapting proportionally.
3. **Given** any viewport, **When** the user scrolls, **Then** the header remains fixed at the top and the widget button stays fixed at the bottom-right.

---

### User Story 6 - Widget Button (Priority: P3)

A user sees a floating action button at the bottom-right of the screen for quick actions.

**Why this priority**: Supplementary UI element, not essential for core page functionality.

**Independent Test**: Load the homepage and verify the floating button is visible at the bottom-right, stays fixed on scroll, and is clickable.

**Acceptance Scenarios**:

1. **Given** the homepage is loaded, **When** the user views the screen, **Then** a floating action button (105x64px, gold background, pen + SAA icons) is visible at the bottom-right corner.
2. **Given** the user scrolls the page, **When** they scroll up or down, **Then** the widget button remains fixed in position.
3. **Given** the user clicks the widget button, **When** the action triggers, **Then** the appropriate quick action is initiated (e.g., navigate to a nomination form or relevant feature).

---

### Edge Cases

- What happens when the user's session expires while on the homepage? Redirect to the Login page on the next API call or navigation attempt.
- What happens when awards data fails to load? Display a placeholder or error state in the awards grid with a retry option.
- What happens on extremely narrow viewports (< 320px)? Maintain minimum card widths and allow horizontal scroll if necessary.
- What happens when the countdown target date is not configured? Show the hero section without the countdown timer and hide the "Coming soon" subtitle.
- What happens when a user clicks "Chi tiết" on an award but the Awards Information page anchor does not exist? Navigate to the Awards Information page at the top.
- What happens when the notification bell has no unread notifications? Display the bell icon without a badge.
- What happens when award card descriptions exceed 2 lines? Truncate with ellipsis (`...`) at 2 lines.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| A1_Header | 2167:9091 | Fixed navigation bar with logo, nav links, bell, language selector, profile | Always visible at top, sticky on scroll |
| A1.1 Logo | I2167:9091;178:1033 | SAA 2025 logo (64x60px) | Click navigates to homepage |
| A1.2 "About SAA 2025" | I2167:9091;186:1579 | Nav link — selected state (gold/underline) | Click navigates to About section |
| A1.3 "Awards Information" | I2167:9091;186:1587 | Nav link — hover state | Click navigates to Awards Information page |
| A1.5 "Sun* Kudos" | I2167:9091;186:1593 | Nav link — normal state | Click navigates to Sun* Kudos page |
| A1.6 Notification Bell | I2167:9091;186:2101 | Bell icon (40x40px) with unread badge | Click opens notification panel |
| A1.7 Language Selector | I2167:9091;186:1696 | Shows current language ("VN") | Click opens language dropdown |
| A1.8 User Profile | I2167:9091;186:1597 | User avatar/icon (40x40px) | Click opens profile dropdown menu |
| 3.5_Keyvisual | 2167:9027 | Hero banner with "ROOT FURTHER" branding and artwork | Decorative with interactive children |
| B1_Countdown time | 2167:9035 | Countdown timer (Days, Hours, Minutes) | Auto-updates every minute/second |
| B2_Event Info | 2167:9053 | Time "18h30", location "Nhà hát nghệ thuật quân đội", broadcast note | Static display |
| B3.1 CTA "ABOUT AWARDS" | 2167:9063 | Primary CTA button (gold filled, hover state shown) | Click navigates to Awards Information |
| B3.2 CTA "ABOUT KUDOS" | 2167:9064 | Secondary CTA button (outline, normal state shown) | Click navigates to Sun* Kudos |
| B4_content | 5001:14827 | Root Further description paragraph | Static text |
| C1_Header Giải thưởng | 2167:9069 | Awards section header with caption, title, description | Static text |
| C2_Award list | 5005:14974 | Awards grid (6 cards) | Cards are clickable |
| C2.1 Top Talent | 2167:9075 | Award card: thumbnail, title, description (2-line clamp), "Chi tiết" link | Click navigates to Awards Info #top-talent |
| C2.2 Top Project | 2167:9076 | Award card | Click navigates to Awards Info #top-project |
| C2.3 Top Project Leader | 2167:9077 | Award card | Click navigates to Awards Info #top-project-leader |
| C2.4 Best Manager | 2167:9079 | Award card | Click navigates to Awards Info #best-manager |
| C2.5 Signature 2025 - Creator | 2167:9080 | Award card | Click navigates to Awards Info #signature-2025-creator |
| C2.6 MVP | 2167:9081 | Award card | Click navigates to Awards Info #mvp |
| D1_Sunkudos | 3390:10349 | Kudos promotion block with background image | "Chi tiết" button navigates to Sun* Kudos page |
| 6_Widget Button | 5022:15169 | Floating action button (105x64px, gold bg) | Fixed position bottom-right, click triggers action |
| 7_Footer | 5001:14800 | Footer with logo, nav links, copyright | Nav links navigate to respective pages |

### Navigation Flow

- **From**: Login page (after successful auth) / Countdown page (after countdown reaches zero) / Any internal page via header nav
- **To**: Awards Information page (via nav link or award card "Chi tiết") / Sun* Kudos page (via nav link or Kudos "Chi tiết") / Notification panel / Language dropdown / Profile dropdown
- **Triggers**: Header nav clicks, CTA button clicks, award card clicks, widget button click, Kudos "Chi tiết" click

### Visual Requirements

- **Background**: Dark (#00101A) with colorful abstract artwork overlay
- **Responsive breakpoints**: Mobile (< 640px), Tablet (640-1024px), Desktop (>= 1024px)
- **Awards grid**: 3 columns on desktop, 2 columns on mobile/tablet
- **Animations/Transitions**:
  - Button hover states (150ms ease-in-out)
  - Countdown digit transitions (300ms ease-out, reuse pattern from Countdown Prelaunch)
  - Smooth scroll to sections
  - Widget button subtle entrance animation
- **Accessibility**:
  - WCAG 2.1 AA compliant contrast ratios for all text elements
  - Header nav links: `role="navigation"`, `aria-current="page"` for active link
  - Countdown timer: `aria-live="polite"` on timer container, `aria-label` on each unit
  - Award cards: `role="article"` or semantic `<article>`, descriptive `aria-label` for each card
  - Award card descriptions: truncated text must have `title` attribute with full text
  - Notification bell: `aria-label="Notifications"`, badge count announced to screen readers
  - Widget button: `aria-label="Quick action"`, `role="button"`
  - Background/decorative images: `aria-hidden="true"`
  - Footer nav: `role="contentinfo"` on footer, `role="navigation"` on nav section
  - All interactive elements MUST have visible focus indicators
  - Tab order: Header nav -> Hero CTAs -> Award cards -> Kudos button -> Widget button -> Footer links
- **Detailed visual specs**: See `design-style.md` for complete color tokens, typography, spacing, and component styles

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display the homepage with all sections (Header, Key Visual, Countdown, Awards, Kudos, Widget, Footer) to authenticated users.
- **FR-002**: System MUST protect the homepage route with authentication middleware, redirecting unauthenticated users to Login.
- **FR-003**: System MUST display a live countdown timer (Days, Hours, Minutes) that auto-updates, reusing the `useCountdown` hook from the Countdown Prelaunch page.
- **FR-004**: System MUST display the "Coming soon" subtitle above the countdown when the event has not started, and hide it once the event begins.
- **FR-005**: System MUST display 6 award category cards in a responsive grid (3 columns desktop, 2 columns mobile).
- **FR-006**: Each award card MUST show a thumbnail image, title, description (truncated to 2 lines), and a "Chi tiết" button.
- **FR-007**: Clicking "Chi tiết" on an award card MUST navigate to the Awards Information page with a hash anchor for the corresponding award category.
- **FR-008**: System MUST display the Sun* Kudos promotion block with a "Chi tiết" button that navigates to the Sun* Kudos page.
- **FR-009**: System MUST display a floating widget button (105x64px, gold background) fixed at the bottom-right of the viewport.
- **FR-010**: Header MUST show the active navigation state (gold/underline) for the current page ("About SAA 2025").
- **FR-011**: Header notification bell MUST show a badge when there are unread notifications.
- **FR-012**: Header language selector MUST allow switching between available languages (VN, EN, JP).
- **FR-013**: Header user profile icon MUST open a dropdown menu on click.
- **FR-014**: Footer MUST display the logo, navigation links (About SAA 2025, Awards Information, Sun* Kudos, "Tiêu chuẩn chung"), and copyright text.
- **FR-015**: Hero section MUST display event info: time "18h30", location "Nhà hát nghệ thuật quân đội", and broadcast note.
- **FR-016**: Hero CTA "ABOUT AWARDS" button MUST navigate to the Awards Information page. "ABOUT KUDOS" button MUST navigate to the Sun* Kudos page.

### Technical Requirements

- **TR-001**: Page MUST be a protected route, using Next.js middleware to verify Supabase Auth session.
- **TR-002**: Header and Footer MUST be reused as shared components (already implemented for Login screen).
- **TR-003**: Countdown timer MUST reuse the `useCountdown` hook (already implemented for Countdown Prelaunch page).
- **TR-004**: Award card data MUST be driven from a configuration array (6 categories), not hardcoded individual components.
- **TR-005**: Event info (time, location, broadcast note) MUST be configurable via i18n translation files.
- **TR-006**: Background artwork MUST use `next/image` with appropriate loading strategy for performance.
- **TR-007**: Page MUST achieve LCP < 2.5s by optimizing hero images and lazy-loading below-fold content.
- **TR-008**: All server-side code MUST be compatible with Cloudflare Workers runtime (no Node.js-only APIs).
- **TR-009**: Fonts (Montserrat, Montserrat Alternates, Digital Numbers for countdown) MUST be loaded optimally via `next/font` or preload.
- **TR-010**: Award card images MUST be lazy-loaded as they are below the fold.
- **TR-011**: The widget button component SHOULD be implemented as a standalone client component with `position: fixed`.

### Key Entities *(if feature involves data)*

- **User Session**: Supabase Auth session containing user ID, email, access token, refresh token. Checked by middleware.
- **Award Category**: `{ id: string, title: string, description: string, thumbnail: string, slug: string }` — 6 predefined categories (Top Talent, Top Project, Top Project Leader, Best Manager, Signature 2025 - Creator, MVP).
- **Event Config**: Target start date/time for countdown. Source: environment variable `NEXT_PUBLIC_EVENT_START_DATE`.
- **Notification State**: Unread notification count for the bell badge.
- **Language Preference**: User's selected language, stored in cookie (`locale`).

---

## State Management

### Local Component State
- **countdownState**: `{ days: number, hours: number, minutes: number }` — managed by the reused `useCountdown` hook.
- **isEventStarted**: Boolean — `true` when countdown reaches zero. Controls "Coming soon" subtitle visibility.
- **languageDropdownOpen**: Boolean — Controls language selector dropdown visibility.
- **profileDropdownOpen**: Boolean — Controls user profile dropdown visibility.
- **notificationPanelOpen**: Boolean — Controls notification panel visibility.

### Global/Server State
- **session**: Supabase Auth session — Checked server-side by middleware. If absent, redirect to Login.
- **locale**: String — Current language preference, stored in cookie. Read by middleware for i18n.
- **eventStartDate**: Date — Configured via `NEXT_PUBLIC_EVENT_START_DATE` environment variable.
- **unreadNotificationCount**: Number — Fetched from server, drives notification bell badge.

### Loading & Error States
- **Page loading**: Server-side session check happens in middleware before page render. The page shell (Header, Footer, section skeletons) renders immediately; below-fold content (awards grid, kudos) can lazy-load.
- **Countdown loading**: Show "00" in all digit boxes while calculating initial values (same as Countdown Prelaunch).
- **Awards loading**: If award data comes from a config file, it loads synchronously. If from an API in the future, show skeleton cards (6 placeholder cards matching the grid layout).
- **Image loading**: Hero background and award thumbnails show a low-quality placeholder or blur-up effect while loading.
- **Network error**: If session validation fails due to network issues, middleware redirects to Login. In-page errors show an inline retry banner.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| (middleware auth check) | - | Verify Supabase session on page load | Exists (reuse from Login) |
| /api/notifications/unread-count | GET | Fetch unread notification count for bell badge | New (optional, can be deferred) |

> Note: The homepage is primarily a content-driven page. Award categories are statically defined (6 categories from a config array). The countdown uses the client-side `NEXT_PUBLIC_EVENT_START_DATE` env var. Event info (time, location) is static i18n content. The only dynamic server data is the notification unread count, which can be deferred to a later iteration.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Authenticated users land on the homepage and see all sections (hero, countdown, awards, kudos) rendered correctly within 3 seconds.
- **SC-002**: Countdown timer updates in real-time and matches the behavior of the Countdown Prelaunch page.
- **SC-003**: All 6 award category cards display with correct thumbnail, title, truncated description, and clickable "Chi tiết" button.
- **SC-004**: Clicking "Chi tiết" on any award card navigates to the Awards Information page with the correct anchor hash.
- **SC-005**: Header navigation correctly highlights the active page and all links navigate to their target pages.
- **SC-006**: Page renders correctly across mobile (< 640px), tablet (640-1024px), and desktop (>= 1024px) viewports.
- **SC-007**: Widget button remains visible and fixed during scroll on all viewport sizes.
- **SC-008**: Page achieves Core Web Vitals targets: LCP < 2.5s, FID < 100ms, CLS < 0.1.
- **SC-009**: All interactive elements (nav links, CTA buttons, award cards, widget button) are fully keyboard-navigable with visible focus indicators.

---

## Out of Scope

- Awards Information detail page (separate feature spec)
- Sun* Kudos page (separate feature spec)
- Notification panel contents and management (only the badge count is in scope)
- User profile dropdown menu actions (logout, settings) beyond opening the dropdown
- Admin-specific homepage variations
- Award voting or nomination functionality from the homepage
- Search functionality
- Real-time data updates (WebSocket/SSE) for award categories
- Animation of the "ROOT FURTHER" branding beyond static display

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/contexts/api-docs.yaml`)
- [ ] Database design completed (`.momorph/contexts/database-schema.sql`)
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)
- [x] Login screen implemented (authentication flow and shared Header/Footer)
- [x] Countdown Prelaunch implemented (`useCountdown` hook reusable)

---

## Notes

- The Header and Footer components are shared with the Login screen and should already be implemented. The Homepage adds navigation links, notification bell, and user profile icon to the Header, which may require extending the existing component.
- The countdown timer in the hero section reuses the same `useCountdown` hook and glassmorphism digit box design from the Countdown Prelaunch page. The visual style (digit boxes, labels) should be extracted into a shared `CountdownTimer` component if not already done.
- Award categories are static data (6 items). They should be defined in a configuration file or constants module, making it easy to update titles, descriptions, and thumbnails without code changes. Each category needs a `slug` field for generating the hash anchor on the Awards Information page.
- The award card thumbnail images are available as assets: `award-top-talent.png`, `award-top-project.png`, `award-top-project-leader.png`, `award-best-manager.png`, `award-signature-creator.png`, `award-mvp.png`. The `award-bg.png` serves as a background for the awards section.
- The hero section uses `root-text.png` and `further-text.png` for the "ROOT FURTHER" branding, and `hero-bg.png` for the background artwork. These are image assets, not text, so they need proper `alt` text for accessibility (`alt="Root Further - Sun Annual Awards 2025"`).
- The Kudos section uses `kudos-bg.png` as background and `kudos-logo.svg` for the logo mark.
- Vietnamese text content (section headers, descriptions, button labels) MUST use proper Unicode diacritics and should be managed via the i18n system for language switching support.
- The "Tiêu chuẩn chung" footer link translates to "General Standards" and links to a standards/criteria page.
- The floating widget button (6_Widget Button, 105x64px) uses a gold background with pen and SAA icons. Its exact action target should be confirmed with the design team; it likely links to a nomination or kudos submission form.
- The copyright text in the footer is "Bản quyền thuộc về Sun* © 2025" — note the `(C)` symbol should render as `©` (Unicode U+00A9).
- The page background color is dark (#00101A) which provides contrast for the colorful artwork and white/gold text elements.
