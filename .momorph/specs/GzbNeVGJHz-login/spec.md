# Feature Specification: Login

**Frame ID**: `662:14387`
**Frame Name**: `Login`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-04-09
**Status**: Draft

---

## Overview

The Login screen is the entry point for the Sun Annual Awards (SAA) 2025 application. It presents a visually rich hero page with the "ROOT FURTHER" branding and a single Google OAuth login button. Users authenticate via their Google account to access the SAA platform. The screen also includes a header with the SAA logo and language selector, and a footer with copyright information.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Google Login (Priority: P1)

A user arrives at the SAA 2025 application and wants to log in using their Google account to access the platform features.

**Why this priority**: This is the sole authentication mechanism. Without it, users cannot access any part of the application.

**Independent Test**: Navigate to the login page, click "LOGIN With Google", complete Google OAuth flow, and verify redirect to the homepage.

**Acceptance Scenarios**:

1. **Given** the user is not authenticated, **When** they visit the root URL, **Then** they see the Login screen with the "ROOT FURTHER" branding, hero description text, and "LOGIN With Google" button.
2. **Given** the user is on the Login screen, **When** they click "LOGIN With Google", **Then** the Google OAuth popup/redirect flow is initiated via Supabase Auth.
3. **Given** the user completes Google OAuth successfully, **When** the auth callback returns, **Then** the user is redirected to the Homepage SAA and a session is created.
4. **Given** the user is already authenticated with a valid session, **When** they visit the login page, **Then** they are automatically redirected to the Homepage.
5. **Given** the Google OAuth flow fails (user cancels, network error), **When** the callback returns an error, **Then** an error message is displayed and the user remains on the Login screen.

---

### User Story 2 - Language Selection (Priority: P2)

A user wants to switch the application language between available options (e.g., Vietnamese, English, Japanese).

**Why this priority**: Supports internationalization but is not a blocker for core functionality.

**Independent Test**: Click the language selector, choose a different language from the dropdown, and verify the UI text updates.

**Acceptance Scenarios**:

1. **Given** the user is on the Login screen, **When** they see the language selector in the header, **Then** it displays the current language with a country flag icon (default: "VN" with Vietnam flag).
2. **Given** the user clicks the language selector, **When** the dropdown opens, **Then** it shows available language options (links to frame `721:4942` - Dropdown-ngon ngu).
3. **Given** the user selects a different language, **When** the selection is made, **Then** the UI text on the Login screen updates to the selected language.

---

### User Story 3 - Responsive Login Experience (Priority: P3)

A user accesses the SAA 2025 login page from a mobile or tablet device.

**Why this priority**: Important for accessibility but the primary desktop experience is the MVP.

**Independent Test**: Open the login page on different viewport sizes and verify layout adapts correctly.

**Acceptance Scenarios**:

1. **Given** the user is on a mobile device (< 640px), **When** they view the Login screen, **Then** the layout adjusts with smaller padding, scaled-down logo, and full-width login button.
2. **Given** the user is on a tablet (640-1024px), **When** they view the Login screen, **Then** the layout uses intermediate padding and the key visual scales proportionally.

---

### Edge Cases

- What happens when the user's Google account is not authorized (e.g., not a @sun-asterisk.com email)? Display an access denied message.
- What happens when the Supabase Auth service is unavailable? Show a graceful error message and retry option.
- What happens when cookies/local storage is disabled? Display a warning that login requires cookies.
- What happens on very slow connections? The login button shows a loading state to prevent double-clicks.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| A_Header | 662:14391 | Fixed navigation bar with logo and language selector | Always visible at top |
| A.1_Logo | I662:14391;186:2166 | SAA 2025 logo (52x56px frame, 52x48px image) | No interaction |
| A.2_Language | I662:14391;186:1601 | Language selector showing current language with flag | Click opens dropdown |
| C_Keyvisual | 662:14388 | Full-bleed background artwork image | Decorative only |
| B.1_Key Visual | 662:14395 | "ROOT FURTHER" title logo image (451x200px) | Decorative |
| B.2_Content | 662:14753 | Hero description text calling user to log in | Read-only text |
| B.3_Login | 662:14425 | "LOGIN With Google" button with Google icon | Click triggers OAuth |
| D_Footer | 662:14447 | Copyright footer "Bản quyền thuộc về Sun* © 2025" | No interaction |

### Navigation Flow

- **From**: Direct URL access / Logout redirect
- **To**: Homepage SAA (after successful login) / Language dropdown overlay
- **Triggers**: "LOGIN With Google" button click / Language selector click

### Visual Requirements

- **Responsive breakpoints**: Mobile (< 640px), Tablet (640-1024px), Desktop (>= 1024px)
- **Animations/Transitions**: Button hover/active states (150ms ease-in-out), page load fade-in
- **Accessibility**:
  - WCAG 2.1 AA compliant contrast ratios for all text elements
  - Login button: `role="button"`, `aria-label="Login with Google"`, `aria-busy="true"` when loading, `aria-disabled="true"` when disabled
  - Language selector: `role="button"`, `aria-haspopup="listbox"`, `aria-expanded="true/false"`, `aria-label="Select language"`
  - Background images: `aria-hidden="true"` (decorative)
  - Error messages: `role="alert"`, `aria-live="polite"`
  - Tab order: Language selector -> Login button
  - All interactive elements MUST have visible focus indicators
