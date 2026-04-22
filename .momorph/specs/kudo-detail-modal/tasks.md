# Tasks: Kudo Detail Modal

**Feature ID**: `kudo-detail-modal`
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [design-style.md](./design-style.md)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path
```

- **[P]**: Can run in parallel (different files, no blocking dependencies)
- **[Story]**: `[US1]`, `[US2]`, `[US3]` — only on user-story phase tasks
- **|**: Primary file path(s) affected by this task

**User Stories (from [spec.md](./spec.md)):**
- **US1 (P1)** — Open a shared kudo link (deep-link → modal)
- **US2 (P2)** — Open detail from Live Board without losing scroll
- **US3 (P2)** — Interact with the kudo inside the modal

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify prerequisites; no new dependencies in this feature.

- [ ] T001 Verify required icon components exist (`HeartIcon`, `LinkIcon`, `CloseIcon`, `SendIcon`, `SpinnerIcon`, `ChevronLeftIcon`); spot-check imports | src/components/icons/*.tsx
- [ ] T002 [P] Confirm no new npm dependencies required per plan (sanity check of `package.json` vs Dependencies table) | package.json

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Helpers, refactors, and service-layer changes required by ALL user stories.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

### Helpers — TDD

- [ ] T003 [P] Write failing tests for `ensureSafePath` (rejects `//evil.com`, `http://evil.com`, `javascript:`, `\\evil`, empty; accepts `/`, `/kudos`, `/kudos/abc-123`) | src/libs/__tests__/safe-redirect.test.ts
- [ ] T004 [P] Implement `ensureSafePath(next?: string): string | null` returning `null` for unsafe inputs | src/libs/safe-redirect.ts
- [ ] T005 [P] Write failing tests for `formatKudoTimestamp` (vi-VN `HH:mm - DD/MM/YYYY`, zero-padded, invalid ISO → fallback) | src/libs/__tests__/format-date.test.ts
- [ ] T006 [P] Implement `formatKudoTimestamp(iso: string): string` using `Intl.DateTimeFormat('vi-VN', …)` | src/libs/format-date.ts
- [ ] T007 [P] Write failing tests for `maskAnonymousSender` (anonymous=true → sender masked to 'Người ẩn danh' with neutral fields; anonymous=false → unchanged) | src/services/kudos/__tests__/mask-anonymous.test.ts
- [ ] T008 [P] Implement `maskAnonymousSender(kudo: KudosPost): KudosPost` pure helper | src/services/kudos/mask-anonymous.ts

### Service refactors

- [ ] T009 [P] Write failing test for `loadLiveBoardData(userId)` (parallel fetch of 6 sources, aggregated shape) | src/services/kudos/__tests__/live-board-loader.test.ts
- [ ] T010 Implement `loadLiveBoardData(userId)` — extract the inline `Promise.all` from current `/kudos/page.tsx` into a reusable service helper | src/services/kudos/live-board-loader.ts
- [ ] T011 Refactor `/kudos/page.tsx` to call `loadLiveBoardData(user.id)` (no behaviour change) | src/app/kudos/page.tsx
- [ ] T012 Pipe `maskAnonymousSender` into `getKudoById`, `listKudos`, and `getHighlightKudos` — returns are mapped through the helper before leaving the service | src/services/kudos/kudos-service.ts
- [ ] T013 Extend existing `kudos-service.test.ts` to assert anonymous masking is applied in `listKudos` and `getHighlightKudos` (add a seeded anonymous kudo fixture) | src/services/kudos/__tests__/kudos-service.test.ts

**Checkpoint**: Helpers green, service layer masks anonymous senders, `/kudos/page.tsx` refactor is a pure no-op for users. User-story phases can now begin.

---

## Phase 3: User Story 1 — Open a shared kudo link (Priority: P1) 🎯 MVP

**Goal**: `/kudos/[id]` URL renders the Live Board with the detail modal open. Copy-link from Live Board no longer 404s.

