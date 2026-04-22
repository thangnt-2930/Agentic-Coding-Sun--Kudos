# Feature Specification: Kudo Detail Modal

**Feature ID**: `kudo-detail-modal`
**Related Screen**: Sun\* Kudos – Live Board (`MaZUn5xHXZ`)
**Figma Frame**: *(not captured — spec derived from provided mockup screenshot + Live Board design tokens)*
**Created**: 2026-04-22
**Status**: Draft

---

## Overview

A **read-only modal** that renders the full content of a single kudo on top of the Live Board. It is the destination of the **"Sao chép link / Copy Link"** action from every kudo card on Live Board and Highlight carousel. Pasting the copied URL (`/kudos/{id}`) in a new tab currently returns **404** — this spec fills that gap so the shared link opens directly to the Live Board with the target kudo's detail modal already open.

**Target users**: All authenticated Sun\* employees on the Live Board who click a shared kudo link (in Slack, email, etc.) or the "Xem chi tiết" action on a highlight card.

**Business context**: Copy-link is the main social-amplification lever in the Kudos program. A link that 404s breaks the sharing loop and erodes trust. The detail modal also surfaces the full message / images / hashtags that the card preview truncates, which is important for kudos that read like short letters.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Open a shared kudo link (Priority: P1)

A logged-in user clicks a pasted `/kudos/{id}` link. The Live Board loads normally, and the target kudo's detail modal opens over it with the full content.

**Why this priority**: This is the feature's reason to exist. Without it, copy-link leads to a dead page.

**Independent Test**: Copy a kudo's link from Live Board → open in a new tab → assert (a) the Live Board renders behind, (b) the detail modal opens centered with the correct sender/receiver/title/message/hashtags/image count/heart count, (c) closing the modal lands on `/kudos` (Live Board) with scroll restored to top.

**Acceptance Scenarios**:

1. **Given** an authenticated user, **When** they navigate to `/kudos/{validId}`, **Then** the Live Board loads and the `KudoDetailModal` opens displaying that kudo.
2. **Given** an authenticated user, **When** they navigate to `/kudos/{nonexistentId}`, **Then** a "Kudo không tồn tại" state is shown inside the modal with a "Đóng" button that returns to `/kudos`.
3. **Given** an anonymous visitor, **When** they navigate to `/kudos/{id}`, **Then** the middleware redirects them to `/login` and, after login, they are returned to the same `/kudos/{id}` URL (preserve intent).
4. **Given** the modal is open, **When** the user presses **Escape** / clicks the backdrop / clicks "Đóng", **Then** the modal closes and the URL updates to `/kudos` without a full page reload.
5. **Given** the modal is open, **When** the user refreshes the tab, **Then** the modal reopens on the same kudo (idempotent route).

### User Story 2 — Open detail from Live Board without losing scroll (Priority: P2)

A user clicks "Xem chi tiết" on a highlight kudo or (once wired) on a standard kudo card. The detail modal opens in place; their Live Board scroll position is preserved.

**Why this priority**: Enhances in-board reading without forcing a full page nav. Works alongside US1.

**Independent Test**: Scroll halfway down Live Board → click "Xem chi tiết" → modal opens → click "Đóng" → scroll position is unchanged and URL returns to `/kudos`.

**Acceptance Scenarios**:

1. **Given** the user is mid-scroll on Live Board, **When** they click "Xem chi tiết" on a highlight card, **Then** the URL changes to `/kudos/{id}` via client-side navigation and the modal opens; the Live Board DOM stays mounted and scroll is preserved.
2. **Given** the modal is open via in-board trigger, **When** they close it, **Then** URL returns to `/kudos` and the highlight carousel remains at the same index.

### User Story 3 — Interact with the kudo inside the modal (Priority: P2)

The user can read the full message, see all images (if any), like / unlike, and copy the link again from inside the modal.

**Why this priority**: Parity with the kudo card on the feed. Makes the modal a full-fidelity view.

**Independent Test**: Open modal → full message renders (not truncated) → heart button toggles like state and count optimistically → copy-link shows toast → close modal → Live Board card reflects the new like state.

**Acceptance Scenarios**:

