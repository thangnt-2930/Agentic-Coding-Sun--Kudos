# Implementation Plan: Homepage SAA

**Frame**: `i87tDx10uM-homepage-saa`
**Date**: 2026-04-10
**Spec**: `specs/i87tDx10uM-homepage-saa/spec.md`

---

## Summary

Implement the Homepage SAA — the main landing page of the Sun Annual Awards 2025 application. The page is shown to authenticated users after the event countdown has completed and serves as the central hub for navigating to Awards Information, Sun* Kudos, and other areas. It consists of: an extended header with navigation links, notification bell, and user profile icon; a full-bleed hero banner with "ROOT FURTHER" branding and live countdown timer; event info with CTA buttons; a "Root Further" content description section; a 6-card awards category grid; a Sun* Kudos promotion block; a floating widget button; and an extended footer with navigation links.

**Existing codebase**: Login screen and Countdown Prelaunch page are already implemented. Header.tsx and Footer.tsx exist but are minimal (logo + language selector only for Header, copyright text only for Footer). The `useCountdown` hook, `CountdownTimer`, `CountdownUnit`, and `DigitBox` components exist and can be reused. The homepage countdown uses smaller digit boxes (51x82px at 49px font vs 77x123px at 73.73px), so size variant props must be added to the existing countdown components. Montserrat weight 600 is needed for nav links, captions, and "Chi tiết" links. No new npm dependencies required.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router, React 19)
**Primary Dependencies**: React, TailwindCSS v4, @supabase/ssr, next/image, next/font
**Database**: None (homepage is content-driven; award categories are static config)
**Testing**: Vitest + React Testing Library (already set up)
**State Management**: React useState (local), useCountdown hook (countdown), Supabase Auth session (server), cookies (locale)
**API Style**: No new API endpoints needed — event date from env var, award data from static config, notification count deferred

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

| # | Principle | Compliance | How |
|---|-----------|------------|-----|
| I | Clean Architecture | ✅ | Feature-based folder `src/components/homepage/`, shared components in `src/components/shared/`, kebab-case files, PascalCase components, `@/*` imports, < 200 lines/file, award data in `src/data/awards.ts` |
| II | Next.js & Supabase Best Practices | ✅ | Server Component wrapper (`page.tsx`) for session check + redirect logic, `'use client'` only for interactive sections (countdown, dropdowns), no Supabase calls from Client Components, env vars use `NEXT_PUBLIC_` prefix only for browser-safe values |
| III | Responsive & Accessible UI | ✅ | 3 breakpoints (mobile < 640px, tablet 640-1024px, desktop >= 1024px), TailwindCSS utilities, `next/image` for all images, `aria-live` on countdown, `aria-current="page"` on active nav, `role="navigation"` on header nav, `role="article"` on award cards, visible focus indicators, keyboard tab order |
| IV | Secure Coding (OWASP) | ✅ | Protected route via existing middleware, no user input on homepage, no secrets exposed, session verified server-side before render |
| V | Test-Driven Development | ✅ | Vitest + RTL tests for new components, hook logic tests for countdown reuse, award card rendering tests |
| VI | Performance & Optimization | ✅ | `next/image` with `priority` for hero, lazy-loading for below-fold award images and Kudos section, `next/font` with `display: swap`, code-split sections via `next/dynamic`, target LCP < 2.5s |
| VII | Error Handling & Observability | ✅ | Graceful fallback for missing event config (hide countdown), placeholder state for award images, "Coming Soon" fallback for missing env var, no internal errors exposed |
| VIII | Code Review & Documentation | ✅ | PR references spec/task ID, inline docs for countdown size variant logic and award data config structure |

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| Adding Montserrat weight "600" to font config | Required by design spec for nav links, section captions, and card links; not currently loaded | Using weight 500 or 700 as approximation would not match Figma design |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based — homepage-specific components in `src/components/homepage/`, extended shared components in `src/components/shared/` (AppHeader, AppFooter), new icons in `src/components/icons/`.
- **Styling Strategy**: TailwindCSS v4 utility classes with CSS custom properties from `globals.css` for design tokens. No CSS modules. Responsive via Tailwind breakpoint prefixes (`sm:`, `lg:`).
- **Data Fetching**: Server Component (`page.tsx`) checks session and event date. Award data is a static config array imported synchronously. No API calls needed on page load. Notification count is deferred.
- **Page Architecture**:
  - `src/app/page.tsx` — Server Component: checks event date (redirect to `/countdown` if not started), renders homepage layout with all sections when event has started
  - `src/components/homepage/HeroSection.tsx` — Client Component (`'use client'`): hero banner with countdown timer, event info, CTA buttons
  - `src/components/homepage/RootFurtherSection.tsx` — Server Component: "ROOT FURTHER" description content
  - `src/components/homepage/AwardsSection.tsx` — Server Component: section header + award card grid
  - `src/components/homepage/KudosSection.tsx` — Server Component: Sun* Kudos promotion block
  - `src/components/homepage/WidgetButton.tsx` — Client Component: fixed-position floating action button
  - `src/components/shared/AppHeader.tsx` — Client Component: extended header with nav links, notification bell, language selector, user profile
  - `src/components/shared/AppFooter.tsx` — Server Component: extended footer with logo, nav links, copyright

