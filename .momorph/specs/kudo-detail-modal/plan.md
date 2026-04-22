# Implementation Plan: Kudo Detail Modal

**Frame**: `kudo-detail-modal` (no Figma — mockup-driven)
**Spec**: [spec.md](./spec.md)
**Design**: [design-style.md](./design-style.md)
**Created**: 2026-04-22

---

## Summary

Build a URL-driven **detail modal** at `/kudos/[id]` so copy-link URLs from the Live Board resolve instead of 404ing. The modal renders on top of the Live Board, shares heart-toggle state with it, and closes by navigating back to `/kudos`. All data is fetched server-side via the existing `getKudoById` service — no new API route. Middleware is extended with a `next=` param so OAuth-protected deep links preserve intent across login.

**Approach**: Keep it simple. Use a **plain dynamic route** `src/app/kudos/[id]/page.tsx` that fetches the same Live Board data **plus** the target kudo, then renders `<LiveBoardPage initialOpenKudo={kudo} />`. The Live Board client component picks up the prop and mounts the modal. This avoids Next 15 + Turbopack's rough edges with parallel/intercepted routes.

---

## Technical Context

| Layer | Choice |
|---|---|
| **Framework** | Next.js 15 (App Router), React 19, TypeScript strict |
| **Routing** | Plain dynamic segment `/kudos/[id]` — not parallel/intercepted (see ADR below) |
| **Data fetching** | Direct service call from Server Component (`getKudoById` + `listKudos` + highlights + stats etc.). **No REST route added.** |
| **State** | URL-driven modal visibility (`useParams`); heart state shared with Live Board via existing `useHeartToggle` instance |
| **Styling** | Tailwind v4 + reused CSS tokens from [globals.css](../../../src/app/globals.css) — no new tokens |
| **Auth** | Supabase session via middleware; new `next=` query-param pattern for deep-link intent preservation |

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

| Constitution Rule | How this plan complies |
|---|---|
| I. ≤ 200 lines/file, single responsibility | Modal split into `KudoDetailModal`, `KudoDetailHeader`, `KudoDetailMessage`, `KudoDetailFooter`, `KudoDetailFallback` |
| I. `src/app/` routes, `src/components/` UI, `src/services/` logic | Follows — route in `src/app/kudos/[id]`, components in `src/components/kudo-detail/` |
| I. `@/*` imports, no circular deps | Enforced |
| I. kebab-case modules, PascalCase components | Followed |
| II. RSC default, `'use client'` only when needed | Page + helpers are Server Components; modal, close button, heart wiring are Client |
| II. Supabase via `src/libs/supabase/server.ts` | Page uses the same `createClient()` as existing `/kudos/page.tsx` |
| II. No Supabase from client | Detail data comes from server props; heart uses existing `/api/kudos/[id]/heart` |
| III. Responsive | Modal mobile-full-screen / tablet-640 / desktop-720 per design-style |
| III. Tailwind + CSS vars, no hard-coded tokens | Reuses Live Board tokens; zero new vars needed |
| III. `next/image` | Header avatars + image grid use `<Image>` |
| IV. User input validated with Zod | Only URL param → validated via `uuidLike` regex (reuse from `schemas.ts`) |
| IV. No secrets on client | Anonymous masking via `maskAnonymousSender` helper applied at service layer — sender id never shipped when `anonymous === true` |
| V. TDD | New service wrapper + reducer get tests first; UI gets smoke tests |
| VI. Core Web Vitals | Server-rendered first paint; no extra client bundle on `/kudos` (modal code tree only loads on detail route) |
| VII. Structured errors | Server component renders 404 / error branches; no thrown exceptions reach client |
| VIII. PR review, spec-linked | PR references `specs/kudo-detail-modal/spec.md` |
| Technology: Workers compat | No new node-only deps; no DOMPurify call on this path (message is already sanitised) |
| Technology: Yarn 1.22 only | No new deps |
| Technology: TS strict | No `any`; `unknown` with guards for param |
| Technology: ESLint zero warnings | `yarn lint` green before merge |