**Independent Test**: Copy a kudo's link from Live Board → open in a new tab → Live Board renders behind, detail modal opens centered with correct sender/receiver/title/message/hashtags/image count/heart count → click "Đóng" → URL returns to `/kudos`.

### Shared atoms (US1)

- [ ] T014 [P] [US1] Build `KudoDetailCloseButton` — "Đóng" text button, reused by footer and fallback states | src/components/kudo-detail/KudoDetailCloseButton.tsx
- [ ] T015 [P] [US1] Build `KudoDetailTitle` — uppercase centered heading with `id="kudo-detail-title"` for `aria-labelledby` | src/components/kudo-detail/KudoDetailTitle.tsx
- [ ] T016 [P] [US1] Build `KudoDetailMeta` — timestamp line using `formatKudoTimestamp` | src/components/kudo-detail/KudoDetailMeta.tsx

### Modal body components (US1)

- [ ] T017 [P] [US1] Build `KudoDetailHeader` — sender → receiver via `UserInfoBlock` (avatarSize=96, layout='vertical') + divider | src/components/kudo-detail/KudoDetailHeader.tsx
- [ ] T018 [P] [US1] Build `KudoDetailMessage` — cream-lighter box, renders sanitized HTML via `dangerouslySetInnerHTML` | src/components/kudo-detail/KudoDetailMessage.tsx
- [ ] T019 [P] [US1] Build `KudoDetailFooter` — three slots: `HeartButton` | `CopyLinkButton` | `KudoDetailCloseButton` (behaviours wired by parent) | src/components/kudo-detail/KudoDetailFooter.tsx
- [ ] T020 [P] [US1] Build `KudoDetailFallback` with `variant: "skeleton" \| "not-found" \| "error"` | src/components/kudo-detail/KudoDetailFallback.tsx

### Modal orchestration (US1)

- [ ] T021 [US1] Build `useKudoDetailClose` hook — returns a `() => void` that calls `router.push('/kudos', { scroll: false })` | src/components/kudo-detail/useKudoDetailClose.ts
- [ ] T022 [US1] Build `KudoDetailModal` shell: `role="dialog"`, `aria-modal`, `aria-labelledby`, backdrop, focus trap via `useFocusTrap`, Escape listener, children composition (Header → Meta → Title → Message → hashtag chips → Footer) | src/components/kudo-detail/KudoDetailModal.tsx
- [ ] T023 [US1] Add `initialOpenKudo?: KudosPost \| null` and `initialDetailVariant?: "loaded" \| "not-found" \| "error" \| "skeleton"` props to `LiveBoardPage`; conditionally mount `<KudoDetailModal>` | src/components/live-board/LiveBoardPage.tsx

### Route + Next.js boundaries (US1)

- [ ] T024 [US1] Create Server Component at `/kudos/[id]/page.tsx` — fetches `loadLiveBoardData(user.id)` + `getKudoById(id, user.id)` in parallel; calls `notFound()` when kudo is null; otherwise renders `<LiveBoardPage initialOpenKudo={kudo} />` | src/app/kudos/[id]/page.tsx
- [ ] T025 [US1] Add `not-found.tsx` — renders `<LiveBoardPage initialOpenKudo={null} initialDetailVariant="not-found" />` so the backdrop still shows board | src/app/kudos/[id]/not-found.tsx
- [ ] T026 [US1] Add `error.tsx` (Client Component per Next requirement) — renders fallback with `variant="error"` and retry button invoking `reset()` / `router.refresh()` | src/app/kudos/[id]/error.tsx
- [ ] T027 [US1] Add `loading.tsx` — RSC Suspense boundary, renders `<LiveBoardPage initialOpenKudo={null} initialDetailVariant="skeleton" />` | src/app/kudos/[id]/loading.tsx

### Middleware + OAuth `next=` plumbing (US1)