### Header/Footer Refactoring Strategy

The existing `Header.tsx` (logo + LanguageSelector) and `Footer.tsx` (copyright only) serve the Login and Countdown pages. Rather than modifying them and risking regressions, we create **new** `AppHeader.tsx` and `AppFooter.tsx` components for the homepage that contain the full navigation experience. The original Header/Footer remain untouched for Login/Countdown pages.

- **AppHeader**: Logo (clickable, navigates to `/`), 3 nav links with active state, notification bell with badge, LanguageSelector (reused), user profile avatar. Uses `'use client'` for dropdown state management.
- **AppFooter**: Logo, 4 nav links (About SAA 2025, Awards Information, Sun* Kudos, Tiêu chuẩn chung), copyright text. Can be a Server Component since links are static.

### Countdown Timer Reuse Strategy

The homepage countdown uses **smaller** digit boxes than the Countdown Prelaunch page:
- Prelaunch: 77x123px container, 73.73px font
- Homepage: 51x82px container, 49px font

Add an optional `size` prop (`"default" | "small"`) to `DigitBox`, `CountdownUnit`, and `CountdownTimer`. Default behavior is unchanged (prelaunch size). `"small"` applies homepage dimensions. This avoids code duplication while keeping the prelaunch page unaffected.

### Integration Points