### Violations / Exceptions

*None.* This plan adds zero new npm dependencies and zero new design tokens.

---

## Architecture Decisions

### ADR-1: Plain dynamic route vs parallel-intercepted

**Decision**: Use a **plain dynamic segment** `src/app/kudos/[id]/page.tsx` for v1.

**Why not parallel + intercepted (`@modal/(..)kudos/[id]`)**:
- Next.js 15 + Turbopack has known bugs with intercepted routes (dev-mode hydration mismatches, production build warnings, unreliable scroll restoration on back/forward).
- The spec's SC-003 ("closing modal does not refetch feed") is *nice-to-have*; we can achieve scroll preservation cheaper via `router.push('/kudos', { scroll: false })` (see ADR-3 for why we don't branch to `router.back()`).
- Simpler mental model for future contributors.

**Trade-off accepted**: Closing the modal after a direct-link visit (tab opened from Slack) *does* trigger a fresh `/kudos` RSC render. That render is ~200 ms on warm cache — acceptable for v1. If telemetry shows it's annoying, migrate to parallel-intercepted later.

### ADR-2: Data fetching — co-locate, don't share

**Decision**: `src/app/kudos/[id]/page.tsx` fetches the **same data set** as `/kudos/page.tsx` *plus* the single kudo, in one `Promise.all`. No shared layout.

**Why not `src/app/kudos/layout.tsx` with data**:
- Next 15 doesn't have a clean way for a layout to hand data to children.
- Suspense + cache + React's `cache()` works, but adds complexity for very little DRY gain (7 parallel fetches vs 8).

**DRY**: Extract `loadLiveBoardData(userId)` into [src/services/kudos/live-board-loader.ts](src/services/kudos/live-board-loader.ts) — both `/kudos/page.tsx` and `/kudos/[id]/page.tsx` call it. Pure refactor, no behaviour change for the existing page.

### ADR-3: Modal is URL-driven, Client Component

**Decision**: `KudoDetailModal` is a Client Component rendered by `<LiveBoardPage>` when it receives `initialOpenKudo`. It uses `useRouter()` from `next/navigation` to close.

- Close pathways: Cancel button / Escape / backdrop click → **always** `router.push('/kudos', { scroll: false })` for v1.
- Rationale for "always push, never back": `router.back()` is unreliable when the user arrives via a deep-linked tab (no prior history entry on this origin). `router.push('/kudos', { scroll: false })` is deterministic in all flows; scroll is preserved because the Live Board DOM stays mounted (shared layout semantics in App Router).
- URL history integrity: using `push` means browser back button returns to wherever the user came from; this is acceptable because the modal IS the page, not an overlay on top of `/kudos`.
- Focus trap: reuse `useFocusTrap` from Viết Kudo.
- `useKudoDetailClose` hook signature: `() => void` — takes no args; always pushes `/kudos`. Simpler than branching logic.

### ADR-4: Heart state reuse

