# Feature Specification: Countdown - Prelaunch Page

**Frame ID**: `2268:35127`
**Frame Name**: `Countdown - Prelaunch page`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-04-09
**Status**: Draft

---

## Overview

The Countdown - Prelaunch page is a full-screen pre-event landing page for the Sun Annual Awards (SAA) 2025 application. It displays a live countdown timer showing the remaining days, hours, and minutes until the event begins. The page features the same colorful abstract artwork background as the Login screen, with a diagonal gradient overlay ensuring readability. This page is shown to authenticated users before the event starts.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Countdown Timer (Priority: P1)

An authenticated user visits the application before the event has started and sees a countdown showing when the event will begin.

**Why this priority**: This is the core purpose of the page — without the countdown, the prelaunch page has no function.

**Independent Test**: Navigate to the countdown page, verify the timer displays days/hours/minutes, and confirm it updates in real-time.

**Acceptance Scenarios**:

1. **Given** the user is authenticated and the event has not started, **When** they visit the application, **Then** they see the Countdown - Prelaunch page with the title "Sự kiện sẽ bắt đầu sau" and a countdown timer.
2. **Given** the countdown page is displayed, **When** one minute passes, **Then** the minutes value decrements by 1 and the display updates automatically.
3. **Given** the countdown shows "00 DAYS 00 HOURS 01 MINUTES", **When** the timer reaches zero, **Then** the user is redirected to the Homepage SAA (or the page refreshes to show the main content).
4. **Given** the event target date/time is configured server-side, **When** the countdown page loads, **Then** it calculates the remaining time from the current moment to the target date.
5. **Given** the timer values, **When** days reaches 0, **Then** "00" is displayed for DAYS (not hidden).

---

### User Story 2 - Responsive Countdown Display (Priority: P2)

A user views the countdown page on a mobile or tablet device.

**Why this priority**: Responsive support is important but secondary to the core countdown functionality.

**Independent Test**: Open the countdown page at 320px, 768px, and 1440px widths and verify the layout adapts.

**Acceptance Scenarios**:

1. **Given** the user is on a mobile device (< 640px), **When** they view the countdown page, **Then** the digit boxes scale down, the title font decreases, and the timer remains readable.
2. **Given** the user is on a tablet (640-1024px), **When** they view the countdown page, **Then** the layout uses intermediate sizes proportionally.

---

### Edge Cases

- What happens when the event has already started (countdown reaches 0)? Redirect to the Homepage or show "Event has started!" message.
- What happens if the target date is not configured? Show "Coming Soon" placeholder instead of a countdown.
- What happens if the user's system clock is significantly wrong? The countdown should be calculated from server time, not client time.
- What happens during the exact transition of digits (e.g., 59 minutes → 00 minutes)? Ensure hours increment simultaneously and digits don't flicker.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| BG Image | 2268:35129 | Full-bleed background artwork (colorful abstract) | Decorative only |
| Cover | 2268:35130 | Diagonal gradient overlay (18deg) | Decorative only |
| Title | 2268:35137 | "Sự kiện sẽ bắt đầu sau" centered heading | Static text |
| Timer Container | 2268:35138 | Flex row containing 3 countdown units | Updates every minute |
| 1_Days | 2268:35139 | Two glassmorphism digit boxes + "DAYS" label | Auto-updates |
| 2_Hours | 2268:35144 | Two glassmorphism digit boxes + "HOURS" label | Auto-updates |
| 3_Minutes | 2268:35149 | Two glassmorphism digit boxes + "MINUTES" label | Auto-updates |
| Digit Box | 186:2619 (component) | Glassmorphism card (77x123px, gold border, backdrop blur) | Contains single digit |

### Navigation Flow

- **From**: Login page (after successful authentication, if event not started) / Direct URL
- **To**: Homepage SAA (when event starts / countdown reaches 0)
- **Triggers**: Countdown reaching zero auto-redirects

### Visual Requirements

- **Responsive breakpoints**: Mobile (< 640px), Tablet (640-1024px), Desktop (>= 1024px)
- **Animations/Transitions**: Digit flip/fade animation on value change (300ms ease-out)
- **Accessibility**:
  - Timer values: `aria-live="polite"` on the timer container for screen reader updates
  - Title: semantic `<h1>` tag
  - Digit boxes: `aria-label` on each unit (e.g., "00 days", "05 hours", "20 minutes")
  - Background images: `aria-hidden="true"` (decorative)
