# Tasks: Countdown - Prelaunch Page

**Frame**: `8PJQswPZmU-countdown-prelaunch`
**Prerequisites**: plan.md (required), spec.md (required), design-style.md (required)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this belongs to (US1, US2)
- **|**: File path affected by this task

---

## Phase 1: Setup (Assets & Configuration)

**Purpose**: Asset preparation and environment configuration

- [ ] T001 Copy background artwork from `.momorph/specs/8PJQswPZmU-countdown-prelaunch/assets/bg-image.png` to `public/assets/countdown-bg.png` | public/assets/
- [ ] T002 [P] Download "Digital Numbers" font file (.ttf or .woff2) from an open font source and place in `public/fonts/DigitalNumbers-Regular.ttf`. If unavailable, create a CSS `@font-face` fallback to `'Courier New', monospace` | public/fonts/
- [ ] T003 [P] Add `NEXT_PUBLIC_EVENT_START_DATE=2026-05-01T09:00:00+07:00` to `.env.example` and `.env` (or `.env.development`) | .env.example

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Core infrastructure required before building the countdown page

**CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Add "Digital Numbers" font via `next/font/local` in layout.tsx. Import from `public/fonts/DigitalNumbers-Regular.ttf`, export as CSS variable `--font-digital`. Add to body className | src/app/layout.tsx
- [ ] T005 Update existing `Montserrat()` config in layout.tsx to add `style: ['normal', 'italic']` so the countdown title can use `font-style: italic` at weight 700 | src/app/layout.tsx
- [ ] T006 [P] Create countdown TypeScript types: `CountdownState` type (`{ days: number; hours: number; minutes: number }`), `CountdownConfig` type, and `TimeUnit` type (`{ value: number; label: string }`) | src/types/countdown.ts
- [ ] T007 Modify homepage `src/app/page.tsx` to check `NEXT_PUBLIC_EVENT_START_DATE` — if the date is in the future, redirect to `/countdown`. If in the past or not set, show the default homepage content. This is the routing bridge: Login → `/` → `/countdown` | src/app/page.tsx

**Checkpoint**: Foundation ready — countdown page can be built

---

## Phase 3: User Story 1 — Countdown Timer (Priority: P1) MVP

**Goal**: Display a live countdown timer with days, hours, and minutes until the event starts

**Independent Test**: Navigate to `/countdown`, verify timer shows days/hours/minutes, verify it updates every second, verify redirect when expired

### Hook (US1)

- [ ] T008 [US1] Create `useCountdown` custom hook: accepts `targetDate: string | undefined`, returns `{ days, hours, minutes, isExpired, isMissing }`. Internally uses `useState<CountdownState>` + `useEffect` with `setInterval(1000)`. Recalculates from `Date.now()` each tick (not cumulative). Cleans up interval on unmount. Returns `isMissing: true` if targetDate is undefined. Returns `isExpired: true` when countdown reaches zero | src/hooks/use-countdown.ts

### UI Components (US1)

- [ ] T009 [P] [US1] Create DigitBox component: relative container (77x123px, flex items-center justify-center). Inner absolute div for glassmorphism background (opacity: 0.5, `linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.1) 100%)`, `border: 0.75px solid #FFEA9E`, `border-radius: 12px`, `backdrop-filter: blur(24.96px)`). Digit text on top at full opacity in "Digital Numbers" font (73.73px, white). Props: `digit: string` | src/components/countdown/DigitBox.tsx
- [ ] T010 [P] [US1] Create CountdownUnit component: flex-col (gap: 21px, w: 175px, h: 192px). Top: digit row (flex-row, gap: 21px) with two DigitBox components for tens and ones digits. Bottom: label text (Montserrat 36px/48px bold white). Props: `value: number`, `label: string`. Pads value to 2 digits (`String(value).padStart(2, '0')`) | src/components/countdown/CountdownUnit.tsx
- [ ] T011 [US1] Create CountdownTimer component: flex-row (gap: 60px, items-center). Renders 3 CountdownUnit components: Days, Hours, Minutes. Props: `days: number`, `hours: number`, `minutes: number`. Adds `aria-live="polite"` on container, `aria-label` on each unit (e.g., "00 days") | src/components/countdown/CountdownTimer.tsx

### Countdown Page (US1)