1. **Given** the modal is open, **When** the user clicks the heart button, **Then** the like toggles optimistically, `POST/DELETE /api/kudos/{id}/heart` is sent, and on return the underlying Live Board card's heart state syncs.
2. **Given** the modal is open on their own kudo, **When** the user looks at the heart button, **Then** it is disabled with tooltip "Không thể thả tim cho kudo của chính mình" (consistent with FR-012 of Viết Kudo).
3. **Given** the modal is open, **When** the user clicks "Sao chép link", **Then** `${origin}/kudos/{id}` is copied to clipboard and a toast confirms.
4. **Given** the kudo has ≥ 1 image, **When** the modal is open, **Then** all images render below the message in a responsive grid (not truncated like the card preview).
5. **Given** the kudo was sent anonymously, **When** the modal is open, **Then** the sender block shows "Người ẩn danh" + neutral avatar (consistent with Viết Kudo US3).

### Edge Cases

- Kudo ID in URL is not a valid UUID-like format → 404 rendered inside an empty modal shell with error message.
- Kudo exists but was deleted after the link was shared → same "không tồn tại" state.
- Network error while loading detail → error state in modal with "Thử lại" button.
- URL contains extra path segments (`/kudos/{id}/extra`) → 404 from Next routing.
- Very long message (2000 chars) → modal content scrolls internally; footer stays pinned.
- Anonymous kudo link shared externally → same masking rules apply (never reveal sender identity even in the URL / detail payload).
- **Loading**: since the kudo is fetched on the server component, the first paint already has the data. On client-side transitions (in-board trigger), show a minimal skeleton of the modal (header placeholder + 3 lines of shimmer) while the transition settles; target < 200 ms.
- User has zero network / tab is offline when opening the deep link → show the "Thử lại" error state; retry re-fetches via the router's `refresh`.

---

## UI/UX Requirements

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| Modal Backdrop | Dim overlay covering the Live Board | Click outside modal → close |
| Modal Card (`KudoDetailModal`) | Cream-colored rounded card, centered, max-height with internal scroll | — |
| Sender / Receiver Header (`UserInfoBlock` reused with avatarSize=96) | Two avatar + name + department + hero-badge blocks separated by a send-arrow icon | None (read-only) |
| Divider | Thin horizontal line under the header | — |
| Timestamp (`KudoDetailMeta`) | "HH:mm - DD/MM/YYYY" in muted small text | None |
| Title / Danh hiệu (`KudoDetailTitle`) | Uppercase bold centered heading; `id="kudo-detail-title"` for `aria-labelledby` | None |
| Message Box (`KudoDetailMessage`) | Secondary cream box wrapping the sanitized rich-text body | Body HTML may contain links (open in new tab) and `@mentions` |
| Images (`KudoDetailImages`, optional) | Responsive grid of attached images (1–5) | Click opens native image zoom/new tab |
| Hashtags (reuse `HashtagBadge`) | Red-accent "#tag" labels below the message | Click → navigate to `/kudos?hashtag={id}` (deep-link filter) — reuse existing filter mechanism |
| Divider | Thin horizontal line above the footer | — |
| Footer: Heart (reuse `HeartButton`) | Heart icon + count on the left | Click → toggle like (POST/DELETE), disabled on own kudo |
| Footer: Copy Link (reuse `CopyLinkButton`) | "Sao chép link" + link icon | Click → copy `${origin}/kudos/{id}` to clipboard, show toast |
| Footer: Close (`KudoDetailCloseButton`) | "Đóng" text button on the right | Click → close modal (URL → `/kudos`) |
| Skeleton / Empty / Error states (`KudoDetailFallback`) | Shimmer, 404, retry variants | Retry → `router.refresh()` |

### Visual Requirements

See **[design-style.md](./design-style.md)** for:
- Design tokens reused from Live Board (cream bg, gold border, red accent, etc.)
- Component-level style specs with sizes and spacing
- ASCII layout of the modal
- Responsive breakpoints

### Navigation Flow

- **From**:
  - Direct URL paste (`/kudos/{id}`) — landing page behavior (US1)
  - Copy-link action on any kudo card (gives you the URL above)
  - "Xem chi tiết" button on `HighlightKudoCard` (existing prop, currently no-op) — wire up in this feature
- **To (close)**:
  - `/kudos` (Live Board) — via client-side router, no full reload
