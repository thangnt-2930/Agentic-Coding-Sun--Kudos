# Implementation Plan: Countdown - Prelaunch Page

**Frame**: `8PJQswPZmU-countdown-prelaunch`
**Date**: 2026-04-09
**Spec**: `specs/8PJQswPZmU-countdown-prelaunch/spec.md`

---

## Summary

Implement a full-screen countdown prelaunch page for SAA 2025. The page shows a live timer (days, hours, minutes) counting down to the event start date, with glassmorphism digit boxes, LED-style "Digital Numbers" font, and the same abstract artwork background as the Login screen. No header, no footer — standalone page. Auto-redirects to Homepage when countdown reaches zero.

**Existing codebase**: Login screen already implemented (Montserrat fonts, Supabase auth, middleware). Need to add: countdown route, "Digital Numbers" font, `NEXT_PUBLIC_EVENT_START_DATE` env var, and the countdown page + components.

---

## Technical Context

**Language/Framework**: TypeScript / Next.js 15 (App Router, React 19)
**Primary Dependencies**: React, TailwindCSS v4, next/image, next/font
**Database**: None (countdown is fully client-side)
**Testing**: Vitest + React Testing Library (already set up)
**State Management**: React useState + useEffect (local only)
**API Style**: No API needed — event date from env var

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

| # | Principle | Compliance | How |
|---|-----------|------------|-----|
| I | Clean Architecture | ✅ | Feature-based folder `src/components/countdown/`, `@/*` imports, < 200 lines/file |
| II | Next.js & Supabase Best Practices | ✅ | Client Component with `'use client'` (needs useState/setInterval), no server data fetching needed |
| III | Responsive & Accessible UI | ✅ | 3 breakpoints, aria-live for timer, aria-label for units, h1 for title |
| IV | Secure Coding (OWASP) | ✅ | No user input, no secrets — only reads NEXT_PUBLIC_ env var |
| V | Test-Driven Development | ✅ | Vitest for countdown logic, RTL for component rendering |
| VI | Performance & Optimization | ✅ | next/image priority, next/font for Digital Numbers, efficient setInterval |
| VII | Error Handling & Observability | ✅ | "Coming Soon" fallback for missing config, immediate redirect for expired events |
| VIII | Code Review & Documentation | ✅ | PR references spec, inline docs for timer logic |

**Violations (if any)**:

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| Adding "Digital Numbers" font as local file | Not on Google Fonts; required by design spec for LED digit display | CSS-only approach lacks authentic LED look |

---

## Architecture Decisions

### Frontend Approach

- **Component Structure**: Feature-based — countdown-specific components in `src/components/countdown/`
- **Styling Strategy**: TailwindCSS v4 utility classes. Glassmorphism via absolute-positioned background div (opacity on bg only, not on digit text).
- **Data Fetching**: No server data — reads `NEXT_PUBLIC_EVENT_START_DATE` env var client-side.
- **Page Architecture**:
  - `src/app/countdown/page.tsx` — Client Component: reads env var, runs countdown timer, composes UI
  - `src/components/countdown/CountdownTimer.tsx` — Timer logic + display (days/hours/minutes)
  - `src/components/countdown/CountdownUnit.tsx` — Single unit (digit row + label)
  - `src/components/countdown/DigitBox.tsx` — Glassmorphism box with single LED digit
  - `src/hooks/use-countdown.ts` — Custom hook: countdown logic (setInterval, cleanup, redirect)

### Key Technical Decision: Digit Box Glassmorphism

The digit box has `opacity: 0.5` on the **background rectangle only** (not the container). This means:
- Container: `position: relative`, no opacity
- Inner div (absolute): `opacity: 0.5`, gradient bg, border, backdrop-blur
- Digit text: sits on top at full opacity

---

## Project Structure

### Source Code (affected areas)