- **Existing Services**: `useCountdown` hook (reused directly), `LanguageSelector` (reused in AppHeader), `src/libs/i18n/locale.ts` (locale management)
- **Shared Components**: `DigitBox`, `CountdownUnit`, `CountdownTimer` (extended with size prop)
- **Static Data**: Award categories from `src/data/awards.ts`, event info from i18n translations

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/i87tDx10uM-homepage-saa/
├── spec.md              # Feature specification
├── design-style.md      # Visual specifications
├── plan.md              # This file
├── tasks.md             # Task breakdown (next step)
├── assets/              # Figma screenshots & media
│   ├── frame.png
│   ├── hero-bg.png
│   ├── root-text.png
│   ├── further-text.png
│   ├── award-bg.png
│   ├── award-top-talent.png
│   ├── award-top-project.png
│   ├── award-top-project-leader.png
│   ├── award-best-manager.png
│   ├── award-signature-creator.png
│   ├── award-mvp.png
│   ├── kudos-bg.png
│   └── kudos-logo.svg
└── assets-map.md        # Media asset mapping
```

### Source Code (affected areas)

```text
src/
├── app/
│   ├── page.tsx                          # MODIFY: Replace placeholder with HomepageSAA content
│   ├── layout.tsx                        # MODIFY: Add Montserrat weight "600"
│   └── globals.css                       # MODIFY: Add homepage design tokens (colors, spacing)
├── components/
│   ├── homepage/
│   │   ├── HeroSection.tsx               # NEW: Hero banner with countdown, event info, CTAs
│   │   ├── RootFurtherSection.tsx        # NEW: Root Further description content
│   │   ├── AwardsSection.tsx             # NEW: Awards section header + card grid
│   │   ├── AwardCard.tsx                 # NEW: Individual award category card
│   │   ├── KudosSection.tsx              # NEW: Sun* Kudos promotion block
│   │   ├── SectionHeader.tsx             # NEW: Reusable section header (caption, title, divider, desc)
│   │   ├── EventInfo.tsx                 # NEW: Event time, location, broadcast note
│   │   ├── CTAButton.tsx                 # NEW: CTA button (gold filled + outline variants)
│   │   └── WidgetButton.tsx              # NEW: Floating action button (fixed position)
│   ├── shared/
│   │   ├── Header.tsx                    # NO CHANGES — kept for Login/Countdown pages
│   │   ├── Footer.tsx                    # NO CHANGES — kept for Login/Countdown pages
│   │   ├── AppHeader.tsx                 # NEW: Extended header with nav links, bell, profile
│   │   ├── AppFooter.tsx                 # NEW: Extended footer with logo, nav links, copyright
│   │   ├── NavLink.tsx                   # NEW: Navigation link with active state styling
│   │   ├── NotificationBell.tsx          # NEW: Bell icon with unread badge
│   │   ├── UserAvatar.tsx               # NEW: User profile avatar/icon button
│   │   └── LanguageSelector.tsx          # NO CHANGES — reused in AppHeader
│   ├── countdown/
│   │   ├── CountdownTimer.tsx            # MODIFY: Add size prop ("default" | "small")
│   │   ├── CountdownUnit.tsx             # MODIFY: Add size prop, adjust dimensions
│   │   └── DigitBox.tsx                  # MODIFY: Add size prop, small variant dimensions
│   └── icons/
│       ├── GoogleIcon.tsx                # NO CHANGES
│       ├── ChevronDownIcon.tsx           # NO CHANGES
│       ├── SpinnerIcon.tsx               # NO CHANGES
│       ├── ArrowUpIcon.tsx               # NEW: Arrow-up icon for CTA buttons
│       ├── NotificationBellIcon.tsx      # NEW: Bell SVG icon
│       └── PenIcon.tsx                   # NEW: Pen icon for widget button
├── data/
│   └── awards.ts                         # NEW: Static award category config array
├── libs/
│   └── i18n/
│       └── homepage-translations.ts      # NEW: Homepage i18n translations (vi, en)
├── hooks/
│   └── use-countdown.ts                  # NO CHANGES — reused directly
├── types/
│   └── countdown.ts                      # NO CHANGES
# Tests
src/components/homepage/__tests__/
│   ├── AwardCard.test.tsx                # NEW: Award card rendering + truncation
│   ├── HeroSection.test.tsx              # NEW: Hero countdown integration + CTAs
│   └── AwardsSection.test.tsx            # NEW: Awards grid rendering
src/components/shared/__tests__/
│   ├── AppHeader.test.tsx                # NEW: Nav links active state + navigation
│   └── NavLink.test.tsx                  # NEW: Active/hover state
src/components/countdown/__tests__/
│   └── DigitBox.size.test.tsx            # NEW: Size variant regression test
public/
└── assets/
    ├── hero-bg.png                       # NEW: Hero background artwork
    ├── root-text.png                     # NEW: "ROOT" text image
    ├── further-text.png                  # NEW: "FURTHER" text image
    ├── award-bg.png                      # NEW: Award card shared background
    ├── award-top-talent.png              # NEW: Top Talent award icon
    ├── award-top-project.png             # NEW: Top Project award icon
    ├── award-top-project-leader.png      # NEW: Top Project Leader award icon
    ├── award-best-manager.png            # NEW: Best Manager award icon
    ├── award-signature-creator.png       # NEW: Signature Creator award icon
    ├── award-mvp.png                     # NEW: MVP award icon
    ├── kudos-bg.png                      # NEW: Kudos section background
    ├── kudos-logo.svg                    # NEW: Kudos logo
    ├── logo-saa.png                      # EXISTS
    ├── login-bg.png                      # EXISTS
    ├── countdown-bg.png                  # EXISTS
    ├── root-further-logo.png             # EXISTS
    └── flag-vn.svg                       # EXISTS
