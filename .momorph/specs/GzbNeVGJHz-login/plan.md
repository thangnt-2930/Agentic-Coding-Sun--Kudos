# Implementation Plan: Login

**Frame**: `GzbNeVGJHz-login`
**Date**: 2026-04-09
**Spec**: `specs/GzbNeVGJHz-login/spec.md`

---

## Summary

Implement the Login screen for the SAA 2025 application — a visually rich hero page with Google OAuth authentication via Supabase Auth. The screen includes a fixed header with logo and language selector, "ROOT FURTHER" branding, hero description text, a "LOGIN With Google" button, gradient overlays on the background artwork, and a copyright footer. Authentication redirects to the Homepage on success.

The existing codebase already has Supabase client helpers (`src/libs/supabase/`), Tailwind v4, and environment variables configured. We need to create the login page, auth callback route, middleware for session management, and all UI components.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router, React 19)
**Primary Dependencies**: React, TailwindCSS v4, @supabase/ssr, next/image, next/font
**Database**: Supabase (PostgreSQL) — no schema changes needed (Supabase Auth handles user storage)
**Testing**: Vitest (unit/integration), React Testing Library (component tests)
**State Management**: React useState (local), Supabase Auth session (server), cookies (locale)
**API Style**: Next.js Route Handlers + Supabase client SDK

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

| # | Principle | Compliance | How |
|---|-----------|------------|-----|
| I | Clean Architecture | ✅ | kebab-case files, PascalCase components, `@/*` imports, feature-based folders, < 200 lines/file |
| II | Next.js & Supabase Best Practices | ✅ | RSC for session check, `'use client'` only for LoginPage, Supabase via `src/libs/supabase/` helpers, thin Route Handler |
| III | Responsive & Accessible UI | ✅ | 3 breakpoints (mobile/tablet/desktop), TailwindCSS utilities, `next/image`, keyboard nav, ARIA attributes, WCAG AA |
| IV | Secure Coding (OWASP) | ✅ | Server-side session check, secrets only in env vars (not `NEXT_PUBLIC_`), Supabase parameterized auth, no raw SQL |
| V | Test-Driven Development | ✅ | Vitest + RTL, tests written before implementation, CI gate via `yarn test` |
| VI | Performance & Optimization | ✅ | `next/font` with `display: swap`, `next/image` with `priority`, lazy-load non-critical sections, WebP assets |
| VII | Error Handling & Observability | ✅ | Structured error types (AuthError component), graceful degradation, consistent error UI, no internal details exposed |
| VIII | Code Review & Documentation | ✅ | PR-based workflow, spec/task ID references in PRs, inline docs for auth flow logic |

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| Adding `next/font/google` for Montserrat | Required by design spec; not in existing Geist font setup | Self-hosting fonts adds build complexity without benefit |
| Adding Vitest + testing libraries | No test framework exists yet; constitution mandates TDD | Jest rejected due to slower ESM support with Next.js 15 |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based — login-specific components in `src/components/login/`, shared header/footer in `src/components/shared/`
- **Styling Strategy**: TailwindCSS v4 utility classes with arbitrary values for design tokens. CSS custom properties in `globals.css` for reusable tokens (colors, spacing). No CSS modules.
- **Data Fetching**: Server Component for session check + redirect. Client Component for the login button (needs `signInWithOAuth` which runs in the browser).
- **Page Architecture**:
  - `src/app/(auth)/login/page.tsx` — Server Component: checks session, if authenticated redirects to `/`, otherwise renders `<LoginPage />`
  - `src/components/login/LoginPage.tsx` — Client Component (`'use client'`): renders hero UI, handles login button click
  - `src/app/auth/callback/route.ts` — Route Handler: exchanges OAuth code for session

### Backend Approach

- **API Design**: Single Route Handler at `/auth/callback` for OAuth code exchange
- **Data Access**: Supabase Auth SDK (no direct DB queries needed)
- **Validation**: URL search params validation for callback (code parameter)

