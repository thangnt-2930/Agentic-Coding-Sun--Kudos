# Tasks: Login

**Frame**: `GzbNeVGJHz-login`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3)
- **|**: File path affected by this task

---

## Phase 1: Setup (Assets & Project Configuration)

**Purpose**: Asset preparation and project scaffolding

- [x] T001 Copy raster assets from `.momorph/specs/GzbNeVGJHz-login/assets/` to `public/assets/` (logo-saa.png, root-further-logo.png). Obtain or create placeholder for background artwork (login-bg.webp) | public/assets/
- [x] T002 Install testing devDependencies: vitest, @vitejs/plugin-react, @testing-library/react, @testing-library/jest-dom, jsdom. Add `"test": "vitest"` and `"test:run": "vitest run"` scripts to package.json | package.json
- [x] T003 [P] Create Vitest configuration with jsdom environment, `@/*` path alias resolution, and setup file reference | vitest.config.ts
- [x] T004 [P] Create Vitest setup file with `@testing-library/jest-dom` imports | src/tests/setup.ts

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Core infrastructure required by ALL user stories

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Add Montserrat (weights 400, 500, 700) and Montserrat Alternates (weight 700) via `next/font/google`. Export as CSS variables `--font-montserrat` and `--font-montserrat-alt`. Update metadata (title: "Sun Annual Awards 2025"). Keep existing Geist fonts | src/app/layout.tsx
- [x] T006 [P] Add CSS custom properties for design tokens from design-style.md: colors (--color-bg-primary: #00101A, --color-header-bg, --color-btn-login-bg: #FFEA9E, --color-btn-login-text: #00101A, --color-divider: #2E3940, --color-text-white: #FFFFFF), spacing (--spacing-page-x: 144px, --spacing-header-x: 144px, etc.), border/radius (--radius-btn: 8px, --radius-lang-btn: 4px), and font-family variables | src/app/globals.css
- [x] T007 [P] Create auth-related TypeScript types: `AuthError` type (message, code), `LoginState` union type ('idle' | 'loading' | 'error'), callback search params type (`{ code?: string; error?: string }`) | src/types/auth.ts
- [x] T008 Create root middleware using existing `src/libs/supabase/middleware.ts` helper. Configure matcher to protect all routes EXCEPT: `/login`, `/auth/callback`, `/_next/static`, `/_next/image`, `/favicon.ico`, `/assets/*`. Redirect unauthenticated requests to `/login` | middleware.ts

**Checkpoint**: Foundation ready — user story implementation can begin

---

## Phase 3: User Story 1 — Google Login (Priority: P1) MVP

**Goal**: Users can authenticate via Google OAuth and be redirected to the Homepage

**Independent Test**: Navigate to `/login`, click "LOGIN With Google", complete Google OAuth, verify redirect to `/` with valid session

### Icons (US1)

- [x] T009 [P] [US1] Create GoogleIcon component as inline SVG React component (24x24), sourced from `.momorph/specs/GzbNeVGJHz-login/assets/google-icon.svg` | src/components/icons/GoogleIcon.tsx
- [x] T010 [P] [US1] Create SpinnerIcon component as animated CSS spinner (24x24), using Tailwind `animate-spin` | src/components/icons/SpinnerIcon.tsx
- [x] T011 [P] [US1] Create ChevronDownIcon component as inline SVG (24x24), with `className` prop for rotation transition (200ms ease-in-out) | src/components/icons/ChevronDownIcon.tsx

### Shared Components (US1)

- [x] T012 [P] [US1] Create Footer component: full-width, `padding: 40px 90px`, `border-top: 1px solid #2E3940`, flex centered. Renders copyright text "Bản quyền thuộc về Sun* © 2025" in Montserrat Alternates 16px/24px bold white. Accept `copyrightText` prop with default value | src/components/shared/Footer.tsx
- [x] T013 [P] [US1] Create LanguageSelector component: button with flag image (next/image, flag-vn.svg 24x24), label "VN" (Montserrat 16px/24px bold white), ChevronDownIcon (24x24). States: default (transparent bg), hover (rgba(255,255,255,0.1)), focus (outline). Click toggles `isOpen` state (chevron rotates 180deg). ARIA: `role="button"`, `aria-haspopup="listbox"`, `aria-expanded`, `aria-label="Select language"` | src/components/shared/LanguageSelector.tsx
- [x] T014 [US1] Create Header component: `position: fixed`, `top: 0`, `width: 100%`, `height: 80px`, `padding: 12px 144px`, `bg: rgba(11,15,18,0.8)`, `backdrop-filter: blur(8px)`, `z-index: 10`, flex space-between. Left: SAA logo (next/image, logo-saa.png, 52x56). Right: `<LanguageSelector />`. Uses `@/*` imports | src/components/shared/Header.tsx

### Auth Backend (US1)

- [x] T015 [US1] Create OAuth callback Route Handler: GET handler that reads `code` from searchParams, calls `supabase.auth.exchangeCodeForSession(code)` using server client, redirects to `/` on success, redirects to `/login?error=auth_callback_error` on failure or missing code. Thin handler — no business logic beyond exchange + redirect | src/app/auth/callback/route.ts

### Login Page Components (US1)

- [x] T016 [US1] Create AuthError component: conditional render when `error` prop is non-null. Displays error message in styled container (max-w: 480px, mt: 16px, padding: 12px 16px, bg: rgba(239,68,68,0.1), border: 1px solid rgba(239,68,68,0.3), radius: 8px, text: #FCA5A5 14px/20px Montserrat 500). Auto-dismisses after 5 seconds via `useEffect` + `setTimeout`. Fade-in/out animation (opacity 200ms ease-out). ARIA: `role="alert"`, `aria-live="polite"` | src/components/login/AuthError.tsx
- [x] T017 [US1] Create LoginButton component: `width: 305px`, `height: 60px`, `bg: #FFEA9E`, `radius: 8px`, `padding: 16px 24px`, flex row with `gap: 8px`. Text "LOGIN With Google" (Montserrat 22px/28px bold #00101A) on left, GoogleIcon on right. On click: set loading state, call `createBrowserClient().auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin + '/auth/callback' } })`. States: default, hover (#FFF0B8 + shadow + translateY(-1px)), active (scale(0.98) #F5E08E), disabled (opacity 0.6), focus (outline 2px #FFEA9E), loading (SpinnerIcon replaces GoogleIcon, text "Logging in...", disabled). Prevent double-click via disabled state. Transitions: 150ms ease-in-out | src/components/login/LoginButton.tsx
- [x] T018 [US1] Create LoginPage client component (`'use client'`): Full-screen layout composing all layers. Structure: relative container (min-h-screen, bg: #00101A, overflow: hidden) containing: (1) Background image via next/image (absolute, inset-0, object-cover, priority), (2) Left gradient overlay div (absolute, linear-gradient 90deg #00101A→transparent), (3) Bottom gradient overlay div (absolute, linear-gradient 0deg #00101A→transparent), (4) Header component, (5) Hero section (relative, z-5, px:144, py:96): Key Visual image (next/image, 451x200), description text (Montserrat 20px/40px bold white), LoginButton, AuthError (conditional), (6) Footer component. Accept `error` prop (string | null) from server component | src/components/login/LoginPage.tsx
- [x] T019 [US1] Create login page Server Component: Check session via `createServerClient()` + `supabase.auth.getUser()`. If authenticated, call `redirect('/')`. If not, read `error` searchParam from URL. Render `<LoginPage error={error} />` | src/app/(auth)/login/page.tsx

### Tests (US1)

- [x] T020 [P] [US1] Write unit tests for LoginButton: renders with correct text and icon, shows loading state on click (SpinnerIcon + "Logging in..."), calls signInWithOAuth with correct params, prevents double-click, has correct ARIA attributes in each state | src/components/login/__tests__/LoginButton.test.tsx
- [x] T021 [P] [US1] Write unit tests for AuthError: renders error message, auto-dismisses after 5 seconds, has role="alert", fades in on mount | src/components/login/__tests__/AuthError.test.tsx
- [x] T022 [P] [US1] Write integration test for auth callback route: valid code exchanges session and redirects to `/`, missing code redirects to `/login?error=...`, exchange failure redirects to `/login?error=...` | src/app/auth/callback/__tests__/route.test.ts
- [x] T023 [US1] Write integration test for login page: unauthenticated user sees all components (header, hero, button, footer), authenticated user is redirected to `/`, error param displays AuthError component | src/app/(auth)/login/__tests__/page.test.tsx

**Checkpoint**: User Story 1 complete — users can login via Google OAuth

---

## Phase 4: User Story 2 — Language Selection (Priority: P2)

**Goal**: Users can switch the application language via the header language selector

**Independent Test**: Click the language selector on the login page, verify dropdown opens (trigger state), verify locale cookie is set

### Implementation (US2)

- [x] T024 [US2] Create i18n translations object for login screen strings (Vietnamese default, English alternate): hero description, button text ("LOGIN With Google"), footer copyright, error messages. Export as typed constant with locale keys | src/libs/i18n/login-translations.ts
- [x] T025 [US2] Create locale cookie utility: `getLocale()` reads `locale` cookie (default: 'vi'), `setLocale(locale)` writes cookie with 1-year expiry. Use `document.cookie` for client-side access | src/libs/i18n/locale.ts
- [x] T026 [US2] Update LanguageSelector to read current locale from cookie, display corresponding flag and label. On click, toggle open state. Wire up locale change to `setLocale()` + page refresh. Note: full dropdown menu UI deferred to language dropdown spec — for now, clicking toggles between 'vi' and 'en' | src/components/shared/LanguageSelector.tsx
- [x] T027 [US2] Update LoginPage to read locale and pass translated strings to child components (hero description, button text, footer text) using the translations object | src/components/login/LoginPage.tsx

### Tests (US2)

- [x] T028 [P] [US2] Write unit tests for locale utility: getLocale returns 'vi' by default, setLocale writes cookie, getLocale reads set cookie | src/libs/i18n/__tests__/locale.test.ts
- [x] T029 [US2] Write unit tests for LanguageSelector: renders current locale flag/label, toggles open state on click, changes locale on selection | src/components/shared/__tests__/LanguageSelector.test.tsx

**Checkpoint**: User Stories 1 & 2 complete — login works with language switching

---

## Phase 5: User Story 3 — Responsive & Polish (Priority: P3)

**Goal**: Login page renders correctly on mobile, tablet, and desktop with polished interactions

**Independent Test**: Open login page at 320px, 768px, 1024px, 1440px widths and verify layout adapts per design-style.md responsive specs

### Responsive (US3)

- [x] T030 [P] [US3] Add responsive styles to Header: mobile (px: 16px, height: auto), tablet (px: 48px). Use Tailwind responsive prefixes `sm:`, `md:`, `lg:` | src/components/shared/Header.tsx
- [x] T031 [P] [US3] Add responsive styles to Footer: mobile (px: 16px, py: 24px), tablet (px: 48px, py: 32px) | src/components/shared/Footer.tsx
- [x] T032 [US3] Add responsive styles to LoginPage: mobile (hero px: 16px py: 48px, key visual max-w: 280px, text 16px/28px, button w: 100%), tablet (hero px: 48px py: 64px, key visual w: 350px). Add responsive `sizes` attribute to background image | src/components/login/LoginPage.tsx

### Accessibility & Interactions (US3)

- [x] T033 [P] [US3] Add hover/focus/active transition styles to LoginButton per design-style.md (6 states with specific CSS values). Ensure visible focus outline (2px solid #FFEA9E, offset 2px). Verify `tabIndex` and keyboard activation (Enter/Space) | src/components/login/LoginButton.tsx
- [x] T034 [P] [US3] Add ARIA attributes to LoginPage per spec.md accessibility section: background images `aria-hidden="true"`, tab order (LanguageSelector -> LoginButton), verify all interactive elements have visible focus indicators | src/components/login/LoginPage.tsx
- [x] T035 [P] [US3] Add page load fade-in animation for background image (opacity 0→1, 300ms ease-out). Add cookies-disabled detection via `navigator.cookieEnabled` — show warning banner above login button if disabled | src/components/login/LoginPage.tsx

### Performance (US3)

- [x] T036 [US3] Optimize Core Web Vitals: verify `next/image` uses `priority` on background and key visual, verify `next/font` uses `display: swap`, check bundle size with `yarn build`, target LCP < 2.5s. Test with `yarn preview` on Cloudflare | src/app/(auth)/login/page.tsx

### Tests (US3)

- [x] T037 [US3] Write snapshot/visual tests for responsive layout: verify LoginPage renders correctly at 320px, 768px, 1024px, 1440px. Verify Header and Footer responsive padding changes | src/components/login/__tests__/LoginPage.responsive.test.tsx

**Checkpoint**: All user stories complete — login is fully responsive, accessible, and performant

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements affecting multiple components

- [x] T038 [P] Run `yarn lint` and fix any ESLint warnings/errors across all new files
- [x] T039 [P] Run `yarn build` and verify successful build with no TypeScript errors
- [x] T040 [P] Run `yarn test:run` and verify all tests pass
- [x] T041 Review all new files for constitution compliance: < 200 lines/file, `@/*` imports, no `any` types, kebab-case files, PascalCase components
- [x] T042 Test full auth flow end-to-end: `make up` → `make dev` → navigate to `/login` → click Google login → verify callback → verify redirect to `/`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundation)**: Depends on Phase 1 (T002 must complete before T005-T008)
- **Phase 3 (US1 - Login)**: Depends on Phase 2 completion. Within Phase 3: Icons (T009-T011) and Footer (T012) are parallel → Header (T014) depends on LanguageSelector (T013) → Auth callback (T015) is independent → LoginButton (T017) depends on Icons → LoginPage (T018) depends on all components → Server page (T019) depends on LoginPage → Tests (T020-T023) after their implementations
- **Phase 4 (US2 - Language)**: Depends on Phase 3 (US1) completion
- **Phase 5 (US3 - Responsive)**: Depends on Phase 4 (US2) completion
- **Phase 6 (Polish)**: Depends on all user stories complete

### Within Each User Story

- Icon components before components that use them
- Shared components before page components that compose them
- Backend route handlers can run in parallel with frontend components
- Tests written alongside or after their corresponding implementation
- Story complete before moving to next priority

### Parallel Opportunities

**Phase 1**: T003 + T004 can run in parallel (after T002)
**Phase 2**: T006 + T007 can run in parallel (after T005)
**Phase 3**: T009 + T010 + T011 + T012 all parallel. T015 parallel with T013/T014. T020 + T021 + T022 parallel.
**Phase 4**: T028 parallel with T024/T025.
**Phase 5**: T030 + T031 + T033 + T034 + T035 all parallel.
**Phase 6**: T038 + T039 + T040 all parallel.

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 3 (User Story 1 — Google Login only)
3. **STOP and VALIDATE**: Run `yarn test:run`, manually test login flow
4. Deploy if ready — users can log in

### Incremental Delivery

1. Setup + Foundation → verify `yarn build` passes
2. Add User Story 1 (Login) → Test → Deploy
3. Add User Story 2 (Language) → Test → Deploy
4. Add User Story 3 (Responsive/Polish) → Test → Deploy

---

## Notes

- Commit after each task or logical group of tasks
- Run `yarn lint` and `yarn test:run` before moving to next phase
- Update spec.md if requirements change during implementation
- Mark tasks complete as you go: `[x]`
- Background artwork (login-bg.webp) may not be available — use a dark gradient placeholder and update later
- The `(auth)` route group creates a URL segment-free grouping: page is at `/login`, not `/(auth)/login`
- SVG icons are inline React components, NOT files in `public/assets/`