- **Clicking a hashtag inside the modal**: `/kudos?hashtag={id}` — reuses Live Board's existing hashtag filter flow; modal closes first.
- **Clicking a mention inside the message**: future enhancement (out of scope for v1).
- **Auth**: protected route, middleware redirects to `/login` with intent preserved via `next=/kudos/{id}`.

### Responsive Behavior

- Desktop (≥ 1024px): modal max-width 720px, centered, padding 32–40px.
- Tablet (640–1023px): modal max-width 640px, padding 24px.
- Mobile (< 640px): modal becomes full-screen (100vw × 100vh), padding 16px, footer sticks to bottom via `position: sticky`.

### Accessibility Requirements

- `role="dialog"`, `aria-modal="true"`, `aria-labelledby` pointing to the title (danh hiệu) id.
- Focus moved to the close button on open; returned to the triggering element on close (or document body if deep-linked).
- Focus trap within the modal (reuse `useFocusTrap` from Viết Kudo).
- Escape key closes the modal.
- Heart button exposes `aria-pressed` and, when disabled, `aria-disabled` + tooltip.
- Color contrast: message text on cream passes WCAG 2.1 AA; hashtag red on cream passes AA.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Route `GET /kudos/{id}` MUST render the Live Board with the detail modal open for the given kudo. The Live Board should not re-fetch feed data unnecessarily if the user came from `/kudos` (use intercepted/parallel routes or a shared layout pattern).
- **FR-002**: On direct URL access (no referrer), the route MUST still render the Live Board **underneath** the modal so the backdrop shows real content (not a blank page).
- **FR-003**: System MUST fetch the target kudo from the Server Component by calling `getKudoById(params.id, user.id)` directly (Supabase server client). **No REST round-trip on first paint.** A `GET /api/kudos/{id}` route is NOT required for v1; add it only if a client-side refetch path (e.g. retry-after-error) needs it, in which case it becomes a thin wrapper over the same service function.
- **FR-004**: If the kudo does not exist, the modal MUST render an empty-state "Kudo không tồn tại" with a close affordance.
- **FR-005**: Heart toggle inside the modal MUST share state with the Live Board feed — toggling in the modal updates the underlying card's like state via the existing `useHeartToggle` store.
- **FR-006**: Copy Link button MUST copy `${window.location.origin}/kudos/{id}` to the clipboard and show the same success toast used by Live Board.
- **FR-007**: Close (button / Escape / backdrop click) MUST navigate back to `/kudos` via `router.push` so back/forward browser buttons behave naturally.
- **FR-008**: Hashtag chip click inside the modal MUST close the modal and trigger the Live Board's hashtag filter with the same ID.
- **FR-009**: Anonymous kudos MUST display "Người ẩn danh" for the sender both in the header and in the shareable URL's server response (never leak real `sender_id`).
- **FR-010**: The modal's header, message, images, hashtags, and footer heart/copy/close MUST be keyboard-navigable in that order.

### Technical Requirements

- **TR-001**: Route file at `src/app/kudos/[id]/page.tsx` — a **Server Component** that:
  1. Calls `getKudoById(params.id, user.id)`
  2. Loads the same Live Board data as `/kudos/page.tsx` (reuse or co-locate)
  3. Renders `<LiveBoardPage>` with a new `initialOpenKudo={kudo}` prop so the client mounts the modal on hydration
- **TR-002**: Use Next.js **parallel / intercepted routes** if feasible to avoid re-fetching Live Board data when the user navigates from `/kudos` → `/kudos/{id}` and back. If complexity is too high, fall back to a shared layout that memoises the Live Board data.
- **TR-003**: `KudoDetailModal` is a **Client Component** (interactivity, focus trap, heart toggle). It reads the initial kudo via props or a Zustand store, and uses `next/navigation`'s `router.push('/kudos')` to close.
- **TR-004**: No new API endpoint — reuse the existing `getKudoById` service (already added for Viết Kudo) and `POST/DELETE /api/kudos/{id}/heart`.
- **TR-005**: The rich-text message is already server-sanitised before storage. The modal renders it via `dangerouslySetInnerHTML` in the same shape as `KudoCard`. No new sanitisation pass needed on read.
- **TR-006**: If the kudo is `anonymous`, the server's `getKudoById` (or its mapper) MUST zero-out sender identity before returning to the client.

### Key Entities

Reuses `KudosPost` from [live-board.ts](../../../src/types/live-board.ts) (already includes `title`, `message`, `hashtags`, `images`, `mentions`, `anonymous`, `heartCount`, `isLikedByCurrentUser`). No new types needed.

