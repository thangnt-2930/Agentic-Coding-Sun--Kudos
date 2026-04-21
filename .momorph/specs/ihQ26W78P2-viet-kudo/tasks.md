# Tasks: Viết Kudo (Send Kudos Dialog)

**Frame**: `ihQ26W78P2-viet-kudo`
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [design-style.md](./design-style.md)

---

## Task Format

```
- [ ] T### [P?] [Story?] Description | file/path.ts
```

- **[P]**: Can run in parallel (different files, no blocking dependencies)
- **[Story]**: Which user story this belongs to (US1, US2, US3, US4) — only on story phase tasks
- **|**: Primary file path(s) affected by this task

**User Stories (from [spec.md](./spec.md)):**
- **US1 (P1)** — Send a basic kudo to a teammate
- **US2 (P2)** — Write an expressive message with formatting, mentions, and images
- **US3 (P2)** — Send a kudo anonymously
- **US4 (P3)** — Discard a draft and close the modal

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Dependencies, asset prep, environment.

- [ ] T001 Install new npm dependencies | package.json — run `yarn add @tiptap/react @tiptap/starter-kit @tiptap/extension-link @tiptap/extension-mention @tiptap/suggestion isomorphic-dompurify zustand`
- [ ] T002 [P] Verify React 19 compatibility for TipTap by mounting a throwaway `<EditorContent editor={useEditor({ extensions: [StarterKit] })} />` in a scratch test; confirm no hydration/ref warnings | src/components/send-kudos/__tests__/tiptap-smoke.test.tsx
- [ ] T003 [P] Audit [src/components/icons/](../../../src/components/icons/) for missing glyphs (ChevronDownIcon, BoldIcon, ItalicIcon, StrikeIcon, ListIcon, LinkIcon, QuoteIcon, SendIcon, CloseIcon, PlusIcon, CloseTinyIcon, Spinner); add any missing as stateless SVG components | src/components/icons/*.tsx
- [ ] T004 Create Supabase Storage bucket `kudo-images` (public read, authenticated write, 5 MB max, MIME allowlist: image/jpeg, image/png, image/webp) locally via `supabase/config.toml`; document manual production creation step | supabase/config.toml
- [ ] T005 [P] Add z-index + Viết Kudo CSS custom properties to globals (`--z-header: 40`, `--z-modal-backdrop: 45`, `--z-modal: 50`, `--z-dropdown-above-modal: 60`, `--color-kudo-modal-bg` alias of `--color-card-bg-cream`, `--color-link-accent: #DFA72D`) | src/app/globals.css

---

## Phase 2: Foundation (Blocking Prerequisites)

**Purpose**: Database, shared types, stores, and utility layers required by ALL user stories.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [ ] T006 Write Supabase migration: add `title TEXT NOT NULL`, `anonymous BOOLEAN NOT NULL DEFAULT false`, create `kudo_mentions` junction + RLS + index on `lower(title)` | supabase/migrations/20260421120000_kudos_title_anonymous_mentions.sql
- [ ] T007 Apply migration locally (`make db-reset` or `supabase db reset`) and verify tables exist | (runtime check, no file)
- [ ] T008 [P] Extend `KudosPost` type with `title: string`, `anonymous: boolean`; add `MentionUser` type | src/types/live-board.ts
- [ ] T009 [P] Add `src/types/send-kudos.ts` with `SendKudosFormState`, `SendKudosAction`, `UploadedImage`, `TitleSuggestion` types | src/types/send-kudos.ts
- [ ] T010 [P] Extend `createKudosSchema` with `title.trim().min(1).max(100)`, `mentions[]`, `anonymous`, tighten `hashtags.min(1)`; add `searchUsersSchema`, `listTitlesSchema`, `uploadRequestSchema`, `createHashtagSchema` | src/services/kudos/schemas.ts
- [ ] T011 [P] Write Vitest for extended `createKudosSchema` (title length boundaries, hashtags min, anonymous default, mentions cap) — test must fail before T010 implementation (TDD) | src/services/kudos/__tests__/schemas.test.ts
- [ ] T012 [P] Create `sanitize-html.ts` DOMPurify wrapper with allowlist (`p b i s em strong a blockquote ol ul li br span[data-mention-user-id]`); TDD with XSS payloads (`<script>`, `<img onerror>`, `javascript:` URLs) | src/libs/sanitize-html.ts + src/libs/__tests__/sanitize-html.test.ts
- [ ] T013 [P] Create `use-debounced-value` hook (generic, 250 ms default) + test | src/hooks/use-debounced-value.ts + src/hooks/__tests__/use-debounced-value.test.ts
- [ ] T014 [P] Create `use-focus-trap` hook (WAI-ARIA dialog focus trap, saves/restores trigger) + test | src/hooks/use-focus-trap.ts + src/hooks/__tests__/use-focus-trap.test.ts
- [ ] T015 [P] Create Zustand `kudo-modal-store` (`{ isOpen, open, close, triggerElement }`) + test | src/libs/stores/kudo-modal-store.ts + src/libs/stores/__tests__/kudo-modal-store.test.ts
- [ ] T016 [P] Create test factories for `user`, `kudo`, `hashtag` | src/tests/factories/index.ts
- [ ] T017 Extend `createKudos` service to accept `title`, `anonymous`, `mentions[]`; insert into `kudo_mentions` junction; write TDD tests first | src/services/kudos/kudos-service.ts + src/services/kudos/__tests__/kudos-service.test.ts
- [ ] T018 Update `mapKudosRow` to expose `title` and `anonymous` in `KudosPost` returns | src/services/kudos/kudos-service.ts
- [ ] T019 Add `prependKudo(kudo: KudosPost)` method to `use-kudos-feed`; preserve `nextCursor` semantics; write test | src/hooks/use-kudos-feed.ts + src/hooks/__tests__/use-kudos-feed.test.ts

**Checkpoint**: Schema migrated, types extended, stores/hooks/sanitizer ready. Story phases can begin.

---

## Phase 3: User Story 1 — Send a basic kudo (Priority: P1) 🎯 MVP

**Goal**: A logged-in user opens the modal from the Live Board, selects a recipient, picks a danh hiệu, writes a plain-text message, attaches ≥ 1 hashtag, and submits. The kudo appears at the top of the Live Board.

**Independent Test**: From a seeded Live Board, click the pill input → modal opens with focus on recipient → fill all required fields with valid values → click "Gửi" → assert (a) modal closes, (b) success toast, (c) new kudo is first on the Live Board with the danh hiệu as its headline, (d) database has the corresponding row.

### Backend (US1)

- [ ] T020 [P] [US1] Create `search-users` service (case-insensitive `ilike` on `profiles.name` and `profiles.email`, excludes current user, limit 8) + test | src/services/kudos/search-users.ts + src/services/kudos/__tests__/search-users.test.ts
- [ ] T021 [P] [US1] Create `list-title-suggestions` service (distinct titles from `kudos` ordered by `max(created_at) DESC`, optional prefix filter, limit 8) + test | src/services/kudos/list-title-suggestions.ts + src/services/kudos/__tests__/list-title-suggestions.test.ts
- [ ] T022 [US1] Create `GET /api/users/search?q=` route handler (auth guard, Zod parse, delegates to service) | src/app/api/users/search/route.ts + src/app/api/users/search/__tests__/route.test.ts
- [ ] T023 [US1] Create `GET /api/titles?search=` route handler | src/app/api/titles/route.ts + src/app/api/titles/__tests__/route.test.ts
- [ ] T024 [US1] Extend `GET /api/hashtags` to accept `?search=` query filter; no breaking change to existing callers | src/app/api/hashtags/route.ts + src/app/api/hashtags/__tests__/route.test.ts

### Frontend — Shared atoms (US1)

- [ ] T025 [P] [US1] Create `FieldLabel` atom (renders text + optional red `*`, proper `htmlFor` association) + test | src/components/send-kudos/shared/FieldLabel.tsx + __tests__
- [ ] T026 [P] [US1] Create `FieldHelper` atom (helper or error text variant, honors `aria-describedby`) + test | src/components/send-kudos/shared/FieldHelper.tsx + __tests__
- [ ] T027 [P] [US1] Create `MaxCount` atom ("Tối đa N" small text) + test | src/components/send-kudos/shared/MaxCount.tsx + __tests__
- [ ] T028 [US1] Create `ComboboxBase` component (input + listbox popover, keyboard nav, `aria-expanded`, `aria-activedescendant`, generic `<T>` items) + test | src/components/send-kudos/shared/ComboboxBase.tsx + __tests__

### Frontend — Form core (US1)

- [ ] T029 [US1] Write pure reducer `sendKudosReducer` (all actions: set-recipient, set-title, set-message, add/remove-hashtag, add/remove-image, set-anonymous, reset, submitting-start/success/error) + exhaustive test (state transitions only, no render) | src/components/send-kudos/SendKudosForm.tsx + src/components/send-kudos/__tests__/reducer.test.ts
- [ ] T030 [US1] Create `use-send-kudos` hook (orchestrates validate → POST /api/kudos → onSuccess(kudo) callback → reset); handles 400/401/500 paths | src/hooks/use-send-kudos.ts + src/hooks/__tests__/use-send-kudos.test.ts

### Frontend — Fields (US1)

- [ ] T031 [P] [US1] Build `RecipientField` (wraps `ComboboxBase`, fetches `/api/users/search?q=` with debounced value, shows "Không tìm thấy người dùng" empty row, excludes self) + test | src/components/send-kudos/RecipientField.tsx + __tests__
- [ ] T032 [P] [US1] Build `TitleField` (wraps `ComboboxBase`, fetches `/api/titles?search=`, accepts free-typed value, renders helper text under field) + test | src/components/send-kudos/TitleField.tsx + __tests__
- [ ] T033 [P] [US1] Build plain-text `MessageEditor` (temporary `<textarea>` with placeholder; will be swapped in Phase 4) + test | src/components/send-kudos/MessageEditor.tsx + __tests__
- [ ] T034 [P] [US1] Build `HashtagChip` (selected chip with remove `x`, active state) + test | src/components/send-kudos/HashtagChip.tsx + __tests__
- [ ] T035 [P] [US1] Build `AddHashtagButton` (yellow "+ Hashtag" chip that toggles `HashtagPickerPopover`) + test | src/components/send-kudos/AddHashtagButton.tsx + __tests__
- [ ] T036 [US1] Build `HashtagPickerPopover` (dropdown over `/api/hashtags?search=`, supports free-create via `POST /api/hashtags` — see T041, validation 1–5) + test | src/components/send-kudos/HashtagPickerPopover.tsx + __tests__
- [ ] T037 [US1] Build `HashtagField` (composes label + chips + add button + MaxCount) + test | src/components/send-kudos/HashtagField.tsx + __tests__

### Frontend — Shell (US1)

- [ ] T038 [P] [US1] Build `ModalFooter` (Hủy + Gửi buttons, loading state on submit) + test | src/components/send-kudos/ModalFooter.tsx + __tests__
- [ ] T039 [US1] Build `SendKudosForm` (composes fields, owns reducer, renders `ModalFooter`) + test | src/components/send-kudos/SendKudosForm.tsx + __tests__
- [ ] T040 [US1] Build `SendKudosModal` (dialog container, backdrop, focus trap, escape/backdrop handlers, subscribes to `kudo-modal-store`) + test | src/components/send-kudos/SendKudosModal.tsx + __tests__

### Backend wrap (US1)

- [ ] T041 [US1] Add `POST /api/hashtags` handler (Zod-validated insert, unique by `lower(name)`, returns row) | src/app/api/hashtags/route.ts (extend)
- [ ] T042 [US1] Create `create-hashtag` service (upsert by lower(name)) + test | src/services/kudos/create-hashtag.ts + src/services/kudos/__tests__/create-hashtag.test.ts

### Integration & wiring (US1)

- [ ] T043 [US1] Wire `KudosInputBar` `onClick` to `kudoModalStore.open()`; store trigger element for focus restoration | src/components/live-board/KudosInputBar.tsx
- [ ] T044 [US1] Mount `<SendKudosModal />` once in `LiveBoardPage`, behind `next/dynamic({ ssr: false })`; pass `onSuccess={(kudo) => feed.prependKudo(kudo)}` | src/components/live-board/LiveBoardPage.tsx
- [ ] T045 [US1] Update `KudoCard` to render `title` as the headline | src/components/live-board/KudoCard.tsx + __tests__ update
- [ ] T046 [US1] Wire success toast via existing `Toast.tsx` ("Đã gửi kudo!") — no duplication | src/components/live-board/Toast.tsx reuse + integration in LiveBoardPage
- [ ] T047 [US1] Integration test: open modal → fill → submit → mocked `POST /api/kudos` returns 201 → assert `prependKudo` called, modal closes, toast shown | src/components/send-kudos/__tests__/integration-us1.test.tsx

**Checkpoint**: US1 MVP is end-to-end functional. A user can send a basic plain-text kudo with recipient, danh hiệu, and hashtags. Submit, success, and the Live Board refreshes.

---

## Phase 4: User Story 2 — Expressive message with formatting, mentions, and images (Priority: P2)

**Goal**: User can apply rich-text formatting, `@mention` colleagues, and attach up to 5 images.

**Independent Test**: With a valid draft, toggle each toolbar format button and verify it applies to selected text; type `@xyz` → autocomplete popover → pick a user → `@mention` chip inserted; attach 3 images then 2 more → thumbnails render; after 5 attached → "+ Image" hidden; remove one → "+ Image" returns.

### Rich-text editor (US2)

- [ ] T048 [P] [US2] Replace plain `<textarea>` `MessageEditor` with TipTap `<EditorContent>`: StarterKit + Link + Mention + Suggestion; expose `getHTML()` for submit; wrap with `next/dynamic({ ssr: false })` | src/components/send-kudos/MessageEditor.tsx (rewrite) + __tests__
- [ ] T049 [P] [US2] Build `MentionList` popover (keyboard-selectable suggestion list backed by `/api/users/search?q=`) with test | src/components/send-kudos/MentionList.tsx + __tests__
- [ ] T050 [US2] Build `FormatToolbar` (6 toggle buttons: B, I, S, numbered list, link, quote; `aria-pressed` reflects editor state; first/last rounded corners per design-style) + test | src/components/send-kudos/FormatToolbar.tsx + __tests__
- [ ] T051 [P] [US2] Build `CommunityStandardsLink` (right-aligned link in toolbar; until Q7 resolved, click shows a "sắp ra mắt" toast and `console.warn`) + test | src/components/send-kudos/CommunityStandardsLink.tsx + __tests__

### Image upload (US2)

- [ ] T052 [P] [US2] Create `get-upload-url` service (generates Supabase Storage signed upload URL for `kudo-images` bucket, 5-minute TTL, MIME + size guard) + test | src/services/kudos/get-upload-url.ts + src/services/kudos/__tests__/get-upload-url.test.ts
- [ ] T053 [US2] Create `POST /api/upload` handler (Zod parses `{ filename, contentType, size }`, returns `{ uploadUrl, publicUrl, fileId }`; rejects on size > 5 MB or unsupported MIME with 413) | src/app/api/upload/route.ts + src/app/api/upload/__tests__/route.test.ts
- [ ] T054 [P] [US2] Build `ImageThumbnail` (80×80 tile, `next/image`, red `MM_MEDIA_Close Tiny` remove button, uploading spinner overlay, error state) + test | src/components/send-kudos/ImageThumbnail.tsx + __tests__
- [ ] T055 [US2] Build `ImageUploader` (label + thumbnail list + "+ Image" button hidden at 5; orchestrates `POST /api/upload` → direct PUT to bucket; updates `UploadedImage[]`; propagates per-thumbnail errors) + test | src/components/send-kudos/ImageUploader.tsx + __tests__

### Server-side hardening (US2)

- [ ] T056 [US2] Wire `sanitize-html.ts` into `createKudos` service before DB insert; add test for XSS payload ends up stripped | src/services/kudos/kudos-service.ts update + __tests__/xss.test.ts
- [ ] T057 [US2] Extend `createKudos` service to insert `kudo_mentions` rows extracted from the sanitized message's `span[data-mention-user-id]` tags | src/services/kudos/kudos-service.ts (extend)

### Integration (US2)

- [ ] T058 [US2] Wire `FormatToolbar` + `MessageEditor` + `MentionList` into `SendKudosForm`; update reducer to hold HTML string + mentions[]; update `use-send-kudos` to send both in the POST | src/components/send-kudos/SendKudosForm.tsx + src/hooks/use-send-kudos.ts
- [ ] T059 [US2] Wire `ImageUploader` into `SendKudosForm`; gate Submit on `uploadingCount === 0` | src/components/send-kudos/SendKudosForm.tsx
- [ ] T060 [US2] Integration test: draft with bold + italic + mention + 3 images → submit → assert payload contains sanitized HTML, image URLs, and mentions[] | src/components/send-kudos/__tests__/integration-us2.test.tsx

**Checkpoint**: US1 + US2 complete. Kudos can be expressive with rich text, mentions, and images.

---

## Phase 5: User Story 3 — Send a kudo anonymously (Priority: P2)

**Goal**: User can check "Gửi ẩn danh" and have their identity masked on public views.

**Independent Test**: Enable toggle → submit → assert payload has `anonymous: true`; Live Board card renders "Người ẩn danh" + placeholder avatar; database row retains true `sender_id` for audit; mentioned recipient sees masked sender in their (mocked) notification.

- [ ] T061 [P] [US3] Build `AnonymousToggle` checkbox row (label + checkbox, bound to reducer) + test | src/components/send-kudos/AnonymousToggle.tsx + __tests__
- [ ] T062 [US3] Wire `AnonymousToggle` into `SendKudosForm`; confirm reducer action `set-anonymous` flips the flag; `use-send-kudos` includes it in POST body | src/components/send-kudos/SendKudosForm.tsx + src/hooks/use-send-kudos.ts
- [ ] T063 [US3] Update `KudoCard` to render "Người ẩn danh" + neutral avatar (`MM_MEDIA_AnonymousAvatar` or gray placeholder) when `kudo.anonymous` is true | src/components/live-board/KudoCard.tsx + __tests__ update
- [ ] T064 [US3] Integration test: submit with `anonymous: true` → assert DB row has `anonymous = true` and `sender_id = current user`; Live Board card renders anonymous | src/components/send-kudos/__tests__/integration-us3.test.tsx

**Checkpoint**: US1 + US2 + US3 complete.

---

## Phase 6: User Story 4 — Discard a draft and close the modal (Priority: P3)

**Goal**: User can cancel via "Hủy", Escape, or backdrop click. Dirty forms prompt confirmation.

**Independent Test**: Open → type something → "Hủy" → confirmation prompt → "Ok" → modal closes, state cleared; re-open → fields empty. Repeat with Escape and backdrop click.

- [ ] T065 [US4] Track `isDirty` in reducer (true after any set-* action other than reset) + test | src/components/send-kudos/SendKudosForm.tsx + __tests__
- [ ] T066 [US4] Implement dirty-close confirm in `SendKudosModal` (uses `window.confirm("Bạn có chắc muốn hủy? Nội dung sẽ không được lưu.")` — no custom confirm dialog in v1) + test | src/components/send-kudos/SendKudosModal.tsx + __tests__
- [ ] T067 [US4] Wire close triggers: Cancel button click, backdrop click (only when mousedown + mouseup both on backdrop), Escape key; each routes through the dirty-check | src/components/send-kudos/SendKudosModal.tsx
- [ ] T068 [US4] Integration test: open → fill → Escape → confirm → assert modal closes and state resets | src/components/send-kudos/__tests__/integration-us4.test.tsx

**Checkpoint**: All user stories complete.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, responsive overrides, loading/error polish, documentation.

- [ ] T069 [P] Implement responsive overrides for mobile (< 640px) and tablet (640–1023px) per design-style: full-screen modal on mobile, stacked footer with "Gửi" on top, image tile 64×64 | src/components/send-kudos/SendKudosModal.tsx + related
- [ ] T070 [P] Accessibility pass: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, `aria-describedby`, `aria-required`, `aria-invalid`, `aria-pressed` on toolbar toggles, `aria-expanded` on comboboxes, `aria-live="polite"` region for submit feedback | src/components/send-kudos/*.tsx
- [ ] T071 [P] Manual keyboard-only walkthrough: Tab/Shift+Tab cycles inside modal, Escape closes, Enter submits when focus inside non-editor field; document any gaps | (manual test + docs comment in SendKudosModal.tsx)
- [ ] T072 [P] Add loading and error state treatments for each field (red borders via `--color-error`, helper error variants, `aria-invalid`) across all components | src/components/send-kudos/*.tsx
- [ ] T073 [P] Add Submit button loading state: replace send icon with Spinner, keep "Gửi" text, disable Hủy + Gửi | src/components/send-kudos/ModalFooter.tsx
- [ ] T074 [P] Add thumbnail uploading state: spinner overlay + grayscale filter, disable remove `x` | src/components/send-kudos/ImageThumbnail.tsx
- [ ] T075 Run `yarn lint` with zero warnings; run `yarn build` to verify Cloudflare Workers compat (DOMPurify + TipTap in server-bundle paths) | (no file — runtime gate)
- [ ] T076 Lighthouse accessibility audit on `/kudos` with modal open — target score ≥ 95; fix findings | (manual + follow-up tasks as needed)
- [ ] T077 Cross-browser smoke test: Chrome, Firefox, Safari (macOS + iOS emulation) — record any regressions | (manual test + bug tickets if needed)
- [ ] T078 [P] Follow-up tickets for post-MVP: rate-limiting for `POST /api/kudos`, localStorage draft autosave (Q9), curated-list variant if Q1 shifts | (no code — ticket creation only)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies. Can start immediately.
- **Phase 2 (Foundation)**: Depends on Phase 1 completion. Blocks all user stories.
- **Phase 3 (US1 MVP)**: Depends on Phase 2.
- **Phase 4 (US2)**: Depends on Phase 3 (needs the form shell and modal).
- **Phase 5 (US3)**: Depends on Phase 3 (needs the form reducer) — can run in parallel with Phase 4 once Phase 3 lands.
- **Phase 6 (US4)**: Depends on Phase 3 (needs `SendKudosModal`).
- **Phase 7 (Polish)**: Depends on all desired user stories being complete.

### Within Each Story (TDD ordering)

Tests (schema + reducer + services) → shared atoms → field components → shell → wiring → integration test.

### Parallel Opportunities

- **Phase 1**: T002, T003, T005 are all [P].
- **Phase 2**: T008, T009, T010, T011, T012, T013, T014, T015, T016 all [P] after T006/T007 complete.
- **Phase 3**: All atoms (T025–T027) [P]; all fields (T031–T035) [P]; backend services (T020, T021) [P]; two people can split frontend/backend.
- **Phase 4**: T048, T049, T051, T052, T054 are [P].
- **Phase 5**: Mostly sequential inside the form wiring.
- **Phase 7**: All improvement passes [P].

### Parallel Execution Examples

- **Once Phase 2 is green**, two engineers can split:
  - Engineer A: T020–T024 (backend search/titles/hashtags APIs)
  - Engineer B: T025–T040 (frontend atoms → form shell)
- **Phase 4** parallelization:
  - Front-end: T048 + T050 + T054 + T055
  - Back-end: T052 + T053
- **Phase 7** polish can be split across the whole team.

---

## Implementation Strategy

### MVP First (Recommended)

1. **Phase 1 + Phase 2** (Setup + Foundation) — ~1.5 days
2. **Phase 3 (US1)** — ~2 days → 🎯 **MVP. Test. Deploy to staging.**
3. Validate with product: does US1 alone deliver business value? If yes, ship and iterate.

### Incremental Delivery

After MVP:

1. **Phase 4 (US2)** — rich text + mentions + images (~2 days) → test → deploy.
2. **Phase 5 (US3)** — anonymous (~½ day) → test → deploy.
3. **Phase 6 (US4)** — discard UX polish (~½ day) → deploy.
4. **Phase 7 (Polish)** — across 1 day after all stories land.

**Total**: ~6.5 engineer-days for one engineer. Compresses to ~4 days with a 2-engineer FE/BE split after Phase 2.

---

## Blocking Open Questions

These must be answered before the relevant phases start:

| Question | Blocks | Default if no answer |
|---|---|---|
| **Q1** Danh hiệu source | Phase 3 (T021, T023, T032) | Combobox with suggestions + free text |
| **Q7** Community Standards destination | Phase 4 (T051) | Disabled link with "sắp ra mắt" toast |
| **Q8** Image constraints | Phase 4 (T052, T053) | 5 MB / jpeg+png+webp / max 5 |

---

## Notes

- Commit after each task or logical group. Commit messages should reference `spec:ihQ26W78P2` plus the task IDs.
- Run `yarn test` before moving to the next phase. Broken tests block merge per constitution V.
- Update [spec.md](./spec.md) if requirements shift during implementation; re-run `/momorph.reviewspecify` and `/momorph.reviewplan`.
- Mark tasks complete as you go: `[x]`.
- The existing `createKudosSchema` tightens from `hashtags.default([])` → `.min(1)`. Before T010 merges, `grep -R "createKudosSchema" src/` to confirm no surprise caller breaks.
- Phase 7 manual testing is real work — budget time for it in the sprint.