```

### Dependencies

| Package | Version | Purpose | Status |
|---------|---------|---------|--------|
| react | 19.1.4 | Framework | Installed |
| next | 15.5.9 | Framework | Installed |
| @supabase/ssr | ^0.8.0 | SSR auth | Installed |
| vitest | ^4 | Testing | Installed |
| @testing-library/react | ^16 | Component testing | Installed |

> No new dependencies required. All new components use existing React, Next.js, and TailwindCSS features.

---

## Implementation Strategy

### Phase 0: Asset Preparation
- Copy media assets from `.momorph/specs/i87tDx10uM-homepage-saa/assets/` to `public/assets/`:
  - `hero-bg.png`, `root-text.png`, `further-text.png`
  - `award-bg.png`, `award-top-talent.png`, `award-top-project.png`, `award-top-project-leader.png`, `award-best-manager.png`, `award-signature-creator.png`, `award-mvp.png`
  - `kudos-bg.png`, `kudos-logo.svg`
- Optimize large PNGs where appropriate (hero-bg.png is the largest — consider WebP conversion)
- Verify existing assets (`logo-saa.png`, `root-further-logo.png`) are in `public/assets/`

### Phase 1: Foundation (Setup & Infrastructure)

**Step 1a: Font Update**
- Modify `src/app/layout.tsx`: Add weight `"600"` to the existing Montserrat config's `weight` array (change `["400", "500", "700"]` to `["400", "500", "600", "700"]`). This enables semi-bold text used for nav links, section captions, and "Chi tiết" link text per design-style.md.

**Step 1b: Design Tokens**
- Modify `src/app/globals.css`: Add new CSS custom properties for homepage-specific tokens:
  - Colors: `--color-card-bg`, `--color-card-border`, `--color-notification-dot`, `--color-btn-outline-border`, `--color-accent-gold-hover`, `--color-accent-gold-active`
  - Spacing: `--spacing-section-gap`, `--spacing-countdown-unit-gap`, `--spacing-digit-gap`, `--spacing-card-grid-gap`, `--spacing-card-inner-x`, `--spacing-card-inner-y`, `--spacing-kudos-x`, `--spacing-kudos-y`
  - Borders/radius: `--radius-card`, `--radius-card-image`, `--radius-widget`, `--radius-btn`
  - Shadows: `--shadow-card-glow`, `--shadow-btn-hover`, `--shadow-widget`

**Step 1c: Homepage Translations**
- Create `src/libs/i18n/homepage-translations.ts`: Translation keys for all homepage text content in Vietnamese (default) and English. Includes: nav link labels, section headers, event info text, CTA button labels, award titles and descriptions, Kudos section text, footer links, "Coming soon" subtitle. Export a `getHomepageTranslation(locale, key)` function following the same pattern as `login-translations.ts`.

**Step 1d: Award Data Config**
- Create `src/data/awards.ts`: Static config array with 6 award categories. Each entry: `{ id: string, slug: string, titleKey: string, descriptionKey: string, thumbnail: string }`. Slugs map to anchor hashes on the Awards Information page (e.g., `top-talent`, `top-project`, `top-project-leader`, `best-manager`, `signature-2025-creator`, `mvp`). Title/description keys reference `homepage-translations.ts` for i18n support.

**Step 1e: New Icon Components**
- Create `src/components/icons/NotificationBellIcon.tsx`: Inline SVG bell icon (40x40px viewBox), accepts `className` prop.
- Create `src/components/icons/ArrowUpIcon.tsx`: Inline SVG arrow-up icon for CTA buttons, accepts `className` prop.
- Create `src/components/icons/PenIcon.tsx`: Inline SVG pen icon for widget button, accepts `className` prop.

**Step 1f: Extend Countdown Components with Size Prop**
- Modify `src/components/countdown/DigitBox.tsx`: Add optional `size` prop (`"default" | "small"`, default: `"default"`). When `"small"`: container is `w-[33px] h-[53px] sm:w-[42px] sm:h-[67px] lg:w-[51px] lg:h-[82px]`, font is `text-[32px] sm:text-[40px] lg:text-[49px]`. Default behavior unchanged.
- Modify `src/components/countdown/CountdownUnit.tsx`: Add optional `size` prop, pass through to `DigitBox`. Adjust gap and label font size for `"small"` variant.
- Modify `src/components/countdown/CountdownTimer.tsx`: Add optional `size` prop, pass through to `CountdownUnit`. Adjust gap between units for `"small"` variant. Add optional `showSeconds` prop (default: `true`). When `false`, the SECONDS unit is not rendered. The homepage hero uses `showSeconds={false}` while the countdown prelaunch page keeps `showSeconds={true}` (default).

### Phase 2: Core Page + Header Navigation (US1 + US2 — P1)

**Step 2a: Shared Navigation Components**
- Create `src/components/shared/NavLink.tsx`: Navigation link component. Props: `href`, `label`, `isActive`. Active state: gold text (`--color-accent-gold`), font-weight 700, bottom underline. Normal state: white text, font-weight 600. Hover: gold text. Uses `next/link` for client-side navigation.
- Create `src/components/shared/NotificationBell.tsx`: Bell icon button. Props: `unreadCount` (optional number). When `unreadCount > 0`, shows a red badge dot. `aria-label="Notifications"`. Click handler opens notification panel (panel implementation deferred — just the trigger for now).
- Create `src/components/shared/UserAvatar.tsx`: User profile icon button (40x40px). Click handler opens profile dropdown (dropdown implementation deferred — just the trigger for now). `aria-label="User profile"`.

**Step 2b: AppHeader**
- Create `src/components/shared/AppHeader.tsx` (`'use client'`): Full navigation header. Layout: logo (left) | nav links (center) | bell + language selector + avatar (right). Fixed position, semi-transparent background with backdrop blur. Composes: `NavLink` (x3: "About SAA 2025" active, "Awards Information", "Sun* Kudos"), `NotificationBell`, `LanguageSelector` (reused from existing), `UserAvatar`. Uses i18n translations for nav link labels.

**Step 2c: AppFooter**
- Create `src/components/shared/AppFooter.tsx`: Extended footer. Layout: top row (logo left, nav links center-right), bottom row (copyright text). Nav links: "About SAA 2025", "Awards Information", "Sun* Kudos", "Tiêu chuẩn chung". Uses `next/link` for navigation. Border-top divider. Uses i18n translations.

**Step 2d: Hero Section**
- Create `src/components/homepage/EventInfo.tsx`: Event details — time "18h30", location "Nhà hát nghệ thuật quân đội", broadcast note "Tường thuật trực tiếp...". Uses i18n translations. Static display, no interactivity.
- Create `src/components/homepage/CTAButton.tsx`: CTA button component. Props: `variant` (`"filled" | "outline"`), `href`, `label`, `icon` (optional). Filled: gold background, dark text. Outline: transparent background, white text, white/50 border. Both have hover/active/focus states per design-style.md. Uses `next/link` for navigation.
- Create `src/components/homepage/HeroSection.tsx` (`'use client'`): Full hero banner. Layers: background image (`hero-bg.png` via `next/image` with `priority`), gradient overlay (18deg), content layer with: "ROOT FURTHER" branding images, countdown timer (reusing `CountdownTimer` with `size="small"` and `showSeconds={false}`), "Coming soon" subtitle (hidden when event started), EventInfo, two CTA buttons ("ABOUT AWARDS" gold filled, "ABOUT KUDOS" outline). Uses `useCountdown` hook.

**Step 2e: Homepage Page**
- Modify `src/app/page.tsx`: Replace the placeholder "Welcome" div with the full homepage layout. When event has started (no redirect to `/countdown`), render: `<AppHeader />`, `<HeroSection />`, `<RootFurtherSection />`, `<AwardsSection />`, `<KudosSection />`, `<WidgetButton />`, `<AppFooter />`. Keep existing redirect-to-countdown logic for pre-event state.

### Phase 3: Awards Section (US3 — P2)

**Step 3a: Section Header**
- Create `src/components/homepage/SectionHeader.tsx`: Reusable section header. Props: `caption`, `title`, `description`. Layout: caption text (uppercase, gold, letter-spacing 2px), title text (40px bold), gold divider line, description text. Used by both Awards and Kudos sections.

**Step 3b: Award Card**
- Create `src/components/homepage/AwardCard.tsx`: Individual award card. Props: `title`, `description`, `thumbnail`, `slug`. Layout: thumbnail image area (award-bg.png background + award icon overlay, lazy-loaded via `next/image`), content area with title, description (2-line clamp with `line-clamp-2`, `title` attribute for full text), and "Chi tiết" link button. Card has `role="article"`, `aria-label` with award title. "Chi tiết" navigates to `/awards-information#${slug}`. Card border: subtle gold (1px solid rgba(255,234,158,0.3)), rounded corners (12px), dark background (#0A1218).