### Integration Points

- **Existing Services**: `src/libs/supabase/server.ts` (session check), `src/libs/supabase/client.ts` (signInWithOAuth), `src/libs/supabase/middleware.ts` (session refresh)
- **Shared Components**: `<Header />` and `<Footer />` will be reusable across screens
- **API Contracts**: Supabase Auth `signInWithOAuth({ provider: 'google' })` and `/auth/callback?code={code}` exchange

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/GzbNeVGJHz-login/
├── spec.md              # Feature specification
├── design-style.md      # Visual specifications
├── plan.md              # This file
├── tasks.md             # Task breakdown (next step)
├── assets/              # Figma screenshots & media
│   ├── frame.png
│   ├── logo-saa.png
│   ├── flag-vn.svg
│   ├── root-further-logo.png
│   └── google-icon.svg
└── assets-map.md        # Media asset mapping
```

### Source Code (affected areas)

```text
src/
├── app/
│   ├── layout.tsx                    # MODIFY: Add Montserrat fonts, update metadata
│   ├── globals.css                   # MODIFY: Add design tokens (colors, spacing)
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx              # NEW: Login page (Server Component)
│   └── auth/
│       └── callback/
│           └── route.ts              # NEW: OAuth callback Route Handler
├── components/
│   ├── login/
│   │   ├── LoginPage.tsx             # NEW: Login page client component
│   │   ├── LoginButton.tsx           # NEW: Google login button with states
│   │   └── AuthError.tsx             # NEW: Error message display
│   ├── shared/
│   │   ├── Header.tsx                # NEW: App header with logo + language selector
│   │   ├── Footer.tsx                # NEW: App footer with copyright
│   │   └── LanguageSelector.tsx      # NEW: Language dropdown trigger
│   └── icons/
│       ├── GoogleIcon.tsx            # NEW: Google SVG icon component
│       ├── ChevronDownIcon.tsx       # NEW: Chevron down SVG icon component
│       └── SpinnerIcon.tsx           # NEW: Loading spinner icon
├── libs/
│   └── supabase/
│       ├── client.ts                 # EXISTS: Browser Supabase client
│       ├── server.ts                 # EXISTS: Server Supabase client
│       └── middleware.ts             # EXISTS: Middleware Supabase client
├── types/
│   └── auth.ts                       # NEW: Auth-related TypeScript types
├── tests/
│   └── setup.ts                      # NEW: Vitest setup (jest-dom imports)
middleware.ts                          # NEW: Root middleware for session management
vitest.config.ts                       # NEW: Vitest configuration
public/
└── assets/
    ├── login-bg.webp                 # NEW: Background artwork (from design team / Figma export)
    ├── root-further-logo.png         # NEW: Copy from .momorph assets
    └── logo-saa.png                  # NEW: Copy from .momorph assets