- [ ] T012 [US1] Create countdown page (`'use client'`): full-screen layout (h-screen, flex-col, bg: #00101A, overflow: hidden). Layers: (1) Background image via next/image (absolute, inset-0, object-cover, priority, `countdown-bg.png`), (2) Gradient overlay div (absolute, `linear-gradient(18deg, #00101A 15.48%, rgba(0,18,29,0.46) 52.13%, rgba(0,19,32,0) 63.41%)`), (3) Content area (relative, z-5, flex-col items-center justify-center, h-full, px: 144px, py: 96px): title `<h1>` "Sự kiện sẽ bắt đầu sau" (Montserrat 36px/48px bold italic white center), CountdownTimer below (gap: 24px). Uses `useCountdown` hook. If `isExpired`, redirect to `/` via `router.push('/')`. If `isMissing`, show "Coming Soon" (same title style). Background images get `aria-hidden="true"` | src/app/countdown/page.tsx

### Tests (US1)

- [ ] T013 [P] [US1] Write unit tests for `useCountdown` hook: returns correct days/hours/minutes for a future date, returns `isExpired: true` for a past date, returns `isMissing: true` for undefined targetDate, updates values when interval ticks (use `vi.useFakeTimers()`), cleans up interval on unmount | src/hooks/__tests__/use-countdown.test.ts
- [ ] T014 [P] [US1] Write component tests for CountdownTimer: renders 3 units with correct labels (DAYS/HOURS/MINUTES), displays padded digits ("05" not "5"), has `aria-live="polite"` on container | src/components/countdown/__tests__/CountdownTimer.test.tsx
- [ ] T015 [US1] Write page integration test for countdown page: renders title and timer, shows "Coming Soon" when env var is missing, triggers redirect when expired (mock `useRouter`) | src/app/countdown/__tests__/page.test.tsx

**Checkpoint**: User Story 1 complete — countdown timer works with auto-redirect

---

## Phase 4: User Story 2 — Responsive & Polish (Priority: P2)

**Goal**: Countdown page renders correctly on mobile, tablet, and desktop with accessibility

**Independent Test**: Open countdown page at 320px, 768px, 1440px and verify layout adapts per design-style.md

### Responsive (US2)

- [ ] T016 [P] [US2] Add responsive styles to CountdownUnit and DigitBox: mobile (digit box 48x77px, font 40px, label 14px/20px, gap 12px), tablet (digit box 60x96px, font 56px, label 24px/32px, gap 16px). Use Tailwind responsive prefixes `sm:`, `md:`, `lg:` | src/components/countdown/CountdownUnit.tsx, src/components/countdown/DigitBox.tsx
- [ ] T017 [US2] Add responsive styles to countdown page: mobile (px: 16px, py: 48px, title 20px/28px, timer gap 16px), tablet (px: 48px, py: 64px, title 28px/36px, timer gap 32px). Add responsive `sizes` attribute to background image | src/app/countdown/page.tsx

### Accessibility & Animation (US2)

- [ ] T018 [P] [US2] Verify ARIA attributes: `aria-live="polite"` on timer container, `aria-label` on each CountdownUnit (dynamic: "05 hours"), `aria-hidden="true"` on background image and gradient overlay, `<h1>` for title | src/app/countdown/page.tsx, src/components/countdown/CountdownTimer.tsx
- [ ] T019 [P] [US2] Add page load fade-in animation for background image (opacity 0→1, 300ms ease-out via Tailwind `transition-opacity duration-300`) | src/app/countdown/page.tsx

### Validation (US2)

- [ ] T020 [US2] Run `yarn build` and verify countdown page builds successfully. Run `yarn test:run` and verify all countdown tests pass | src/app/countdown/page.tsx

**Checkpoint**: All user stories complete — countdown is responsive, accessible, and performant

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements

- [ ] T021 [P] Run `yarn lint` and fix any ESLint warnings/errors across countdown files
- [ ] T022 [P] Review all new files for constitution compliance: < 200 lines/file, `@/*` imports, no `any` types, kebab-case files, PascalCase components
- [ ] T023 Test full flow end-to-end: `make dev` → navigate to `/` → verify redirect to `/countdown` → verify timer displays and updates → verify digit boxes have glassmorphism effect

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundation)**: Depends on Phase 1 (T002 must complete before T004; T003 before T007)
- **Phase 3 (US1)**: Depends on Phase 2 completion. Within Phase 3: Hook (T008) first → DigitBox + CountdownUnit parallel (T009, T010) → CountdownTimer (T011) → Page (T012) → Tests (T013-T015)
- **Phase 4 (US2)**: Depends on Phase 3 completion
- **Phase 5 (Polish)**: Depends on all user stories complete

### Parallel Opportunities

**Phase 1**: T001 + T002 + T003 all parallel
**Phase 2**: T006 parallel with T004/T005
**Phase 3**: T009 + T010 parallel. T013 + T014 parallel.
**Phase 4**: T016 + T018 + T019 parallel.
**Phase 5**: T021 + T022 parallel.

---

## Implementation Strategy

### MVP First (Recommended)

1. Complete Phase 1 + 2 (Setup + Foundation)
2. Complete Phase 3 (User Story 1 — Countdown Timer only)
3. **STOP and VALIDATE**: Run `yarn test:run`, verify countdown displays correctly
4. Deploy if ready — users see countdown

### Incremental Delivery

1. Setup + Foundation → verify `yarn build` passes
2. Add User Story 1 (Countdown Timer) → Test → Deploy
3. Add User Story 2 (Responsive/Polish) → Test → Deploy

---

## Notes

- Commit after each task or logical group
- Run `yarn lint` and `yarn test:run` before moving to next phase
- Mark tasks complete as you go: `[x]`
- The "Digital Numbers" font may need to be sourced from an open font library — if unavailable, use a monospace fallback
- The `/countdown` route is **protected** (requires authentication via middleware)
- No Header or Footer — this is a standalone full-screen page