### Data Requirements — Display Fields

The modal renders the following fields from the fetched `KudosPost`. All are read-only; nothing is user-input on this screen.

| Field | Source | Rendered as | Notes |
|---|---|---|---|
| `sender.name` | `kudos.sender.name` | Header left name | Replaced by "Người ẩn danh" if `kudos.anonymous` |
| `sender.avatarUrl` | `kudos.sender.avatarUrl` | Header left avatar | Fallback `/assets/logo-saa.png`; neutral if anonymous |
| `sender.department` | `kudos.sender.department` | Meta under sender name | Hidden if anonymous |
| `sender.heroTitle` | `kudos.sender.heroTitle` | Badge icon next to department | Hidden if anonymous |
| `receiver.name` / `avatarUrl` / `department` / `heroTitle` | `kudos.receiver.*` | Header right block | Always shown |
| `createdAt` | `kudos.createdAt` | Timestamp "HH:mm - DD/MM/YYYY" (vi-VN) | ISO string → formatted via `Intl.DateTimeFormat('vi-VN', …)`. **Note**: existing `formatTimestamp` in [KudoCard.tsx](../../../src/components/live-board/KudoCard.tsx) currently outputs `MM/DD/YYYY` — tracked as tech debt; this feature should use the correct vi-VN order and the Live Board card should be updated to match as a follow-up. |
| `title` | `kudos.title` | Centered uppercase heading (`aria-labelledby`) | Max 100 chars per Viết Kudo FR-003 |
| `message` | `kudos.message` | Rich-text body (already sanitised server-side) | HTML with `p`, `b`, `i`, `s`, `a`, `span[data-mention-user-id]`, etc. |
| `images[]` | `kudos.images` | Responsive grid (0–5) | Empty array means grid is not rendered |
| `hashtags[]` | `kudos.hashtags` | Red-accent chip list | Clickable → hashtag filter |
| `heartCount` | `kudos.heartCount` | Number next to heart icon | Synced with Live Board store |
| `isLikedByCurrentUser` | `kudos.isLikedByCurrentUser` | Heart icon fill state | Synced with Live Board store |
| `senderId === currentUserId` | derived | Heart button `disabled` | Prevents self-like |

### Validation Rules

No input fields on this screen (read-only modal). Single URL-level validation:

| Input | Rule | Failure |
|---|---|---|
| URL path param `id` | Must match `/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i` (same UUID-like pattern as the rest of the API) | 404 "không tồn tại" state inside modal |

---

## State Management

### Server State (per request)

- The Server Component at `src/app/kudos/[id]/page.tsx` calls `getKudoById(id, currentUserId)` and, on null, renders a route-level 404 branch inside the modal shell. No client-side fetch on first paint.

### Client State (inside modal)

| State | Type | Initial | Purpose |
|---|---|---|---|
| `isOpen` | `boolean` | `true` when mounted via route | Controlled by the route — unmount on `router.push('/kudos')` |
| local heart mirror | `{ liked, count }` read from `useHeartToggle` | `{ kudo.isLikedByCurrentUser, kudo.heartCount }` | Read-only mirror; toggling goes through the shared hook so Live Board stays in sync |
| toast | via `useClipboard` | — | Copy-link success toast, reuse Live Board's |
| `isHashtagNavigating` | `boolean` | `false` | Prevents double-click on hashtag chips during `router.push` |

### Shared / Global State

- **`useHeartToggle`** (existing hook): the same instance that powers Live Board; closing the modal leaves Live Board with the latest heart state already merged.
- **`useKudoModalStore`** (existing from Viết Kudo): *not* used by this modal — the detail modal is URL-driven, not store-driven, to enable deep-linking.

### UI States

- **Loading (client transition)**: 3-line shimmer skeleton in the message area; header renders from prefetched data when available.
- **Loaded (default)**: full content as per design-style.md.
- **Error (fetch failed)**: centered message "Không tải được kudo. Thử lại?" + retry button (calls `router.refresh()`).
- **Not found (404)**: centered message "Kudo không tồn tại hoặc đã bị xoá." + single "Đóng" action.
- **Anonymous**: sender block shows "Người ẩn danh" + neutral avatar placeholder (no department, no badge).
- **Own kudo**: heart disabled (per FR-012 of Viết Kudo); everything else rendered normally.