**Step 3c: Awards Section**
- Create `src/components/homepage/AwardsSection.tsx`: Composes `SectionHeader` (caption: "Sun* annual awards 2025", title: "Hệ thống giải thưởng", description text) and a responsive grid of 6 `AwardCard` components. Grid: 3 columns on desktop (`lg:grid-cols-3`), 2 columns on mobile/tablet (`grid-cols-2`). Card data sourced from `src/data/awards.ts` config. Maps over award array to render cards.

### Phase 4: Countdown + Widget (US4 + US6 — P2/P3)

**Step 4a: Countdown in Hero (already built in Phase 2)**
- The countdown timer is integrated in `HeroSection.tsx` during Phase 2. It reuses `CountdownTimer` with `size="small"` and `useCountdown` hook. "Coming soon" subtitle visibility is controlled by `isExpired` from the hook. This step verifies the integration works correctly with real-time updates.

**Step 4b: Root Further Section**
- Create `src/components/homepage/RootFurtherSection.tsx`: Content section below the hero. Large "ROOT" and "FURTHER" text images (`root-text.png`, `further-text.png` via `next/image`), followed by multi-paragraph description text (B4_content). Uses i18n translations for body text. Horizontal padding: 144px on desktop.

**Step 4c: Kudos Section**
- Create `src/components/homepage/KudosSection.tsx`: Sun* Kudos promotion block. Background image (`kudos-bg.png`). Layout: left side has label ("Phong trao ghi nhan"), title ("Sun* Kudos"), description paragraph, and "Chi tiết" CTA button. Right side has Kudos logo illustration (`kudos-logo.svg`). "Chi tiết" navigates to `/kudos`. Uses i18n translations.