- **Detailed visual specs**: See `design-style.md`

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a countdown timer showing days, hours, and minutes until the event start date.
- **FR-002**: Timer MUST update automatically every minute (or every second for a more dynamic feel).
- **FR-003**: System MUST calculate remaining time based on a configured event target date/time.
- **FR-004**: When the countdown reaches zero, the system MUST redirect the user to the Homepage.
- **FR-005**: Each digit MUST be displayed in its own glassmorphism box (2 boxes per unit, 6 total).
- **FR-006**: Title text MUST display "Sự kiện sẽ bắt đầu sau" in Montserrat Bold Italic, centered above the timer.
- **FR-007**: System MUST show "00" for any unit that has reached zero (not hide it).

### Technical Requirements

- **TR-001**: Countdown MUST use `setInterval` with 1-second or 1-minute ticks, cleaning up on unmount.
- **TR-002**: Event target date MUST be configurable via environment variable or server-side config (not hardcoded).
- **TR-003**: Page MUST be a Client Component (`'use client'`) since it uses `useState` and `setInterval`.
- **TR-004**: Background image MUST use `next/image` with `priority` loading.
- **TR-005**: "Digital Numbers" font MUST be loaded (Google Fonts or local file).
- **TR-006**: All server-side code MUST be compatible with Cloudflare Workers runtime.

### Key Entities *(if feature involves data)*

- **Event Config**: Target start date/time for the event. Source: environment variable `NEXT_PUBLIC_EVENT_START_DATE` or server-side configuration.
- **Countdown State**: `{ days: number, hours: number, minutes: number }` — calculated client-side from target date minus current time.

---

## State Management

### Local Component State
- **timeRemaining**: `{ days: number, hours: number, minutes: number }` — recalculated every tick.
- **isExpired**: Boolean — `true` when countdown reaches zero, triggers redirect.

### Global/Server State
- **eventStartDate**: Date — configured via environment variable, read once on page load.

### Loading & Error States
- **Page loading**: Show the page structure immediately with "00" in all digit boxes while calculating.
- **Event expired**: If the event has already started when the page loads, redirect immediately.
- **Missing config**: If `NEXT_PUBLIC_EVENT_START_DATE` is not set, display "Coming Soon" in the same style as the title text (Montserrat Bold Italic 36px white centered) replacing the entire countdown section. No digit boxes shown in this state.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| (none) | - | Countdown is fully client-side using env var | - |

> Note: No API endpoints are needed. The event start date is read from `NEXT_PUBLIC_EVENT_START_DATE` environment variable. If server-side time synchronization is needed in the future, an API endpoint can be added.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Countdown timer displays correctly and updates in real-time.
- **SC-002**: Timer redirects to Homepage when countdown reaches zero.
- **SC-003**: Page renders correctly across mobile, tablet, and desktop viewports.
- **SC-004**: Glassmorphism digit boxes render with correct blur effect and gold border.
- **SC-005**: "Digital Numbers" font loads and displays correctly for digit values.

---

## Out of Scope

- Seconds display (design only shows Days, Hours, Minutes)
- Server-side time synchronization API
- Custom event date configuration UI (admin panel)
- Sound effects or notifications when countdown reaches zero
- Header and footer (this page is a standalone prelaunch page without navigation)

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/contexts/api-docs.yaml`) — N/A, no API needed
- [ ] Database design completed — N/A
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)
- [x] Login screen implemented (prerequisite for auth flow)

---

## Notes

- The Countdown page shares the same background artwork style as the Login screen but uses a different gradient angle (18deg vs 90deg/0deg).
- No Header or Footer is present in this design — it's a standalone full-screen prelaunch page.
- The "Digital Numbers" font creates the LED/7-segment display effect. If the font fails to load, fall back to a monospace font.
- The event start date should be set in `.env` as `NEXT_PUBLIC_EVENT_START_DATE=2026-05-01T09:00:00+07:00` (ISO 8601 format with timezone).
- The countdown calculates client-side: `targetDate - Date.now()` → split into days, hours, minutes.
- Vietnamese text "Sự kiện sẽ bắt đầu sau" translates to "The event will start in" — should be managed via i18n for language support.