- [ ] T028 [US1] Extend `middleware.ts` — when redirecting to `/login`, append `?next=<encoded pathname + search>` (skip for paths already starting with `/login` or `/auth/callback`) | middleware.ts
- [ ] T029 [US1] Update `(auth)/login/page.tsx` Server Component — read `searchParams.next`, validate via `ensureSafePath`, pass safe value to `<LoginButton next={...} />` | src/app/(auth)/login/page.tsx
- [ ] T030 [US1] Update `LoginButton` — accept `next?: string` prop; when present, build `redirectTo = ${origin}/auth/callback?next=${encodeURIComponent(next)}` | src/components/login/LoginButton.tsx
- [ ] T031 [US1] Update `/auth/callback/route.ts` — after `exchangeCodeForSession`, redirect to `ensureSafePath(searchParams.get('next')) ?? '/'` | src/app/auth/callback/route.ts
- [ ] T032 [US1] Verify Supabase `additional_redirect_urls` in `supabase/config.toml` accepts callback URL with `?next=` query (test the full OAuth round-trip; update allow-list if needed) | supabase/config.toml

### Integration tests (US1)

- [ ] T033 [US1] Integration test: deep-link happy path — navigate to `/kudos/{seededId}` → assert modal rendered with correct content → click Đóng → URL → `/kudos` | src/app/kudos/[id]/__tests__/page.integration.test.tsx
- [ ] T034 [US1] Integration test: invalid/unknown id → `notFound()` → `not-found.tsx` variant visible | src/app/kudos/[id]/__tests__/not-found.test.tsx
- [ ] T035 [US1] Unit test: `useKudoDetailClose` always calls `router.push('/kudos', { scroll: false })` | src/components/kudo-detail/__tests__/useKudoDetailClose.test.tsx
- [ ] T036 [US1] Integration test: unauth user → middleware redirects to `/login?next=/kudos/{id}` → after OAuth callback → lands on `/kudos/{id}` | __tests__/middleware.test.ts + src/app/auth/callback/__tests__/route.test.ts

**Checkpoint**: US1 MVP is functional. Paste any kudo link in a new tab, modal opens; close returns to Live Board. Deep-link through login works.

---

## Phase 4: User Story 2 — Open detail from Live Board (Priority: P2)

**Goal**: Clicking "Xem chi tiết" on a highlight kudo opens the modal in place. Scroll position of the Live Board is preserved across open/close cycles.

**Independent Test**: Scroll halfway down Live Board → click "Xem chi tiết" → modal opens; `window.scrollY` unchanged → click Đóng → scroll position still unchanged; carousel index preserved.

- [ ] T037 [US2] Wire `HighlightKudoCard.onViewDetails` prop (currently unused) to `router.push(/kudos/${kudos.id}, { scroll: false })` | src/components/live-board/HighlightKudoCard.tsx
- [ ] T038 [US2] Thread `onViewDetails` from `HighlightKudos` → `KudosCarousel` → `HighlightKudoCard` (trivial prop drill if not already wired) | src/components/live-board/HighlightKudos.tsx, src/components/live-board/KudosCarousel.tsx
- [ ] T039 [US2] Integration test: in-board trigger preserves `window.scrollY` across open→close via mocked `next/navigation` router | src/components/live-board/__tests__/HighlightKudoCard.viewDetails.test.tsx

**Checkpoint**: US1 + US2 complete — users can reach the detail view from either a pasted link or from the highlight carousel, with correct UX.

---

## Phase 5: User Story 3 — Interact inside the modal (Priority: P2)

**Goal**: Heart / copy-link / hashtag click / image click all work inside the modal, with state shared back to the Live Board feed.

**Independent Test**: Open modal → heart toggles optimistically + count updates → close → Live Board card reflects new heart state; Copy Link shows success toast; clicking hashtag navigates to `/kudos?hashtag={id}` and closes the modal; clicking an image opens it in a new tab.

### Heart integration (US3)