**Step 4d: Widget Button**
- Create `src/components/homepage/WidgetButton.tsx` (`'use client'`): Floating action button. Fixed position: bottom-right corner. Size: 105x64px. Gold background (`--color-accent-gold`), pill shape (`border-radius: 32px`). Contains pen icon + SAA icon. `aria-label="Quick action"`, `role="button"`. Shadow: `--shadow-widget`. Click action: navigate to nomination/kudos form (URL TBD — use placeholder `href` for now). Subtle entrance animation (fade-in + slide-up on mount).

### Phase 5: Responsive + Polish (US5 — P3)

**Step 5a: Responsive Layout**
- Apply responsive breakpoints to all components per design-style.md responsive table:
  - **Hero**: Scale background, branding images, countdown size, event info, CTA buttons for mobile/tablet
  - **Awards grid**: 3 columns desktop, 2 columns mobile/tablet, appropriate card sizing
  - **Kudos section**: Stack layout vertically on mobile, reduce padding
  - **Header**: Collapse nav links to hamburger menu on mobile (or hide nav links and show only logo + avatar — confirm with design)
  - **Footer**: Stack nav links vertically on mobile
  - **Widget button**: Maintain fixed position, reduce size slightly on mobile

**Step 5b: Accessibility**
- Header nav: `<nav role="navigation">`, `aria-current="page"` on active link
- Countdown timer: `aria-live="polite"` on timer container, `aria-label` on each unit
- Award cards: `role="article"`, descriptive `aria-label`, truncated text has `title` attribute with full text
- Notification bell: `aria-label="Notifications"`, badge count announced to screen readers via `aria-label` update
- Widget button: `aria-label="Quick action"`, `role="button"`
- Background/decorative images: `aria-hidden="true"`, empty `alt=""`
- Footer: `<footer role="contentinfo">`, `<nav role="navigation">` for nav section
- All interactive elements: visible focus indicators (outline or ring on `:focus-visible`)
- Tab order: Header nav -> Hero CTAs -> Award cards -> Kudos button -> Widget button -> Footer links

**Step 5c: Animations & Transitions**
- Button hover states: 150ms ease-in-out color/background transitions
- Countdown digit transitions: 300ms ease-out (reuse pattern from Countdown Prelaunch)
- Widget button entrance: fade-in + translateY on mount (CSS animation)
- Smooth scroll to sections if internal anchor links are used
- Hero background: subtle fade-in on page load (opacity 0 -> 1, 300ms)