### Cache / Persistence

- No client-side cache. The route is SSR-only; Next's default RSC caching applies (no revalidation interval needed for a detail view — heart count is kept fresh via the toggle response).
- Anonymous masking must happen **server-side** in `getKudoById` before the payload hits the client — a leaked `sender_id` through `window.__NEXT_DATA__` is considered a critical bug.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| *(none for detail fetch)* | — | Kudo payload comes from direct service call `getKudoById` in the Server Component. A `GET /api/kudos/{id}` REST route is **deferred** until a client-side refetch path exists. | Deferred |
| `/api/kudos/{id}/heart` | POST / DELETE | Like / unlike from within modal | Exists |

**Server-side preferred**: The page is a Server Component, so it calls `getKudoById` directly via Supabase server client — no REST round-trip. A REST route is only added if the client ever needs to refetch (not in v1); the retry UI calls `router.refresh()` which re-runs the Server Component instead.

---

## Success Criteria

- **SC-001**: Direct navigation to `/kudos/{id}` renders the modal in under **1 s P95** on a warm cache; no 404.
- **SC-002**: ≥ 98 % of copy-link URLs opened in a fresh tab render the correct kudo (no false-404).
- **SC-003**: Closing the modal does not trigger a full Live Board data refetch (observable as no `/api/kudos` request in DevTools Network).
- **SC-004**: Scroll position of the Live Board is preserved across open / close cycles when the modal was opened via in-board trigger.
- **SC-005**: Like state set inside the modal is reflected on the corresponding Live Board card within one render after close.

---

## Out of Scope

- Writing/replying to a kudo from the modal.
- Mentioned-user profile navigation (links in the message are inert for v1).
- Image lightbox / zoom viewer (native browser click-through is acceptable).
- Social share buttons (Twitter/Facebook/Slack) — only raw "Copy Link" is in scope.
- Showing comment/reaction threads (none exist in the data model).
- Deep-linking a specific image (`/kudos/{id}/image/{n}`).

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [x] `getKudoById` service exists in [kudos-service.ts](../../../src/services/kudos/kudos-service.ts)
- [x] Heart toggle service + API exist
- [x] `useClipboard` hook exists
- [x] `useFocusTrap` hook exists (from Viết Kudo)
- [ ] Decision: parallel/intercepted routes vs shared-layout reuse — plan phase
- [ ] `middleware.ts` already redirects unauthenticated users; verify that the post-login redirect preserves the original `/kudos/{id}` URL (may need `next=` param handling)

---

## Notes

- Current copy-link URL format is `${window.location.origin}/kudos/${kudosId}` (grep'd in [AllKudos.tsx](../../../src/components/live-board/AllKudos.tsx) and [HighlightKudos.tsx](../../../src/components/live-board/HighlightKudos.tsx)) — spec keeps this unchanged.
- The mockup shows a specific footer layout: heart left, copy link center-right, "Đóng" far right. On mobile, stack vertically if needed; spec's responsive override covers that.
- Anonymous handling is a **must** in the server payload — simply hiding in UI is insufficient since a client could inspect `window.__NEXT_DATA__`.

---

## Clarification Needed

**Business:**
- **Q1 (Own kudo interactions)**: When the viewer is the kudo's sender, should the modal show the heart as disabled (current assumption, matching Viết Kudo FR-012) or hide it entirely?
- **Q2 (Hashtag click target)**: From the modal, should clicking a hashtag navigate to `/kudos?hashtag={id}` (Live Board filter) or open a separate "Kudos by tag" page if one exists?

**Technical:**
- **Q3 (Routing strategy)**: Parallel-route `@modal` + intercepted `(.)kudos/[id]`, OR a single page that reads `[id]` as a URL-driven modal flag, OR a shared layout with memoised Live Board data? Plan phase decides; parallel-intercepted is cleanest but Next.js 15 + Turbopack has some rough edges.
- **Q4 (Post-login redirect)**: Does the current middleware preserve the original URL after Google OAuth callback? If not, the "unauth visitor pastes link" flow needs a `next` query param wired through `signInWithOAuth({ redirectTo })`.
- **Q5 (Image click)**: Confirm v1 has no lightbox — native click-through opens the image URL in a new tab. Good enough?