- [ ] T040 [US3] In `LiveBoardPage`, lift the `useHeartToggle` instance so both `AllKudos` and `KudoDetailModal` receive the same hook return (pass `hearts` and `currentUserId` down); detail modal consumes via prop or context | src/components/live-board/LiveBoardPage.tsx
- [ ] T041 [US3] Wire `KudoDetailFooter` → `HeartButton` with `liked={hearts.isLiked(kudoId)}`, `count={hearts.heartCount(kudoId)}`, `disabled={kudo.senderId === currentUserId}`, `onToggle={() => hearts.toggleHeart(kudoId, { senderId, currentUserId })}` | src/components/kudo-detail/KudoDetailFooter.tsx
- [ ] T042 [US3] Integration test: heart toggle in modal updates Live Board card state after close | src/components/kudo-detail/__tests__/KudoDetailModal.heart.test.tsx
- [ ] T043 [US3] Unit test: self-heart button disabled when `senderId === currentUserId` in both surfaces | src/components/kudo-detail/__tests__/KudoDetailModal.self-heart.test.tsx

### Copy-link (US3)

- [ ] T044 [US3] In `KudoDetailFooter`, use existing `useClipboard` (reuse Live Board's instance if possible; otherwise mount a local one with the same toast copy) to copy `${window.location.origin}/kudos/${kudo.id}` | src/components/kudo-detail/KudoDetailFooter.tsx

### Hashtag click (US3)

- [ ] T045 [US3] In `KudoDetailModal`, the inline hashtag list wires each `HashtagBadge.onClick` → close modal first (`useKudoDetailClose`) then `router.push(/kudos?hashtag=${id})` | src/components/kudo-detail/KudoDetailModal.tsx

### Images (US3)

- [ ] T046 [US3] Build `KudoDetailImages` — responsive grid `grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3`, `<Image>` with object-cover, click → `window.open(url, '_blank', 'noopener,noreferrer')` | src/components/kudo-detail/KudoDetailImages.tsx
- [ ] T047 [US3] Mount `KudoDetailImages` inside `KudoDetailModal` between `KudoDetailMessage` and the hashtag list; skip render when `kudos.images.length === 0` | src/components/kudo-detail/KudoDetailModal.tsx

**Checkpoint**: US1 + US2 + US3 complete — modal is fully interactive and state-synced.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Responsive behaviour, accessibility, visual consistency, smoke-test across browsers.

- [ ] T048 [P] Responsive overrides for `KudoDetailModal`: mobile (< 640px) full-screen + sticky footer; tablet (640–1023px) max-width 640; desktop (≥ 1024px) max-width 720 | src/components/kudo-detail/KudoDetailModal.tsx
- [ ] T049 [P] Accessibility pass: confirm `role="dialog"`, `aria-modal="true"`, `aria-labelledby="kudo-detail-title"`, focus on close button on open, focus returns to trigger on close; Tab order documented in plan | src/components/kudo-detail/KudoDetailModal.tsx
- [ ] T050 [P] Manual keyboard walk: Escape closes; Tab cycles title → message → images → hashtags → heart → copy → close; no focus escapes modal | (manual — record in PR description)
- [ ] T051 [P] NVDA / VoiceOver dry-run on modal; verify ARIA labels are announced correctly | (manual — record in PR description)
- [ ] T052 [P] Anonymous-kudo render check: sender block shows "Người ẩn danh" + neutral avatar; no `sender.id` in the HTML payload nor in `__NEXT_DATA__` | src/components/kudo-detail/__tests__/KudoDetailModal.anonymous.test.tsx
- [ ] T053 [P] Optional: update `formatTimestamp` in `KudoCard.tsx` from `MM/DD/YYYY` → vi-VN `DD/MM/YYYY` (reuse `formatKudoTimestamp`) to keep card + modal formats consistent | src/components/live-board/KudoCard.tsx
- [ ] T054 Run `yarn lint` with zero warnings | (runtime)
- [ ] T055 Run `yarn build` to verify Cloudflare Workers compatibility (no node-only APIs sneaking in) | (runtime)
- [ ] T056 Run `yarn test:run` — all green, including pre-existing suites | (runtime)
- [ ] T057 Cross-browser smoke test: Chrome, Firefox, Safari iOS emulation (iPhone SE 375px); record any regressions | (manual)
- [ ] T058 [P] Follow-up tickets for post-MVP: SC-003 (migrate to parallel-intercepted routes if telemetry shows close re-fetch is painful); mention click → user profile nav; image lightbox | (ticket creation)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)** → no dependencies. Can start immediately.
- **Phase 2 (Foundation)** → depends on Phase 1. Blocks all user stories.
- **Phase 3 (US1 MVP)** → depends on Phase 2.
- **Phase 4 (US2)** → depends on Phase 3 (needs route + modal shell).
- **Phase 5 (US3)** → depends on Phase 3 (needs modal shell); can run in parallel with Phase 4.
- **Phase 6 (Polish)** → depends on all desired user stories being complete.