**Step 5d: Performance Optimization**
- Hero background image: `priority` loading via `next/image`, responsive `sizes` attribute
- Award card thumbnails: lazy-loaded (`loading="lazy"`) as they are below the fold
- Kudos background: lazy-loaded
- Below-fold sections (Awards, Kudos): consider `next/dynamic` with `ssr: true` for code splitting
- Target LCP < 2.5s: hero image is the LCP element — ensure it loads with `priority` and has proper `sizes`
- CLS < 0.1: explicit `width`/`height` on all images, font `display: swap` for Montserrat

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Hero background image too large (slows LCP) | Medium | High | Optimize to WebP, use responsive `sizes`, add `priority` loading, consider lower-res mobile variant |
| Countdown size prop breaks existing Countdown Prelaunch page | Low | High | Default prop value preserves existing behavior; write regression tests for prelaunch page |
| Montserrat 600 weight increases font bundle size | Low | Low | Only ~20KB additional; `next/font` handles subsetting and caching automatically |
| Award card 2-line text truncation inconsistent across browsers | Low | Medium | Use `-webkit-line-clamp` with fallback; test on Chrome, Firefox, Safari |
| AppHeader navigation conflicts with existing Header on Login page | Low | Medium | Separate components (AppHeader vs Header) — no shared state, no interference |
| Widget button click target (action URL) not confirmed by design team | Medium | Low | Use placeholder URL; easy to update later as it is a single prop |
| Notification count API not available | Medium | Low | Badge is hidden when count is 0 or undefined; API endpoint deferred to later iteration |
| Cloudflare Workers compatibility | Low | Medium | Homepage is primarily static/client-side; no server-only APIs used. Test with `yarn preview` early |

### Estimated Complexity

- **Frontend**: Medium-High — Multiple sections, extended header/footer, countdown reuse with size variant, responsive grid, 6 award cards, floating widget
- **Backend**: None — fully static/client-side content, no new API endpoints
- **Testing**: Medium — Component rendering tests, countdown size variant regression, responsive layout verification, navigation link tests

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: AppHeader nav links -> page navigation, AwardCard "Chi tiết" -> Awards page with anchor, CTA buttons -> target pages, countdown timer size variant rendering
- [x] **External dependencies**: `useCountdown` hook integration in HeroSection, LanguageSelector reuse in AppHeader
- [ ] **Data layer**: N/A — no direct DB operations (award data is static config)
- [x] **User workflows**: View homepage sections, navigate via header, click award cards, click CTA buttons, widget button interaction

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI <-> Logic | Yes | Countdown timer updates in hero, "Coming soon" subtitle visibility, active nav link state |
| Service <-> Service | No | N/A — no server-side services |
| App <-> External API | No | N/A — notification count deferred |
| App <-> Data Layer | No | N/A — static config |
| Cross-platform | Yes | Responsive layout at 320px, 768px, 1024px, 1440px |

### Test Environment

- **Environment type**: Local (Vitest + jsdom)
- **Test data strategy**: Static award config imported directly, mocked countdown hook for timer tests
- **Isolation approach**: Fresh state per test, mock reset between tests

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| useCountdown hook | Mock return values | Control timer state for testing "Coming soon" visibility, expired state |
| next/navigation | Mock (useRouter, usePathname) | Standard Next.js test pattern for active link detection |
| next/image | Pass-through | No need to mock image optimization |
| next/link | Pass-through (or mock for href verification) | Verify navigation targets |
| LanguageSelector | Render as-is | Already tested in Login feature |

### Test Scenarios Outline

1. **Happy Path**
   - [ ] Homepage renders all sections (header, hero, awards, kudos, footer) when event has started
   - [ ] Homepage redirects to `/countdown` when event has not started
   - [ ] AppHeader shows 3 nav links with "About SAA 2025" in active state
   - [ ] HeroSection displays countdown timer with correct digit box size (small variant)
   - [ ] "Coming soon" subtitle is visible when event has not started (countdown active)
   - [ ] Awards grid renders 6 award cards with correct titles and thumbnails
   - [ ] AwardCard "Chi tiết" link has correct href with anchor hash
   - [ ] CTA buttons navigate to correct pages
   - [ ] Widget button renders in fixed position with correct styling

2. **Error Handling**
   - [ ] Missing `NEXT_PUBLIC_EVENT_START_DATE` shows homepage without countdown (graceful fallback)
   - [ ] Award card with missing thumbnail shows placeholder
   - [ ] Long award description is truncated to 2 lines with ellipsis