```text
src/
├── app/
│   ├── countdown/
│   │   └── page.tsx                   # NEW: Countdown page (Client Component)
│   ├── layout.tsx                     # MODIFY: Add Digital Numbers font
│   └── globals.css                    # NO CHANGES — existing tokens (--color-bg-primary, --color-btn-login-bg=#FFEA9E) reused
├── components/
│   └── countdown/
│       ├── CountdownTimer.tsx         # NEW: Timer container (3 units in flex row)
│       ├── CountdownUnit.tsx          # NEW: Single unit (digit row + label)
│       └── DigitBox.tsx              # NEW: Glassmorphism digit box
├── hooks/
│   └── use-countdown.ts              # NEW: Countdown timer logic hook
├── types/
│   └── countdown.ts                  # NEW: CountdownState type
src/app/page.tsx                       # MODIFY: Add event-date check — redirect to /countdown if event not started
src/hooks/__tests__/
│   └── use-countdown.test.ts          # NEW: Unit tests for countdown hook
src/components/countdown/__tests__/
│   └── CountdownTimer.test.tsx        # NEW: Component tests
src/app/countdown/__tests__/
│   └── page.test.tsx                  # NEW: Page integration test
public/
├── assets/
│   └── countdown-bg.png              # NEW: Background artwork (copy from .momorph assets)
└── fonts/
    └── DigitalNumbers-Regular.ttf    # NEW: Digital Numbers font file
.env.example                           # MODIFY: Add NEXT_PUBLIC_EVENT_START_DATE
```

### Dependencies

| Package | Version | Purpose | Status |
|---------|---------|---------|--------|
| react | 19.1.4 | Framework | Installed |
| next | 15.5.9 | Framework | Installed |
| vitest | ^4 | Testing | Installed |

> No new dependencies required. "Digital Numbers" is loaded as a local font file via `next/font/local`.

---

## Implementation Strategy

### Phase 0: Asset Preparation
- Copy background artwork from `.momorph/specs/8PJQswPZmU-countdown-prelaunch/assets/bg-image.png` to `public/assets/countdown-bg.png`
- Download "Digital Numbers" font (.ttf) and place in `public/fonts/DigitalNumbers-Regular.ttf`
- Add `NEXT_PUBLIC_EVENT_START_DATE` to `.env.example` and `.env`

### Phase 1: Foundation
- **Font (Digital Numbers)**: Add "Digital Numbers" via `next/font/local` in `layout.tsx`, export as CSS variable `--font-digital`.
- **Font (Montserrat italic)**: Update the existing `Montserrat()` config in `layout.tsx` to add `style: ['normal', 'italic']`. Currently only loads `normal` style — the countdown title requires `font-style: italic` at weight 700.
- **Types**: Create `src/types/countdown.ts` with `CountdownState` type (`{ days: number, hours: number, minutes: number }`).
- **Homepage redirect**: Modify `src/app/page.tsx` to check `NEXT_PUBLIC_EVENT_START_DATE` — if event hasn't started yet, redirect to `/countdown`. This is how authenticated users reach the countdown page after login (login → `/` → redirect to `/countdown`). No middleware changes needed — `/countdown` remains a protected (auth-required) route.
- **Env var**: Add `NEXT_PUBLIC_EVENT_START_DATE=2026-05-01T09:00:00+07:00` to `.env.example` and `.env`.

### Phase 2: Core Features — US1 Countdown Timer (P1)

**Step 2a: Countdown Hook**
- Create `src/hooks/use-countdown.ts`: accepts `targetDate: string`, returns `{ days, hours, minutes, isExpired }`. Uses `setInterval(1000)` with cleanup. Handles expired/missing date.

**Step 2b: UI Components**
- Create `DigitBox.tsx`: glassmorphism card (77x123px, relative container + absolute bg with opacity 0.5 + backdrop blur + gold border + gradient). Digit text in "Digital Numbers" font at full opacity.
- Create `CountdownUnit.tsx`: flex-col with digit row (two DigitBox components) + label text (DAYS/HOURS/MINUTES). Props: `value: number`, `label: string`.
- Create `CountdownTimer.tsx`: flex-row with 3 CountdownUnit components (gap: 60px). Props: `days`, `hours`, `minutes`.