- **Detailed visual specs**: See `design-style.md` for complete color tokens, typography, spacing, and component styles

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST authenticate users exclusively via Google OAuth through Supabase Auth.
- **FR-002**: System MUST redirect authenticated users away from the login page to the Homepage.
- **FR-003**: System MUST display a loading state on the login button while authentication is in progress.
- **FR-004**: System MUST handle authentication errors gracefully with user-visible error messages.
- **FR-005**: System MUST support language switching via the header language selector.
- **FR-006**: System MUST persist the user's language preference across sessions.
- **FR-007**: System MUST display the "ROOT FURTHER" branding, hero text, and background artwork as designed.

### Technical Requirements

- **TR-001**: Authentication MUST use Supabase Auth with Google OAuth provider, utilizing `src/libs/supabase/` helpers.
- **TR-002**: The login page MUST be a Server Component that checks session state and redirects if already authenticated.
- **TR-003**: OAuth callback MUST be handled via a Next.js Route Handler at `/auth/callback`.
- **TR-004**: All server-side code MUST be compatible with Cloudflare Workers runtime (no Node.js-only APIs).
- **TR-005**: Page MUST achieve LCP < 2.5s by optimizing the background image with `next/image` and appropriate loading strategy.
- **TR-006**: Fonts (Montserrat, Montserrat Alternates) MUST be loaded optimally (preload or `next/font`).

### Key Entities *(if feature involves data)*

- **User Session**: Supabase Auth session containing user ID, email, access token, refresh token.
- **User Profile**: Google profile data (name, email, avatar) stored in Supabase Auth user metadata.
- **Language Preference**: User's selected language, stored in cookie or local storage.

---

## State Management

### Local Component State
- **isLoading**: Boolean — `true` while Google OAuth redirect is in progress. Controls button disabled state and loading spinner.
- **authError**: String | null — Error message from failed OAuth attempt. Displayed below the login button.
- **languageDropdownOpen**: Boolean — Controls language selector dropdown visibility.

### Global/Server State
- **session**: Supabase Auth session — Checked server-side on page load. If valid, redirect to Homepage.
- **locale**: String — Current language preference, stored in a cookie (`locale`). Read by middleware for i18n.

### Loading & Error States
- **Page loading**: Server-side session check happens before render. No visible loading state needed (redirect or render login).
- **Button loading**: After clicking "LOGIN With Google", button shows a spinner icon replacing the Google icon, text changes to "Logging in...", and button becomes disabled.
- **Auth error**: If OAuth fails, display an inline error message below the login button with a "Try again" action. Error auto-dismisses after 5 seconds.
- **Network error**: If Supabase is unreachable, show a full-page error state with retry button.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| /auth/callback | GET | Handle Google OAuth callback, exchange code for session | New |
| Supabase Auth signInWithOAuth | - | Client-side method to initiate Google OAuth redirect | Exists |

> Note: No `/auth/login` POST endpoint is needed. The `signInWithOAuth({ provider: 'google' })` method runs client-side and redirects the browser directly to Google's consent page. The `/auth/callback` Route Handler receives the callback and exchanges the auth code for a session.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can successfully log in via Google OAuth and land on the Homepage within 3 seconds.
- **SC-002**: Login page renders correctly across mobile, tablet, and desktop viewports.
- **SC-003**: Authentication errors are displayed to the user with actionable guidance (e.g., "Try again" button).
- **SC-004**: The login button, language selector, and all interactive elements are fully keyboard-navigable.
- **SC-005**: Page achieves Core Web Vitals targets: LCP < 2.5s, FID < 100ms, CLS < 0.1.

---

## Out of Scope

- Email/password login or any authentication method other than Google OAuth
- User registration flow (handled by Supabase Auth automatically on first Google login)
- Admin login differentiation (same login flow, role determined post-auth)
- Password reset / forgot password
- Multi-factor authentication (MFA)

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/contexts/api-docs.yaml`)
- [ ] Database design completed (`.momorph/contexts/database-schema.sql`)
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)

---

## Notes

- The login screen uses Supabase Auth's built-in `signInWithOAuth({ provider: 'google' })` method. No custom authentication backend is needed.
- The background artwork image should be a high-quality but optimized asset. Consider using WebP format with `priority` loading (it's above the fold). The source image must be obtained from the design team or exported from Figma at 2x resolution for retina displays.
- The "ROOT FURTHER" logo is an image asset, not text, so it does not need font rendering but does need proper `alt` text for accessibility (`alt="Root Further - Sun Annual Awards 2025"`).
- Language selector links to the Dropdown-ngon ngu frame (screen_id: `hUyaaugye2`, frame `721:4942`). The dropdown component will be implemented as a shared component.
- Vietnamese text in the design ("Bắt đầu hành trình của bạn cùng SAA 2025. Đăng nhập để khám phá!") MUST use proper Unicode diacritics and should be managed via i18n system for language switching support.
- The footer copyright text is "Bản quyền thuộc về Sun* © 2025" — note the `©` symbol (Unicode U+00A9), not `(C)`.