```

### Dependencies

| Package | Version | Purpose | Status |
|---------|---------|---------|--------|
| @supabase/ssr | ^0.8.0 | SSR auth helpers | Installed |
| @supabase/supabase-js | ^2.90.1 | Supabase client | Installed |
| next | 15.5.9 | Framework | Installed |
| vitest | ^3 | Unit/integration test runner | **New devDep** |
| @vitejs/plugin-react | ^4 | React support for Vitest | **New devDep** |
| @testing-library/react | ^16 | Component testing utilities | **New devDep** |
| @testing-library/jest-dom | ^6 | DOM assertion matchers | **New devDep** |
| jsdom | ^26 | DOM environment for Vitest | **New devDep** |

> Testing dependencies are new but required by constitution (Principle V: TDD). msw (Mock Service Worker) is optional — Supabase client mocking can be done with Vitest's `vi.mock()`.

---

## Implementation Strategy

### Phase 0: Asset Preparation
- Copy media assets from `.momorph/specs/GzbNeVGJHz-login/assets/` to `public/assets/`
- Obtain the background artwork from design team or export from Figma (full-resolution)
- Optimize images: convert large PNGs to WebP where appropriate

### Phase 1: Foundation (Setup & Infrastructure)
- **Test Setup**: Install vitest + RTL + jest-dom as devDependencies. Add `"test": "vitest", "test:run": "vitest run"` scripts to `package.json`. Create `vitest.config.ts` (jsdom environment, `@/*` path alias, setup file). Create `src/tests/setup.ts` with jest-dom imports.
- **Middleware**: Create root `middleware.ts` using existing `src/libs/supabase/middleware.ts` helper for session refresh. Configure matcher to protect all routes **except**: `/login`, `/auth/callback`, `/_next/static`, `/_next/image`, `/favicon.ico`, `/assets/*`. Unauthenticated requests to protected routes redirect to `/login`.
- **Fonts**: Add Montserrat (weight 400, 500, 700) and Montserrat Alternates (weight 700) via `next/font/google` in `src/app/layout.tsx`. Apply as CSS variables (`--font-montserrat`, `--font-montserrat-alt`).
- **Design Tokens**: Add CSS custom properties to `globals.css` for login screen colors (`--color-bg-primary`, `--color-btn-login-bg`, etc.), spacing, and typography tokens from design-style.md.
- **Types**: Create `src/types/auth.ts` with `AuthError` type, `LoginState` type (loading/error/idle), and callback search params type.
- **Metadata**: Update `layout.tsx` metadata (title: "Sun Annual Awards 2025", description for SAA 2025). Keep existing Geist fonts alongside Montserrat.

### Phase 2: Core Features — US1 Google Login (P1)

**Step 2a: Shared Components (Header & Footer)** — must be created first since LoginPage composes them.
- **Header**: Create `src/components/shared/Header.tsx` — fixed header with logo (`next/image`), semi-transparent background (`bg-[#0B0F12]/80`), backdrop blur, flex layout with space-between. Accepts `languageSelector` as a slot/child.
- **Footer**: Create `src/components/shared/Footer.tsx` — copyright footer with border-top divider, centered text. Props: `copyrightText` (string, default: "Bản quyền thuộc về Sun* © 2025").
- **Language Selector**: Create `src/components/shared/LanguageSelector.tsx` — button with flag image (`next/image` for `flag-vn.svg`), label "VN", ChevronDownIcon. Click handler toggles open state (dropdown UI deferred).
- **Icon Components**: Create `src/components/icons/GoogleIcon.tsx` (inline SVG), `src/components/icons/ChevronDownIcon.tsx` (inline SVG with rotation transition), `src/components/icons/SpinnerIcon.tsx` (animated CSS spinner).

**Step 2b: Auth Backend**
- **Auth Callback Route Handler**: Create `src/app/auth/callback/route.ts` — validates `code` search param, exchanges code for session via `supabase.auth.exchangeCodeForSession()`, redirects to `/` on success or `/login?error=auth_error` on failure.

**Step 2c: Login Page & Components**
- **Login Page Server Component**: Create `src/app/(auth)/login/page.tsx` — checks session via server Supabase client; if authenticated redirects to `/`; reads `error` search param and passes to client; renders `<LoginPage />`.
- **Login Page Client Component**: Create `src/components/login/LoginPage.tsx` (`'use client'`) — renders the full hero layout:
  - Background image layer (`next/image`, absolute positioned, `priority` loading)
  - Left gradient overlay div (`linear-gradient(90deg, ...)`)
  - Bottom gradient overlay div (`linear-gradient(0deg, ...)`)
  - Hero content section (key visual image, description text, login button)
  - Composes `<Header>`, `<Footer>`, `<LoginButton>`, `<AuthError>`
- **Login Button**: Create `src/components/login/LoginButton.tsx` — calls `createBrowserClient().auth.signInWithOAuth({ provider: 'google', options: { redirectTo: '{origin}/auth/callback' } })`. Manages loading/disabled/error states. Prevents double-click.
- **Auth Error**: Create `src/components/login/AuthError.tsx` — displays inline error below login button. Auto-dismisses after 5 seconds. Fade-in/out animation. ARIA: `role="alert"`, `aria-live="polite"`.

> **Route architecture**: The login page lives at `/login` (via route group `(auth)`). The root middleware redirects unauthenticated users from `/` and all other protected routes to `/login`. Authenticated users visiting `/login` are redirected to `/` by the server component.

### Phase 3: Extended Features — US2 Language Selection (P2)
- Language selector click handler (open/close state with `useState`)
- Cookie-based locale persistence (read/write `locale` cookie via `document.cookie` or a utility function)
- i18n text mapping for login screen strings: hero description, button text, footer text (Vietnamese default, English as second language)
- Dropdown menu implementation deferred to shared component spec (LanguageSelector only shows the trigger button for now)

### Phase 4: Responsive & Polish — US3 (P3)
- Responsive breakpoints: mobile (< 640px), tablet (640-1023px), desktop (>= 1024px) — apply per-component responsive changes from design-style.md
- Background image optimization (`priority` loading, WebP format, responsive `sizes` attribute)
- Hover/focus/active states for all interactive elements (LoginButton: 6 states, LanguageSelector: 4 states — all CSS values in design-style.md)
- Keyboard navigation: Tab order (LanguageSelector -> LoginButton), Enter/Space activation, visible focus outlines
- ARIA attributes: `role`, `aria-label`, `aria-busy`, `aria-disabled`, `aria-haspopup`, `aria-expanded` per spec.md accessibility section
- Page load fade-in animation for background image (opacity 0→1, 300ms ease-out)
- Core Web Vitals optimization: LCP < 2.5s (font preload, image priority, minimal JS bundle)
- **Cookies-disabled handling**: Detect via `navigator.cookieEnabled` check in LoginPage; if disabled, show a warning banner above the login button explaining that cookies are required for authentication

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Background artwork not available | Medium | Medium | Use placeholder dark gradient; request asset from design team early |
| Google OAuth config not set up in Supabase | Medium | High | Verify Supabase dashboard has Google provider enabled before Phase 2 |
| Montserrat font loading impacts LCP | Low | Medium | Use `next/font` with `display: swap` and preload |
| Cloudflare Workers incompatibility with auth flow | Low | High | Test callback route on `yarn preview` early in Phase 2 |

### Estimated Complexity

- **Frontend**: Medium — Multiple components with gradient overlays, responsive layout, and state management
- **Backend**: Low — Single Route Handler + middleware (Supabase handles the heavy lifting)
- **Testing**: Medium — OAuth flow mocking, component states, responsive behavior

---

## Integration Testing Strategy

### Test Scope

- [x] **Component/Module interactions**: LoginButton -> signInWithOAuth -> redirect flow; AuthError display on failure
- [x] **External dependencies**: Supabase Auth (Google OAuth provider), /auth/callback code exchange
- [ ] **Data layer**: N/A — no direct DB operations
- [x] **User workflows**: Login success flow, login failure flow, already-authenticated redirect

### Test Categories

| Category | Applicable? | Key Scenarios |
|----------|-------------|---------------|
| UI <-> Logic | Yes | Login button click triggers OAuth, loading state shows, error displays on failure |
| Service <-> Service | Yes | Callback route exchanges code via Supabase, middleware refreshes session |
| App <-> External API | Yes | Supabase Auth Google provider (mock in tests) |
| App <-> Data Layer | No | N/A |
| Cross-platform | Yes | Responsive layout on mobile/tablet/desktop |

### Test Environment

- **Environment type**: Local (Supabase local via `make up`) + Vitest test runner
- **Test data strategy**: Mocked Supabase Auth responses for unit tests; local Supabase for integration tests
- **Isolation approach**: Fresh state per test (mock reset), no persistent auth state between tests

### Mocking Strategy

| Dependency Type | Strategy | Rationale |
|-----------------|----------|-----------|
| Supabase Auth client | Mock | Cannot trigger real Google OAuth in automated tests |
| /auth/callback route | Integration test with mocked Supabase | Verify code exchange logic without real Google tokens |
| next/navigation | Mock (redirect, useRouter) | Standard Next.js test pattern |
| next/image | Pass-through | No need to mock image optimization in tests |

### Test Scenarios Outline

1. **Happy Path**
   - [ ] Unauthenticated user sees login page with all components rendered
   - [ ] Clicking "LOGIN With Google" calls `signInWithOAuth` and shows loading state
   - [ ] `/auth/callback` with valid code creates session and redirects to `/`
   - [ ] Already-authenticated user visiting `/login` is redirected to `/`

2. **Error Handling**
   - [ ] `/auth/callback` with missing code returns error redirect
   - [ ] OAuth failure shows inline error message with "Try again" action
   - [ ] Error auto-dismisses after 5 seconds
   - [ ] Network failure shows appropriate error state

3. **Edge Cases**
   - [ ] Double-click on login button (prevented by disabled state)
   - [ ] Login page renders correctly at 320px, 768px, 1024px, 1440px widths
   - [ ] Keyboard navigation: Tab to language selector -> Tab to login button -> Enter to activate
   - [ ] Login button has correct ARIA attributes in all states

### Tooling & Framework

- **Test framework**: Vitest + React Testing Library
- **Supporting tools**: @testing-library/jest-dom for assertions, `vi.mock()` for Supabase client mocking
- **CI integration**: `yarn test:run` in pre-merge checks (constitution requirement)

### Coverage Goals

| Area | Target | Priority |
|------|--------|----------|
| Auth flow (login, callback, redirect) | 90%+ | High |
| UI components (LoginButton, AuthError, Header, Footer) | 80%+ | High |
| Responsive layout | Visual regression | Medium |
| Language selection (P2) | 70%+ | Low |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed and understood
- [x] `spec.md` approved (3 rounds of review completed)
- [x] `design-style.md` complete with all visual specs
- [ ] Google OAuth provider enabled in Supabase dashboard
- [ ] Background artwork image obtained from design team

### External Dependencies

- **Supabase Auth**: Google OAuth provider must be configured with correct redirect URL (`{app_url}/auth/callback`)
- **Google Cloud Console**: OAuth consent screen and credentials must be configured with the app's domain
- **Figma**: Background artwork export (high-res, ideally WebP format)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Review** tasks.md for parallelization opportunities
3. **Begin** implementation following task order (Phase 0 -> 1 -> 2 -> 3 -> 4)

---

## Notes

- The `(auth)` route group in Next.js App Router creates a segment without affecting the URL — `/login` not `/(auth)/login`.
- The login page uses a split architecture: Server Component for session check (fast, secure), Client Component for the interactive UI (button click, loading state).
- The Header and Footer are created as shared components from the start since they appear on multiple screens (per Figma design).
- Language dropdown menu implementation is intentionally deferred — the LanguageSelector component in this plan only handles the trigger button. The dropdown overlay will be implemented when the Dropdown-ngon ngu screen (screen_id: `hUyaaugye2`) is specified.
- **SVG icons** (GoogleIcon, ChevronDownIcon, SpinnerIcon) are implemented as **inline SVG React components** — the SVG markup is embedded directly in the `.tsx` files, sourced from the `.momorph/specs/GzbNeVGJHz-login/assets/` directory. They are NOT served from `public/assets/`. Only raster images (PNG/WebP) go in `public/assets/`.
- **Testing dependencies** (vitest, @testing-library/react, jest-dom, jsdom) are the only new packages needed. Core auth functionality uses the existing `@supabase/ssr` + `@supabase/supabase-js` + `next` stack.
- Vitest is chosen over Jest because it has native ESM support, faster startup, and better compatibility with Next.js 15 + React 19.