**Step 2c: Countdown Page**
- Create `src/app/countdown/page.tsx` (`'use client'`): full-screen layout with background image (next/image priority), gradient overlay (18deg), title "Sự kiện sẽ bắt đầu sau" (Montserrat Bold Italic), CountdownTimer, and redirect logic via `useCountdown` hook. Handles "Coming Soon" fallback if env var missing.

### Phase 3: Responsive & Polish — US2 (P2)
- Responsive breakpoints: mobile (< 640px), tablet (640-1023px), desktop (>= 1024px)
- Scale digit boxes, fonts, gaps, and padding per design-style.md responsive table
- ARIA: `aria-live="polite"` on timer, `aria-label` on each unit, `aria-hidden="true"` on decorative elements
- Page load fade-in animation for background

### Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| "Digital Numbers" font not freely available | Medium | Medium | Source from open font libraries; fallback to `Courier New` monospace |
| Background image too large (3MB) | Low | Medium | Optimize to WebP; use next/image auto-optimization |
| setInterval drift over long periods | Low | Low | Recalculate from Date.now() each tick (not cumulative decrement) |
| Cloudflare Workers: no issue (page is fully client-side) | N/A | N/A | No server code needed |

### Estimated Complexity

- **Frontend**: Low-Medium — Countdown logic is simple; glassmorphism digit box is the main challenge
- **Backend**: None — fully client-side
- **Testing**: Low — pure function countdown logic + component rendering

---

## Integration Testing Strategy

### Test Scenarios Outline

1. **Happy Path**
   - [ ] Countdown page renders with correct title and timer values
   - [ ] Timer updates every second (digit values change)
   - [ ] All 6 digit boxes display glassmorphism effect

2. **Error Handling**
   - [ ] Missing env var shows "Coming Soon"
   - [ ] Expired event date triggers redirect
   - [ ] "00" displayed for zero values (not hidden)

3. **Edge Cases**
   - [ ] Countdown works correctly across midnight (23:59 → 00:00)
   - [ ] Large day counts (e.g., 99 days) display correctly
   - [ ] Timer cleanup on unmount (no memory leaks)

### Tooling

- **Test framework**: Vitest + React Testing Library (already set up)
- **Mocking**: `vi.useFakeTimers()` for setInterval testing
- **CI**: `yarn test:run`

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed
- [x] `spec.md` approved (2 rounds of review)
- [x] `design-style.md` complete
- [x] Login screen implemented (auth middleware in place)
- [ ] "Digital Numbers" font file obtained (.ttf or .woff2)
- [ ] Background artwork optimized (consider WebP conversion)

---

## Next Steps

After plan approval:

1. **Run** `/momorph.tasks` to generate task breakdown
2. **Begin** implementation (Phase 0 → 1 → 2 → 3)

---

## Notes

- This page is **standalone** — no Header or Footer components from the Login screen are reused.
- **Routing flow**: Login → `/` (homepage) → redirect to `/countdown` if event not started. The `/countdown` route is **protected** (auth required via middleware). No middleware changes needed.
- The `useCountdown` hook recalculates from `Date.now()` on each tick to avoid drift. It does NOT decrement a counter. **Note**: This uses client-side time, which could drift from server time if the user's clock is wrong. For MVP this is acceptable — server-side time sync can be added later via an API endpoint if needed.
- "Digital Numbers" is likely NOT on Google Fonts. Use `next/font/local` with a downloaded `.ttf` file. Fallback: `font-family: 'Digital Numbers', 'Courier New', monospace`.
- The title uses **Montserrat Bold Italic** — ensure the italic variant for weight 700 is loaded (already configured in layout.tsx from Login screen, but need to verify the `style: 'italic'` subsets are included).
- The page reuses the same background artwork style but with a **different gradient angle (18deg)** compared to the Login screen's 90deg/0deg gradients.
- The env var format: `NEXT_PUBLIC_EVENT_START_DATE=2026-05-01T09:00:00+07:00` (ISO 8601 with timezone).