**Decision**: Lift `useHeartToggle` into the LiveBoardPage level (it's already there). The modal reads & writes through the same hook instance via a prop-drilled `hearts` object or a React context exposed by the LiveBoardPage client tree.

**Why not a new Zustand store for hearts**:
- `useHeartToggle` already keeps a Map keyed by kudo id — works whether the modal or the card is showing the same id. Modal just needs access.

### ADR-5: Middleware `next=` preservation (Q4)

**Decision**: Extend [middleware.ts](../../../middleware.ts):
- When redirecting unauthenticated user, append `?next=<original-path-with-search>` to `/login`.
- [LoginButton.tsx](../../../src/components/login/LoginButton.tsx) reads `searchParams.get('next')` and passes it to `signInWithOAuth({ options: { redirectTo: ${origin}/auth/callback?next=... } })`.
- [auth/callback/route.ts](../../../src/app/auth/callback/route.ts) reads `next` from URL and redirects to it after `exchangeCodeForSession`. Validate `next` is a same-origin path (`starts with /` and no `//`) to prevent open-redirect.

### Backend

No schema changes. No new API routes for v1.

### Database Changes

None.

### Integration Points

- **[LiveBoardPage](../../../src/components/live-board/LiveBoardPage.tsx)** — new prop `initialOpenKudo?: KudosPost | null`; when set, mount `<KudoDetailModal kudo={...} onClose={...} />`.
- **[AllKudos](../../../src/components/live-board/AllKudos.tsx)** — no change required for v1 (heart state already lifted to hook in the last PR).
- **[HighlightKudoCard](../../../src/components/live-board/HighlightKudoCard.tsx)** — wire `onViewDetails` prop (currently unused) to `router.push(/kudos/${kudo.id}, { scroll: false })`. Scroll preserved via `{ scroll: false }`.
- **[CopyLinkButton](../../../src/components/live-board/CopyLinkButton.tsx)** + callers — no change; URL format already correct.
- **[middleware.ts](../../../middleware.ts)** — `next=` param handling.
- **[/login](../../../src/app/(auth)/login/page.tsx)** + [LoginButton](../../../src/components/login/LoginButton.tsx) — read `next` param and pipe into `signInWithOAuth`.
- **[/auth/callback](../../../src/app/auth/callback/route.ts)** — honour `next=` after exchange.
- **[kudos-service.ts](../../../src/services/kudos/kudos-service.ts)** — `getKudoById` already exists; wrap its return with `maskAnonymousSender` (pure helper in new `mask-anonymous.ts`, not a change to `mapKudosRow`). Apply identically to `listKudos` and `getHighlightKudos` so Live Board cards mask before render.
- **[UserInfoBlock](../../../src/components/live-board/UserInfoBlock.tsx)** — reuse with `avatarSize={96}` and `layout="vertical"`.

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/kudo-detail-modal/
├── spec.md              ✅ exists
├── design-style.md      ✅ exists
├── plan.md              ← this file
├── tasks.md             ← next (via /momorph.tasks)
└── assets/              (none — no Figma frame)
```

### Source Code

```text
src/
├── app/
│   ├── kudos/
│   │   ├── page.tsx                  MODIFY — extract data loader, keep behaviour
│   │   └── [id]/
│   │       ├── page.tsx              NEW — fetches board data + target kudo, renders LiveBoardPage with modal open
│   │       ├── loading.tsx           NEW — RSC-level Suspense boundary showing the Live Board (already rendered by layout) + modal skeleton
│   │       ├── error.tsx             NEW — client error boundary, "Không tải được kudo" + retry via router.refresh()
│   │       └── not-found.tsx         NEW — Next.js 404 boundary, rendered when getKudoById returns null → calls notFound()
│   └── auth/
│       └── callback/route.ts         MODIFY — honour `next=` query param
├── (auth)/login/
│   └── page.tsx                      MODIFY — read `next=` from searchParams, pass to LoginButton
├── components/
│   ├── kudo-detail/                  NEW folder
│   │   ├── KudoDetailModal.tsx       NEW — dialog container, focus trap, close handlers, orchestrates children
│   │   ├── KudoDetailHeader.tsx      NEW — sender → receiver UserInfoBlock + divider
│   │   ├── KudoDetailMeta.tsx        NEW — timestamp "HH:mm - DD/MM/YYYY" (vi-VN), muted
│   │   ├── KudoDetailTitle.tsx       NEW — uppercase centered heading with id="kudo-detail-title" for aria-labelledby
│   │   ├── KudoDetailMessage.tsx     NEW — cream-lighter box with sanitized HTML via dangerouslySetInnerHTML
│   │   ├── KudoDetailImages.tsx      NEW — responsive grid, image click → new tab (window.open)
│   │   ├── KudoDetailFooter.tsx      NEW — 3 slots: HeartButton | CopyLinkButton | KudoDetailCloseButton
│   │   ├── KudoDetailCloseButton.tsx NEW — "Đóng" text button (used by footer AND by fallback states)
│   │   ├── KudoDetailFallback.tsx    NEW — props `variant: "skeleton" | "not-found" | "error"`
│   │   ├── useKudoDetailClose.ts     NEW — centralised close handler (Escape / backdrop / button → always `router.push('/kudos', { scroll: false })` per ADR-3)
│   │   └── __tests__/                NEW (see Testing section for file list)
│   ├── live-board/
│   │   └── LiveBoardPage.tsx         MODIFY — accept `initialOpenKudo`, mount modal conditionally
│   └── login/
│       └── LoginButton.tsx           MODIFY — accept `next` prop, pass to `signInWithOAuth({ redirectTo })`
├── libs/
│   ├── safe-redirect.ts              NEW — `ensureSafePath(next): string` — validates same-origin path
│   └── format-date.ts                NEW — pure helper `formatKudoTimestamp(iso: string): string` using `Intl.DateTimeFormat('vi-VN', …)`. Plain function, not a hook. Used by `KudoDetailMeta`.
└── services/
    └── kudos/
        ├── kudos-service.ts          MODIFY — `getKudoById` / `listKudos` / `getHighlightKudos` pipe through `maskAnonymousSender` before returning
        ├── mask-anonymous.ts         NEW — pure helper `maskAnonymousSender(kudo): kudo`, unit-testable in isolation (see Phase 1 step 4)
        └── live-board-loader.ts      NEW — extracted helper, called by both `/kudos` routes

middleware.ts                          MODIFY — attach `?next=<pathname+search>` when redirecting to /login
```

### Modified Files

| File | Changes |
|---|---|
| [src/app/kudos/page.tsx](../../../src/app/kudos/page.tsx) | Replace inline `Promise.all` with `loadLiveBoardData(user.id)`. No behaviour change. |
| [src/components/live-board/LiveBoardPage.tsx](../../../src/components/live-board/LiveBoardPage.tsx) | Add `initialOpenKudo?: KudosPost \| null` prop; conditionally render `<KudoDetailModal>` below other sections. |
| [src/components/live-board/HighlightKudoCard.tsx](../../../src/components/live-board/HighlightKudoCard.tsx) | Wire `onViewDetails` → `router.push(/kudos/${kudo.id}, { scroll: false })`. |
| [src/services/kudos/kudos-service.ts](../../../src/services/kudos/kudos-service.ts) | `getKudoById`, `listKudos`, `getHighlightKudos`: pipe their final `KudosPost` / `KudosPost[]` through `maskAnonymousSender(kudo)` from the new `mask-anonymous.ts` helper. `mapKudosRow` stays pure (DB→domain only). |
| [middleware.ts](../../../middleware.ts) | Redirect to `/login?next=<encoded-original-path>` (validated via `ensureSafePath`). |
| [src/app/(auth)/login/page.tsx](../../../src/app/\(auth\)/login/page.tsx) | Read `searchParams.next`, pass to `<LoginButton next={safeNext} />`. |
| [src/components/login/LoginButton.tsx](../../../src/components/login/LoginButton.tsx) | Accept `next` prop, pass to `redirectTo` as `${origin}/auth/callback?next=${next}`. |
| [src/app/auth/callback/route.ts](../../../src/app/auth/callback/route.ts) | After `exchangeCodeForSession`, redirect to `ensureSafePath(request.searchParams.next) ?? '/'`. |

### Dependencies to Add

**None.** This feature uses only existing deps.

---

## Implementation Strategy

### Phase 0: Asset Preparation (< 30 min)

- No new visual assets required — tokens + icons all reused.
- Confirm `HeartIcon`, `LinkIcon`, `CloseIcon`, `SendIcon` exist (they do).

### Phase 1: Foundation (0.5 day) — TDD, no user-visible change

1. TDD — `ensureSafePath` helper in `src/libs/safe-redirect.ts` (rejects `//evil.com`, `http://evil.com`, empty, `javascript:`, `\\evil`, returns `null` or falls back to `/`).
2. TDD — `loadLiveBoardData(userId)` helper in `src/services/kudos/live-board-loader.ts` — encapsulates the 6-item `Promise.all` currently inline in `/kudos/page.tsx`. Returns a typed aggregate shape.
3. Refactor `src/app/kudos/page.tsx` to call the new helper — existing tests stay green (no behaviour change).
4. **Anonymous masking** — implement as a **pure helper** `maskAnonymousSender(kudo: KudosPost): KudosPost` in `src/services/kudos/mask-anonymous.ts`. NOT a change to `mapKudosRow` (keeps DB→domain mapping pure; masking is a domain-layer concern). Call site: `getKudoById` wraps its return with `kudo.anonymous ? maskAnonymousSender(kudo) : kudo`. TDD with two fixtures:
   - `{ anonymous: true, sender: { id: 'real-uuid', name: 'Real Name', avatarUrl: '…', department: 'X', heroTitle: 'New Hero' } }` → returns `{ sender: { id: 'anonymous', name: 'Người ẩn danh', avatarUrl: '', department: '', heroTitle: null } }`.
   - `{ anonymous: false, sender: { name: 'Real Name', … } }` → returns unchanged.
   - Extend `listKudos` and `getHighlightKudos` identically so Live Board cards also mask (otherwise the card would leak data before the user opens the modal).

### Phase 2: Core Feature (US1) — MVP deep-link works (1 day)

1. Create `src/app/kudos/[id]/page.tsx` → fetches `loadLiveBoardData(user.id)` + `getKudoById(params.id, user.id)` in parallel; passes `initialOpenKudo` to LiveBoardPage.
2. Add `initialOpenKudo?: KudosPost | null` prop to `LiveBoardPage`; render `<KudoDetailModal />` lazily.
3. Build `KudoDetailModal` shell: focus-trap, ARIA dialog, backdrop, close handler (`useKudoDetailClose`).
4. Build `KudoDetailHeader` (reuse `UserInfoBlock` with `avatarSize={96}`, `layout="vertical"`).
5. Build `KudoDetailTitle` + `KudoDetailMessage` (renders sanitized HTML via `dangerouslySetInnerHTML`).
6. **Hashtags render inline inside `KudoDetailModal`** — between `KudoDetailMessage` and the divider above the footer, as a `<div className="flex flex-wrap gap-2">` mapping `kudo.hashtags` to existing `<HashtagBadge>`. No dedicated sub-component needed (it's 5 lines of JSX).
7. Build `KudoDetailFooter`: heart (disabled for own kudo) + copy-link (reuse `CopyLinkButton`) + "Đóng" (new `KudoDetailCloseButton`).
8. Integration test: hit `/kudos/{seededId}` → modal renders with correct content → click Đóng → URL → `/kudos`.

**Exit criterion**: paste a copied link in a new tab, modal renders with full content.

### Phase 3: Middleware + OAuth deep-link (0.5 day) — US1 scenario 3

1. Extend [middleware.ts](../../../middleware.ts) to set `?next=` when redirecting.
2. Update [`(auth)/login/page.tsx`](../../../src/app/(auth)/login/page.tsx) to read `searchParams.next` and pass to `<LoginButton>`.
3. Update `LoginButton` to accept `next` and pass to OAuth redirect.
4. Update `/auth/callback` to consume `next` and redirect accordingly.
5. Test: logged-out user pastes `/kudos/{id}` → redirected to `/login?next=/kudos/{id}` → completes Google OAuth → lands back on `/kudos/{id}` with modal open.

### Phase 4: US2 — In-board trigger (0.5 day)

1. Wire `HighlightKudoCard.onViewDetails` → `router.push(/kudos/${id}, { scroll: false })`.
2. **Do NOT** add `router.back()` in `useKudoDetailClose` — keep it always `router.push('/kudos', { scroll: false })` per ADR-3. Rationale: deterministic across deep-link and in-board entry; history stack grows by one (minor).
3. Scroll preservation: both in-push and close-push use `{ scroll: false }`; Live Board DOM stays mounted across the sibling route transition, so scroll is naturally preserved.
4. Integration test: open from "Xem chi tiết" → close → Live Board scroll unchanged.

### Phase 5: US3 — Inside-modal interactions (0.5 day)

1. Wire heart button via existing `useHeartToggle` (shared instance). Self-heart disabled.
2. Wire copy-link via `useClipboard`.
3. Wire hashtag chip click → `router.push(/kudos?hashtag=${id})`.
4. Build `KudoDetailImages` responsive grid + new-tab click handler.

### Phase 6: Fallback states (0.5 day)

1. Add `loading.tsx` at `src/app/kudos/[id]/loading.tsx` — renders the Live Board + `<KudoDetailModal variant="skeleton" />`. Shown during RSC transitions.
2. Add `not-found.tsx` at `src/app/kudos/[id]/not-found.tsx` — renders Live Board + `<KudoDetailModal variant="not-found" />`. Triggered by `notFound()` call when `getKudoById` returns `null`.
3. Add `error.tsx` at `src/app/kudos/[id]/error.tsx` — Client Component (Next requirement for error boundaries) with retry button calling `reset()` or `router.refresh()`.
4. Build `KudoDetailFallback` with variant prop; reused across the three boundaries and the main modal when it needs to switch states internally (client-side fetch retry).
5. In `src/app/kudos/[id]/page.tsx`, when service returns `null`, call `notFound()` to trigger the `not-found.tsx` boundary — clean separation instead of prop-drilling an error flag.

### Phase 7: Polish (0.5 day)

1. `src/libs/format-date.ts` helper with `formatKudoTimestamp(iso)` — vi-VN `Intl.DateTimeFormat` (already scaffolded in Phase 2 if needed earlier; otherwise moved here).
2. Responsive overrides: mobile full-screen, tablet 640, desktop 720 per design-style.
3. Accessibility pass:
   - **Keyboard tab order**: skip-to-close → title heading → message body → image tiles (each linkable) → hashtag chips → heart button → copy-link button → close button.
   - `role="dialog"`, `aria-modal="true"`, `aria-labelledby="kudo-detail-title"`.
   - Escape closes (via `useKudoDetailClose`).
   - NVDA / VoiceOver dry-run confirming label announcements for each interactive control.
   - Contrast spot-check on message text and hashtag red.
4. `yarn lint` + `yarn build` clean. `yarn test:run` green.
5. Manual test: Chrome + Firefox + Safari iOS emulation (incl. iPhone SE 375px for mobile full-screen).

**Total estimate**: ~3.5 engineer-days solo; ~2 days with one FE pair after Phase 1.

### Estimated Complexity

| Area | Level | Why |
|---|---|---|
| Frontend | **Medium** | New component tree, focus trap, URL-driven state |
| Backend | **Low** | One service tweak (anonymous masking), no schema change |
| Auth / Middleware | **Medium** | `next=` preservation across 4 touch points (middleware, login page, button, callback) with open-redirect guard |

---

## Testing Strategy

| Type | Focus | Coverage target |
|---|---|---|
| Unit | `ensureSafePath`, `loadLiveBoardData`, `getKudoById` anonymous mask, date formatter | 95% |
| Unit (components) | `KudoDetailModal` rendering, `KudoDetailFooter` button states, `KudoDetailFallback` variants | 80% |
| Integration | Deep-link open (US1), in-board open (US2), heart-sync (US3), self-heart disabled, anonymous masking visible | 70% |
| E2E | *(out of scope for v1 — no Playwright in repo yet)* | — |

### Key Test Scenarios (with file paths)

| # | Scenario | File |
|---|---|---|
| 1 | Deep-link happy path: server renders Live Board + modal for valid id | `src/app/kudos/[id]/__tests__/page.integration.test.tsx` |
| 2 | Deep-link 404: non-existent id → `notFound()` → `not-found.tsx` variant | `src/app/kudos/[id]/__tests__/not-found.test.tsx` |
| 3 | Deep-link auth redirect: unauth user → `/login?next=...` → OAuth → back | `__tests__/middleware.test.ts` + `src/app/auth/callback/__tests__/route.test.ts` |
| 4 | Open-redirect guard: `ensureSafePath` rejects `//evil.com`, `http://evil.com`, `javascript:...`, empty, non-leading-slash | `src/libs/__tests__/safe-redirect.test.ts` |
| 5 | Anonymous masking at service layer | `src/services/kudos/__tests__/kudos-service.test.ts` (extend existing) |
| 6 | Heart sync: toggle in modal → Live Board card reflects new state | `src/components/kudo-detail/__tests__/KudoDetailModal.heart.test.tsx` |
| 7 | Self-heart disabled: current user === sender → button disabled in both surfaces | `src/components/kudo-detail/__tests__/KudoDetailModal.self-heart.test.tsx` |
| 8 | Close pathways: Escape / backdrop / "Đóng" all navigate away | `src/components/kudo-detail/__tests__/useKudoDetailClose.test.tsx` |
| 9 | In-board scroll preservation: open via "Xem chi tiết" → close → scroll unchanged | `src/components/live-board/__tests__/HighlightKudoCard.viewDetails.test.tsx` |
| 10 | Date formatter emits `HH:mm - DD/MM/YYYY` in vi-VN locale | `src/libs/__tests__/format-date.test.ts` |
| 11 | `loadLiveBoardData` parallelises fetches, returns aggregated shape | `src/services/kudos/__tests__/live-board-loader.test.ts` |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed
- [x] `spec.md` finalised (3 open questions noted below as non-blocking given safe defaults)
- [x] `design-style.md` finalised
- [x] `getKudoById` service already in [kudos-service.ts](../../../src/services/kudos/kudos-service.ts)
- [x] `useFocusTrap`, `useClipboard`, `useHeartToggle` hooks exist
- [x] `UserInfoBlock`, `HeartButton`, `CopyLinkButton`, `HashtagBadge` components exist
- [ ] Confirm with product: Q1 (self-like disable vs hide) — **plan assumes disable**
- [ ] Confirm with product: Q2 (hashtag click → Live Board filter) — **plan assumes yes**
- [ ] Confirm with product: Q5 (image click → new tab) — **plan assumes yes**

### External Dependencies

- No new npm packages. No new Supabase config. No new env vars.

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| Next 15 + Turbopack scroll restoration quirks on `router.push` with `scroll: false` | Medium | Low | Test in Phase 4; fall back to scroll-y save/restore via a ref in `HighlightKudos` if needed |
| `router.push('/kudos')` on close re-fetches Live Board RSC (SC-003 violation) | High | Low | Accept as v1 trade-off (explicit in ADR-1); revisit if user feedback demands it. Measured cost ≈ 150–250 ms on warm cache. |
| Open-redirect via `next=` | Low | **High** | Strict `ensureSafePath` helper — must start with `/` and not `//`; unit tests cover known attack patterns. |
| Anonymous `sender_id` leak via `__NEXT_DATA__` | Medium | **High** | Mask at service layer (not UI). Test asserts the payload shape the Server Component produces. |
| In-modal heart toggle doesn't update Live Board card | Medium | Medium | Both share `useHeartToggle` instance; integration test verifies |
| Existing `formatTimestamp` in KudoCard uses `MM/DD/YYYY`, modal uses `DD/MM/YYYY` → visual inconsistency | Medium | Low | Flagged as tech debt in spec. Optional fix: update KudoCard formatter in Phase 7. |
| Deep-link with stale session cookie → middleware redirect loop | Low | Medium | Middleware now clears `sb-*-auth-token` cookies on redirect (already done in previous fix). Verify in Phase 3. |
| Server Component fetch for detail adds latency | Low | Low | `Promise.all` parallelises list + detail; total RTT bound by slowest query. |
| Supabase `additional_redirect_urls` in [config.toml](../../../supabase/config.toml) currently lists only origins (`http://localhost:3000`, `https://127.0.0.1:3000`) — the `?next=` query may cause exact-match failure depending on Supabase Auth version | Medium | Medium | Phase 3 step 1: test the full OAuth round-trip with a real `?next=` param; if Supabase rejects the callback URL with query params, update `additional_redirect_urls` to include wildcards / the callback path explicitly. Document the fix in the PR. |
| Pre-existing Live Board tests break after `mapKudosRow` / service signature changes | Medium | Low | Phase 1 runs existing tests after each refactor; fix fallout (likely test fixtures missing `title`/`anonymous`/`mentions` fields already added in Viết Kudo PR). |

---

## Open Questions (carried forward)

**Blocking plan start**: none. Safe defaults documented.

**Should be answered before Phase 2 merges**:
- **Q1** self-heart on own kudo: disable vs hide? *Plan assumes disable.*
- **Q2** hashtag click → Live Board filter? *Plan assumes yes.*
- **Q5** image click → new-tab? *Plan assumes yes.*

---

## Spec / Design Coverage Matrix

| Spec item | Plan location |
|---|---|
| US1 deep-link | Phase 2 (route + modal shell) + Phase 3 (middleware `next=`) |
| US2 in-board open | Phase 4 (HighlightKudoCard wiring) |
| US3 interactions | Phase 5 (heart + copy + images + hashtag) |
| FR-001 route renders Live Board + modal | Phase 2 step 1–2 |
| FR-002 backdrop shows real content | Phase 2 (page fetches board data too) |
| FR-003 server-direct `getKudoById` | Phase 2 step 1 |
| FR-004 "Kudo không tồn tại" | Phase 6 |
| FR-005 heart-state shared | Phase 5 step 1 (existing `useHeartToggle`) |
| FR-006 copy-link | Phase 5 step 2 |
| FR-007 close → `/kudos` via `router.push` | Phase 2 step 3 (`useKudoDetailClose`) |
| FR-008 hashtag click → filter | Phase 5 step 3 |
| FR-009 anonymous masking server-side | Phase 1 step 4 (`mask-anonymous.ts` helper applied by `getKudoById` + `listKudos` + `getHighlightKudos`) |
| FR-010 keyboard navigation order | Phase 7 step 3 (explicit sequence documented) |
| Edge: loading skeleton | `loading.tsx` + `KudoDetailFallback` (variant `"skeleton"`) |
| Edge: 404 | `not-found.tsx` + service returning `null` triggers `notFound()` |
| Edge: error | `error.tsx` + `KudoDetailFallback` (variant `"error"`) with retry |
| Edge: offline | error.tsx retry button calls `router.refresh()` |
| Edge: `/kudos/{id}/extra` | Next's default 404 handles — no extra work |
| TR-001 `src/app/kudos/[id]/page.tsx` RSC | Phase 2 |
| TR-002 parallel/intercepted vs fallback | **ADR-1** chose fallback (plain dynamic route) |
| TR-003 client modal | Phase 2 step 3 |
| TR-004 no new API endpoint | confirmed |
| TR-005 no double-sanitise | confirmed (render raw stored HTML) |
| TR-006 server masks `sender_id` | Phase 1 step 4 |
| Design tokens | Reused from Live Board; no new tokens |
| All design-style components | Covered in Project Structure |

---

## Next Steps

After plan approval:

1. Run `/momorph.tasks` to generate the ordered task breakdown.
2. Confirm Q1/Q2/Q5 with product (non-blocking; can ship v1 on the safe defaults and revise later).
3. Begin Phase 1 (foundation refactor + helpers) — this is risk-free and unblocks Phase 2.

---

## Notes

- The existing `formatTimestamp` in [KudoCard.tsx](../../../src/components/live-board/KudoCard.tsx) uses `MM/DD/YYYY` — a pre-existing bug for a vi-VN app. The modal explicitly uses `Intl.DateTimeFormat('vi-VN', …)`. Fixing the KudoCard card is out of scope but small enough to fold into Phase 7 if time permits.
- The plan avoids introducing React Query / SWR; the URL is the single source of truth for "which kudo is open".
- `next=` is stored **only in URL** (not in localStorage) — it survives page reload within the OAuth flow, doesn't leak across sessions.
- If Q3 is revisited later and parallel-intercepted routes are adopted, the modal component itself can be reused verbatim — only the routing wrapper changes.