### Within Each Story (TDD ordering)

Helpers first → atoms → composed components → route integration → middleware/OAuth → integration tests.

### Parallel Opportunities

- **Phase 2**: T003/T004, T005/T006, T007/T008, T009 all `[P]` — 6 tasks run in parallel. T010–T013 are sequential within the service file but independent of helpers.
- **Phase 3 atoms**: T014/T015/T016/T017/T018/T019/T020 all `[P]` — 7 component tasks in parallel.
- **Phase 3 route files**: T025/T026/T027 are `[P]` but depend on T023 (LiveBoardPage prop signature).
- **Phase 3 middleware chain**: T028→T029→T030→T031→T032 are sequential (each consumes the previous output).
- **Phase 5 heart + copy + images**: T040 blocks T041/T044; T042/T043/T046 `[P]` after that.
- **Phase 6 polish**: T048–T053 and T058 all `[P]`.

### Parallel Execution Examples

- **Engineer A (foundation helpers)**: T003→T004, T005→T006, T007→T008, T009→T010 in parallel.
- **Engineer B (foundation wiring)**: T011→T012→T013 sequentially after A's helpers land.
- **Phase 3 split**:
  - **Frontend pair**: T014–T020 atoms → T021–T023 shell → T024–T027 route files → T033–T035 tests.
  - **Backend/auth pair**: T028–T032 middleware + OAuth chain → T036 end-to-end test.

---

## Implementation Strategy

### MVP First (Recommended)

1. **Phase 1 + 2** (~0.5 day) — helpers + service refactors. Zero user-visible change; risk-free.
2. **Phase 3** (~1.5 days) — deep-link modal + OAuth next= plumbing. 🎯 **Ship to staging for US1 acceptance test**.
3. Validate with product: Q1 / Q2 / Q5 answers if they diverge from plan's safe defaults.

### Incremental Delivery

1. Setup + Foundation → 0.5 day
2. US1 → **test & deploy** → 1.5 days
3. US2 → test & deploy → 0.5 day
4. US3 → test & deploy → 0.5 day
5. Polish → 0.5 day

**Total**: ~3.5 engineer-days solo; ~2 days with one FE + one BE/auth pair after Phase 2.

---

## Blocking Open Questions

None. Plan ships safe defaults for:
- **Q1** self-heart disable (plan assumes disable — T041 wires `disabled={senderId === currentUserId}`)
- **Q2** hashtag click → Live Board filter (plan assumes yes — T045 routes to `/kudos?hashtag=`)
- **Q5** image click → new tab (plan assumes yes — T046 uses `window.open`)

If product answers differ, the affected tasks (T041, T045, T046) may need small adjustments but don't block the rest of the plan.

---

## Notes

- All 58 tasks follow the strict checklist format: `- [ ] T### [P?] [Story?] Description | file/path`.
- Setup (T001–T002) and Foundation (T003–T013) phases have **no story label**.
- Phase 3 (US1), Phase 4 (US2), Phase 5 (US3) tasks all carry the correct `[US#]` label.
- Polish (T048–T058) has no story label.
- Commit after each task or logical group; commit messages reference `spec:kudo-detail-modal` plus task IDs.
- Run `yarn test:run` before moving to the next phase.
- The plan flags Supabase `additional_redirect_urls` as a potential OAuth config issue (T032). Verify early in Phase 3.
- Follow-up tickets (T058) are out of scope but should be captured before closing the PR.