3. **Edge Cases**
   - [ ] Countdown reaches zero — "Coming soon" subtitle hides, timer shows "00" values
   - [ ] Award card description exactly 2 lines — no truncation applied
   - [ ] Notification bell with 0 unread — no badge visible
   - [ ] Homepage renders correctly at 320px, 768px, 1024px, 1440px widths
   - [ ] Keyboard navigation: Tab through header nav -> CTAs -> award cards -> kudos -> widget -> footer
   - [ ] All interactive elements have visible focus indicators
   - [ ] DigitBox size="default" still renders correctly (prelaunch regression)

### Tooling & Framework

- **Test framework**: Vitest + React Testing Library
- **Supporting tools**: @testing-library/jest-dom for assertions, `vi.mock()` for hook/router mocking
- **CI integration**: `yarn test:run` in pre-merge checks

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Homepage page rendering (all sections) | 85%+ | High |
| AppHeader navigation (active state, links) | 90%+ | High |
| AwardCard (rendering, truncation, link) | 90%+ | High |
| HeroSection (countdown integration, CTAs) | 85%+ | High |
| Countdown size variant (DigitBox, CountdownUnit) | 90%+ | High |
| WidgetButton (rendering, position) | 80%+ | Medium |
| KudosSection (rendering, CTA link) | 80%+ | Medium |
| Responsive layout | Visual regression | Low |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved
- [x] `design-style.md` complete with all visual specs
- [x] Login screen implemented (auth middleware, Header, Footer, LanguageSelector)
- [x] Countdown Prelaunch implemented (`useCountdown` hook, CountdownTimer, DigitBox components)
- [ ] Hero background artwork optimized (consider WebP conversion for performance)
- [ ] Award thumbnail images exported from Figma and placed in `.momorph/specs/` assets

### External Dependencies

- **Figma**: All image assets must be exported and available in `.momorph/specs/i87tDx10uM-homepage-saa/assets/`
- **Design team**: Confirm widget button click target (nomination form URL or kudos submission)
- **Design team**: Confirm header behavior on mobile (hamburger menu vs simplified header)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order (Phase 0 -> 1 -> 2 -> 3 -> 4 -> 5)

---

## Notes

- The existing `Header.tsx` and `Footer.tsx` are **not modified**. New `AppHeader.tsx` and `AppFooter.tsx` are created for the homepage. This avoids regressions on the Login and Countdown Prelaunch pages that depend on the minimal header/footer.
- The `useCountdown` hook is reused **as-is** — no modifications needed. It already returns `{ days, hours, minutes, seconds, isExpired, isMissing }` which covers all homepage countdown needs.
- The homepage countdown shows **Days, Hours, Minutes** only (no Seconds visible in the design). The `CountdownTimer` component gets a `showSeconds={false}` prop to hide the SECONDS unit. The `useCountdown` hook still provides seconds internally for the prelaunch page — no hook changes needed.
- Award categories are **static data** defined in `src/data/awards.ts`. The title and description strings use i18n translation keys so they support language switching. The `slug` field generates the hash anchor (e.g., `/awards-information#top-talent`).
- **SVG icons** (NotificationBellIcon, ArrowUpIcon, PenIcon) are implemented as **inline SVG React components** — the SVG markup is embedded directly in the `.tsx` files. They are NOT served from `public/assets/`. Only raster images (PNG/WebP) go in `public/assets/`.
- The notification bell badge and user profile dropdown are **triggers only** in this implementation. The notification panel contents and profile menu actions are out of scope (per spec.md). The bell shows a badge when `unreadCount > 0` (hardcoded to 0 for now until the notification API is built).
- The "Tiêu chuẩn chung" footer link translates to "General Standards" and links to a standards/criteria page. The target URL is `/standards` (placeholder — to be confirmed).
- The widget button's exact action target should be confirmed with the design team. It likely links to a nomination or kudos submission form. Use `/nominate` as a placeholder URL.
- The copyright text in the footer is "Bản quyền thuộc về Sun* © 2025" — the `(C)` renders as `©` (Unicode U+00A9), matching the existing Footer component.
- Montserrat weight 600 (semi-bold) is used extensively in the homepage design for nav links, section captions, card link text, and footer links. Adding it to the `next/font` config ensures proper rendering without browser font synthesis.
