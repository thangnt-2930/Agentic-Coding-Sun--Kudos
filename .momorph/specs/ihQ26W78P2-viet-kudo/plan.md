# Implementation Plan: Viết Kudo (Send Kudos Dialog)

**Frame**: `ihQ26W78P2-viet-kudo`
**Date**: 2026-04-21
**Spec**: [spec.md](./spec.md)
**Design**: [design-style.md](./design-style.md)

---

## Summary

Build the **Viết Kudo** modal — a Live Board overlay that lets authenticated Sun\* employees compose and send a kudo to a colleague. Composition captures: recipient (autocomplete), **danh hiệu** (combobox, rendered as kudo headline), rich-text message with `@mentions`, 1–5 hashtags, up to 5 images, and an optional anonymous flag. Submission calls `POST /api/kudos` and refreshes the Live Board list.

**Approach**: Reuse the existing [kudos infrastructure](../../../src/services/kudos/kudos-service.ts) (schemas, Supabase service, API route). Extend DB + schema with `title`, `anonymous`, and mentions. Build the modal as a client component tree in [src/components/send-kudos/](../../../src/components/send-kudos/) (folder already scaffolded). Wire open/close via a Zustand store so the Live Board's `KudosInputBar` can trigger it. Pick **TipTap** as the rich-text editor (React-friendly, well-maintained, proven sanitization story via `@tiptap/html` + DOMPurify).

---

## Technical Context

| Layer | Choice |
|---|---|
| **Framework** | Next.js 15 (App Router), React 19, TypeScript strict |
| **Styling** | Tailwind CSS v4, CSS variables in [globals.css](../../../src/app/globals.css) |
| **State (client)** | React `useState` + `useReducer` for form; Zustand for cross-component modal-open flag |
| **Data fetching (client)** | Native `fetch` → JSON; debounce via small inline `useDebouncedValue` helper (no new dep) |
| **Validation** | Zod (already in project) — shared schema client + server |
| **Rich-text editor** | TipTap (`@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-mention`, `@tiptap/extension-link`) |
| **HTML sanitization** | `isomorphic-dompurify` (server + client) |
| **Auth** | Supabase (`@supabase/ssr`) — already configured |
| **DB** | Supabase PostgreSQL — schema in [supabase/migrations/](../../../supabase/migrations/) |
| **File storage** | Supabase Storage bucket `kudo-images` (public read, authenticated write) |
| **Testing** | Vitest + React Testing Library (unit), Vitest + mocked Supabase (integration). No E2E in v1. |
| **Runtime** | Cloudflare Workers via OpenNext — avoid Node-only APIs in route handlers |

---

## Constitution Compliance Check

*GATE: Must pass before implementation can begin*

| Constitution Rule | How this plan complies |
|---|---|
| I. Single responsibility, ≤ 200 lines/file | Modal decomposed into 10+ components, each focused (see Project Structure) |
| I. `src/app/` for routes, `src/components/` for UI, `src/services/` for business logic | Followed. Business logic stays in [src/services/kudos/](../../../src/services/kudos/); UI in [src/components/send-kudos/](../../../src/components/send-kudos/); API route in [src/app/api/kudos/route.ts](../../../src/app/api/kudos/route.ts) |
| I. `@/*` imports, no circular deps | Followed |
| I. kebab-case modules, PascalCase components | Followed |
| II. RSC by default, `'use client'` only when needed | Modal + editor are client-only; page shell (`/kudos/page.tsx`) stays RSC |
| II. Supabase via `src/libs/supabase/server.ts` in handlers | Followed (already the pattern) |
| II. No Supabase from client | Client calls the REST endpoints (`/api/kudos`, `/api/users`, `/api/hashtags`, `/api/titles`, `/api/upload`) |
| III. Responsive mobile/tablet/desktop | Modal breakpoints per [design-style.md](./design-style.md#responsive-specifications) |
| III. Tailwind utilities + CSS vars, no hard-coded tokens | New tokens added to `globals.css` under a `--color-kudo-*` / `--spacing-kudo-*` namespace |
| III. `next/image` for images | Uploaded thumbnails use `<Image>` with explicit width/height |
| IV. All user input validated server-side with Zod | Schema shared; server re-validates regardless of client |
| IV. No secrets on client | `NEXT_PUBLIC_*` only for the Supabase public URL and anon key |
| IV. Parameterized queries | Supabase client only; no raw SQL |
| IV. DTO / explicit field selection | `KudosPost` mapper already in place; extend for `title`, `anonymous` |
| V. TDD (Red-Green-Refactor) | Each phase writes Vitest test(s) first; service tests land before component tests |
| VI. Core Web Vitals | TipTap + editor extensions are lazy-loaded via `next/dynamic` (client-only, no SSR) |
| VI. Code splitting | `SendKudosModal` imported via `dynamic(() => import('@/components/send-kudos/SendKudosModal'))` at the Live Board level |
| VII. Structured error types | Service returns `{ data, error }`; route maps to 400/401/413/500 |
| VII. Graceful degradation | Upload or title-suggest failures do not block the core submit path |
| VIII. PR review, spec-linked | PR template references `specs/ihQ26W78P2-viet-kudo/spec.md` |
| Technology: Cloudflare Workers compat | No `fs`, no `Buffer`-only APIs; uploads go directly to Supabase Storage from browser |
| Technology: Yarn 1.22.22 only | `yarn add` the new deps |
| Technology: TS strict, no `any` | `unknown` + type guards where needed |
| Technology: ESLint zero warnings | `yarn lint` green before merge |
| Dependencies justified | TipTap + extensions + DOMPurify + zustand (see Dependencies section) |

### Violations / Exceptions

| Violation | Justification | Alternative Rejected |
|-----------|---------------|---------------------|
| Adding 7 npm packages (5 TipTap sub-packages as one family + DOMPurify + Zustand = 3 logical deps) | A custom rich-text editor from scratch would be weeks of work and risk XSS holes. TipTap is the category-standard, tree-shakeable, and proven in production. Zustand is 1 KB gzipped and already a low-risk choice over hand-rolled React Context for a single global flag. | (a) `contenteditable` + manual sanitization — rejected (too risky); (b) Lexical — rejected (newer, smaller community); (c) Slate — rejected (heavier API surface); (d) pure React Context — rejected for Zustand only because multiple Live Board components need the open flag and Context re-renders all children. |

---

## Architecture Decisions

### Frontend

- **Component pattern**: **Feature-based folder** ([src/components/send-kudos/](../../../src/components/send-kudos/)) with one component per file. Shared atoms (`<FieldLabel>`, `<FieldHelper>`, `<MaxCount>`) colocated in a `shared/` subfolder.
- **Styling**: Tailwind v4 utilities mapped to new CSS variables in `globals.css` (`--color-kudo-*`, `--spacing-kudo-*`). Existing Live Board tokens (`--color-card-bg-cream`, `--color-accent-gold`, `--color-border-gold`) are reused where they match the spec.
- **Client state**:
  - Form state: single `useReducer` with discriminated-union actions. Avoids prop-drilling and keeps the reducer unit-testable without rendering.
  - Modal open/close: **Zustand store** (`src/libs/stores/kudo-modal-store.ts`) with `{ isOpen, open(), close() }`. Subscribed by `KudosInputBar` (to trigger) and by the root `<SendKudosModal />` mounted once on the Live Board page.
  - Mutations: plain `fetch` + `try/catch`. The existing [use-kudos-feed.ts](../../../src/hooks/use-kudos-feed.ts) owns the feed state via local `useState` (not a store). Extend it with a new `prependKudo(kudo: KudosPost)` action; on submit success, the modal calls that method so the freshly created kudo renders at the top of the list without a round-trip. (React Query / SWR are **not** adopted in v1 — project currently has none and we keep the dep surface lean.)
  - Success feedback: reuse the existing [Toast.tsx](../../../src/components/live-board/Toast.tsx) component — do not introduce a second toast system. Extract it to `src/components/shared/Toast.tsx` if the Send Kudos flow needs it outside the Live Board surface (move, don't duplicate).
- **Rich-text editor**: TipTap with `StarterKit` (paragraph, bold, italic, strike, bulletList, orderedList, blockquote, code, history), `Link`, and `Mention`. Mention suggestion list is backed by `/api/users?search=`.
- **Image upload**: Signed URL pattern. Client calls `POST /api/upload` with `{ filename, contentType, size }` → server returns `{ uploadUrl, publicUrl, fileId }` (Supabase Storage signed upload URL). Client `PUT`s the file directly to the bucket. Failure modes (413, wrong MIME) surface as per-thumbnail inline errors.
- **Focus management**: Use a small `useFocusTrap(ref)` hook in `src/hooks/` (no new dep — 25 LoC). Store the triggering element on open, restore on close.
- **Lazy loading**: The entire `<SendKudosModal />` subtree is loaded via `next/dynamic` with `{ ssr: false }` so TipTap's 80 KB footprint doesn't ship with the initial Live Board bundle.

### Backend

- **API surface**: Extend what already exists; add the missing ones.

  | Route | Method | Status | Handler location |
  |---|---|---|---|
  | `/api/kudos` | POST | **Modify** (accept new fields) | [src/app/api/kudos/route.ts](../../../src/app/api/kudos/route.ts) |
  | `/api/hashtags` | GET | **Modify** (accept `?search=`) | [src/app/api/hashtags/route.ts](../../../src/app/api/hashtags/route.ts) |
  | `/api/hashtags` | POST | **New** (create user-submitted hashtag) | same |
  | `/api/users/search?q=:text` | GET | **New** (query by name/email, min 1 char, debounced client-side) | `src/app/api/users/search/route.ts` |
  | `/api/titles?search=:text` | GET | **New** (distinct recent titles, case-insensitive prefix) | `src/app/api/titles/route.ts` |
  | `/api/upload` | POST | **New** (returns signed Supabase Storage upload URL) | `src/app/api/upload/route.ts` |

  **Note on route naming**: spec.md predicts `/api/users?search=:q` and `/api/uploads`; this plan uses `/api/users/search` (nested route matching existing sibling routes `/api/users/me`, `/api/users/[id]`, `/api/users/gift-recipients`, `/api/users/rank-upgrades`) and `/api/upload` (singular — matching the existing empty folder `src/app/api/upload/`). The spec's predicted names are indicative only; the codebase's own conventions win.

- **Service layer**:
  - Extend `createKudos` in [kudos-service.ts](../../../src/services/kudos/kudos-service.ts) to accept `title`, `anonymous`, `mentions[]` and insert into `kudo_mentions`.
  - New `search-users.ts`, `list-title-suggestions.ts`, `get-upload-url.ts` service files — each ≤ 80 LoC.
- **Schema (`schemas.ts`)**:
  ```ts
  export const createKudosSchema = z.object({
    receiverId: z.string().uuid(),
    title: z.string().trim().min(1).max(100),
    message: z.string().trim().min(1).max(2000),   // sanitized HTML
    hashtags: z.array(z.string().uuid()).min(1).max(5),
    images: z.array(z.string().url()).max(5).default([]),
    mentions: z.array(z.string().uuid()).max(20).default([]),
    anonymous: z.boolean().default(false),
  });
  ```
  Note: `hashtags` min is now **1** (was `.default([])`). This is a breaking behavior change and needs the Live Board's read path verified — it doesn't send hashtags on read, so safe.
- **Sanitization**: Server-side `isomorphic-dompurify` on the `message` field before insert. Strip every tag except `p b i s em strong a blockquote ol ul li br span[data-mention-user-id]`.
- **Authorization**: RLS already enforces `sender_id = auth.uid()`. Add a new RLS check: `anonymous` column is writable by the sender only; `mentions` junction rows require matching sender.
- **Rate limiting**: Out of scope for v1 (call out in risks).

### Database Changes

New migration: `supabase/migrations/20260421120000_kudos_title_anonymous_mentions.sql`

```sql
-- Add title and anonymous columns to kudos
ALTER TABLE kudos
  ADD COLUMN IF NOT EXISTS title TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS anonymous BOOLEAN NOT NULL DEFAULT false;

-- Remove the DEFAULT after backfill (migration is split into two files if there is existing data;
-- project is pre-launch so single migration is safe)
ALTER TABLE kudos ALTER COLUMN title DROP DEFAULT;

-- Mentions junction table
CREATE TABLE IF NOT EXISTS kudo_mentions (
  kudos_id UUID NOT NULL REFERENCES kudos(id) ON DELETE CASCADE,
  mentioned_user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  PRIMARY KEY (kudos_id, mentioned_user_id)
);
CREATE INDEX IF NOT EXISTS idx_kudo_mentions_user ON kudo_mentions(mentioned_user_id);

-- RLS for mentions
ALTER TABLE kudo_mentions ENABLE ROW LEVEL SECURITY;
CREATE POLICY kudo_mentions_select ON kudo_mentions FOR SELECT TO authenticated USING (true);
CREATE POLICY kudo_mentions_insert ON kudo_mentions FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM kudos WHERE kudos.id = kudos_id AND kudos.sender_id = auth.uid()));

-- Index for title-suggest (case-insensitive prefix search)
CREATE INDEX IF NOT EXISTS idx_kudos_title_lower ON kudos (lower(title));

-- Storage bucket (run via Supabase dashboard or `supabase db` CLI — not SQL)
-- bucket: kudo-images, public: true (read), size limit: 5 MB, allowed MIME: image/jpeg, image/png, image/webp
```

Note: the existing `kudos_no_self_send` CHECK constraint already covers FR-012 on the server side.

### Integration Points

- **[KudosInputBar.tsx](../../../src/components/live-board/KudosInputBar.tsx)** — wire its `onClick` to `kudoModalStore.open()`.
- **[LiveBoardPage.tsx](../../../src/components/live-board/LiveBoardPage.tsx)** — mount `<SendKudosModal />` once; pass its `onSuccess(newKudo)` down so the modal can prepend via `useKudosFeed`.
- **[use-kudos-feed.ts](../../../src/hooks/use-kudos-feed.ts)** — add a `prependKudo(kudo: KudosPost)` method (currently the hook exposes `loadMore`, `filterByHashtag`, etc. but no insert path). The Send Kudos success handler will call this to insert the new row at index 0 of the local `kudos` state. Also bump `nextCursor` logic so pagination still works after prepend.
- **[Toast.tsx](../../../src/components/live-board/Toast.tsx)** — reuse (do not duplicate). Move to `src/components/shared/Toast.tsx` only if another surface needs it; otherwise keep where it is and import from there.
- **[AppHeader.tsx](../../../src/components/shared/AppHeader.tsx)** — no changes; modal overlays header at `z-index: 50`, header sits at `z-index: 40`.

---

## Project Structure

### Documentation (this feature)

```text
.momorph/specs/ihQ26W78P2-viet-kudo/
├── spec.md              ✅ exists
├── design-style.md      ✅ exists
├── plan.md              ← this file
├── tasks.md             ← next (via /momorph.tasks)
├── research.md          (not needed — codebase is small and mapped in this plan)
└── assets/frame.png     ✅ exists
```

### Source Code

```text
src/
├── app/
│   └── api/
│       ├── kudos/route.ts              MODIFY — add new POST fields via extended schema
│       ├── hashtags/route.ts           MODIFY — accept ?search=, add POST for create
│       ├── users/search/route.ts       NEW — GET ?q=
│       ├── titles/route.ts             NEW — GET ?search=
│       └── upload/route.ts             NEW — POST to return signed upload URL
├── components/
│   └── send-kudos/
│       ├── SendKudosModal.tsx          NEW — dialog container, focus trap, escape/backdrop handlers
│       ├── SendKudosForm.tsx           NEW — form element wrapping all fields, owns reducer
│       ├── RecipientField.tsx          NEW — Người nhận combobox
│       ├── TitleField.tsx              NEW — Danh hiệu combobox + helper text
│       ├── MessageEditor.tsx           NEW — TipTap wrapper
│       ├── FormatToolbar.tsx           NEW — B I S list link quote + CommunityStandardsLink
│       ├── CommunityStandardsLink.tsx  NEW — link to be wired when Q7 is answered
│       ├── MentionList.tsx             NEW — popover for @mention suggestions
│       ├── HashtagField.tsx            NEW — label + TagGroup
│       ├── HashtagChip.tsx             NEW — selected chip with remove x
│       ├── AddHashtagButton.tsx        NEW — "+ Hashtag" opener
│       ├── HashtagPickerPopover.tsx    NEW — dropdown list + free-create
│       ├── ImageUploader.tsx           NEW — label + thumbnail list + "+ Image"
│       ├── ImageThumbnail.tsx          NEW — 80×80 tile + red remove button
│       ├── AnonymousToggle.tsx         NEW — checkbox row
│       ├── ModalFooter.tsx             NEW — cancel/submit row
│       └── shared/
│           ├── FieldLabel.tsx          NEW — <label> with required * logic
│           ├── FieldHelper.tsx         NEW — under-field helper/error text
│           ├── ComboboxBase.tsx        NEW — reusable input+listbox (Recipient + Title)
│           └── MaxCount.tsx            NEW — "Tối đa N" counter
├── hooks/
│   ├── use-send-kudos.ts               NEW — submit orchestration (validate → upload-then-POST → onSuccess prepend). ≤ 120 LoC.
│   ├── use-debounced-value.ts          NEW — 25 LoC helper
│   └── use-focus-trap.ts               NEW — WAI-ARIA dialog focus trap (≤ 40 LoC)
├── libs/
│   ├── sanitize-html.ts                NEW — DOMPurify wrapper with project-wide allowlist
│   └── stores/
│       └── kudo-modal-store.ts         NEW — Zustand { isOpen, open, close }
├── services/
│   └── kudos/
│       ├── kudos-service.ts            MODIFY — extend createKudos (title, anonymous, mentions)
│       ├── schemas.ts                  MODIFY — extend createKudosSchema + new schemas
│       ├── search-users.ts             NEW — full-text-ish name/email search
│       ├── list-title-suggestions.ts   NEW — distinct recent titles
│       ├── create-hashtag.ts           NEW — upsert by lower(name)
│       └── get-upload-url.ts           NEW — generates Supabase signed URL
├── types/
│   ├── live-board.ts                   MODIFY — add `title: string`, `anonymous: boolean` to KudosPost; add `MentionUser`
│   └── send-kudos.ts                   NEW — SendKudosFormState, SendKudosAction, UploadedImage
└── app/globals.css                     MODIFY — add --color-kudo-* and related tokens

supabase/migrations/
└── 20260421120000_kudos_title_anonymous_mentions.sql   NEW

tests (vitest; colocated __tests__ folders):
├── src/components/send-kudos/__tests__/                one per component (folder already exists, empty)
├── src/services/kudos/__tests__/                       extends existing folder
├── src/hooks/__tests__/                                add use-send-kudos.test.ts, use-focus-trap.test.ts
├── src/libs/__tests__/sanitize-html.test.ts            NEW
├── src/libs/stores/__tests__/kudo-modal-store.test.ts  NEW
└── src/tests/
    ├── setup.ts                                        EXISTS — do not duplicate
    └── factories/                                      NEW — kudosFactory, userFactory, hashtagFactory
```

### Modified Files

| File | Changes |
|------|---------|
| [src/services/kudos/kudos-service.ts](../../../src/services/kudos/kudos-service.ts) | Extend `createKudos` to accept `title`, `anonymous`, `mentions[]`; insert into `kudo_mentions`; update `mapKudosRow` to include new fields |
| [src/services/kudos/schemas.ts](../../../src/services/kudos/schemas.ts) | Extend `createKudosSchema`; add `searchUsersSchema`, `listTitlesSchema`, `uploadRequestSchema`, `createHashtagSchema` |
| [src/app/api/kudos/route.ts](../../../src/app/api/kudos/route.ts) | No structural change — schema change flows through |
| [src/app/api/hashtags/route.ts](../../../src/app/api/hashtags/route.ts) | Accept `?search=` filter; add `POST` handler |
| [src/types/live-board.ts](../../../src/types/live-board.ts) | Extend `KudosPost` with `title: string`, `anonymous: boolean`; add `MentionUser` type |
| [src/components/live-board/KudosInputBar.tsx](../../../src/components/live-board/KudosInputBar.tsx) | Wire `onClick` to Zustand `kudoModalStore.open()`; remove the now-unused `onClick` prop default (keep the prop but default internally) |
| [src/components/live-board/LiveBoardPage.tsx](../../../src/components/live-board/LiveBoardPage.tsx) | Mount `<SendKudosModal />` once; pass `onSuccess={(kudo) => feed.prependKudo(kudo)}` to prepend the new row to `useKudosFeed`'s local state |
| [src/components/live-board/KudoCard.tsx](../../../src/components/live-board/KudoCard.tsx) | Display the `title` as the kudo headline; render "Người ẩn danh" when `anonymous` is true |
| [src/app/globals.css](../../../src/app/globals.css) | Add `--color-kudo-modal-bg` (#FFF8E1 — already exists as `--color-card-bg-cream`, map via alias), `--color-link-accent` (≈ #DFA72D — see Q5), alias for existing `--color-border-gold` (#998C5F). Also add a commented **z-index map** at the top of the file: `--z-header: 40, --z-modal-backdrop: 45, --z-modal: 50, --z-dropdown-above-modal: 60` to prevent future layering drift. |

### Dependencies to Add

```bash
yarn add @tiptap/react @tiptap/starter-kit @tiptap/extension-link @tiptap/extension-mention @tiptap/suggestion
yarn add isomorphic-dompurify
yarn add zustand
```

Approximate bundle cost (gzipped): TipTap ≈ 80 KB, DOMPurify ≈ 22 KB, Zustand ≈ 1 KB. All client-only; lazy-loaded behind `next/dynamic` so cold Live Board load is unchanged.

---

## Implementation Strategy

### Phase 0: Asset Preparation (½ day)

- Download any missing icons from Figma. The project already has an icons barrel at [src/components/icons/](../../../src/components/icons/) — verify that `PenIcon`, `SearchIcon`, `ChevronDownIcon`, `BoldIcon`, `ItalicIcon`, `StrikeIcon`, `ListIcon`, `LinkIcon`, `QuoteIcon`, `SendIcon`, `CloseIcon`, `PlusIcon`, `CloseTinyIcon` are present. Add the missing ones as stateless React components (SVG).
- Add the `kudo-images` bucket to Supabase locally (via `supabase/config.toml`) and seed it.

### Phase 1: Foundation (1 day) — TDD, vertical slice

1. Write the migration (`20260421120000_*.sql`) and run `make db-reset`.
2. Write failing test for `createKudos` with new fields → implement → green. (Service layer first.)
3. Write failing test for extended `createKudosSchema` → update schema → green.
4. Update `KudosPost` type + `mapKudosRow` to expose `title` and `anonymous`; run existing Live Board tests — fix fallout.
5. Add `globals.css` tokens (`--color-link-accent`, `--color-kudo-modal-bg` alias).

### Phase 2: Core Feature (US1, P1) — vertical slice (2 days)

**Goal**: a user can open the modal, pick recipient + danh hiệu + message + 1 hashtag, and submit. No rich-text, no images, no mentions, no anonymous — those come in US2/US3.

1. TDD — `kudo-modal-store.test.ts` → implement Zustand store.
2. TDD — `SendKudosForm` reducer test (state transitions only) → implement reducer.
3. Build `ComboboxBase` (reused by Recipient and Title) with test.
4. Build `RecipientField` + `TitleField` wired to `/api/users/search` and `/api/titles`.
5. Build plain-text `MessageEditor` (no TipTap yet — a `<textarea>` placeholder).
6. Build `HashtagField` + `HashtagPickerPopover` — autocomplete from `/api/hashtags?search=`.
7. Build `ModalFooter` (Hủy / Gửi).
8. Assemble `SendKudosModal` + `SendKudosForm`; wire `use-send-kudos` submit to `POST /api/kudos`.
9. Mount in `LiveBoardPage`; wire `KudosInputBar` click.
10. Integration test: submit → expect new kudo row via mocked Supabase.

**Exit criterion**: cypress-style happy path works end-to-end on `yarn dev` with a local Supabase.

### Phase 3: Extended Features (US2, P2) — (2 days)

1. Swap plain `<textarea>` for **TipTap** `MessageEditor` with `StarterKit` + `Link` + `Mention` extensions.
2. Implement `MentionList` popover; wire to `/api/users/search` via TipTap's `suggestion` render.
3. Build `FormatToolbar` (6 buttons + `CommunityStandardsLink` placeholder — link target left as `#` plus a `console.warn` pending Q7).
4. Build `ImageUploader` + `ImageThumbnail` — implement signed-URL upload flow.
5. Add server-side sanitization via `sanitize-html.ts`; wire in `createKudos` service.
6. Test: upload → POST → submit with rich HTML + mentions.

### Phase 4: Remaining Features (US3, P2 + US4, P3) — (1 day)

1. `AnonymousToggle` — wire `anonymous` into the form reducer; update `KudoCard` to render "Người ẩn danh" when true.
2. Unsaved-changes discard confirmation (US4). Use `window.confirm` for v1 to avoid building a full confirm dialog.
3. Backdrop click + Escape key close with confirm.

### Phase 5: Polish — (1 day)

1. `useFocusTrap` + ARIA dialog semantics (`role="dialog"`, `aria-modal="true"`, `aria-labelledby={titleId}`, `aria-describedby` for helper text).
2. Loading / error states across all fields (red borders, helper text with `aria-invalid` + `aria-describedby`).
3. Responsive overrides for mobile (< 640px) and tablet (640–1023px) per [design-style.md](./design-style.md#responsive-specifications).
4. Submit button loading state: swap `MM_MEDIA_Send` icon for a spinner (inline SVG or reuse an existing Spinner icon component), keep the "Gửi" text, disable both footer buttons.
5. Image thumbnail uploading state: overlay spinner, greyscale filter, disable remove "x" until complete.
6. Hashtag/title autocomplete empty states: "Không tìm thấy" row inside the popover.
7. Accessibility pass: keyboard-only walkthrough (Tab/Shift+Tab cycles within modal, Escape closes, Enter submits), screen reader labels (VoiceOver + NVDA dry-run), `aria-pressed` on toolbar format toggles, `aria-expanded` on comboboxes, `aria-live="polite"` region for submit feedback.
8. Manual browser test (Chrome + Firefox + Safari mobile emulation); Lighthouse accessibility ≥ 95.

**Total estimate**: ~6.5 engineer-days for one engineer. Parallelizable: Phase 1 + 2 on backend/frontend pair; Phase 3+ has some parallelism (upload & editor) once Phase 2 lands.

### Estimated Complexity

| Area | Level | Why |
|---|---|---|
| Frontend | **High** | Modal, rich-text editor, mentions, uploads, accessibility |
| Backend | **Medium** | Schema extension + two new endpoints; most plumbing already exists |
| Testing | **Medium** | TDD for service and reducer; component tests for field behaviors; no E2E |

---

## Integration Testing Strategy

### Test Scope

- **Component interactions**: Form reducer + each field's onChange → reducer action.
- **External dependencies**: Mocked Supabase (via `@supabase/ssr` test harness); mocked `fetch` for `/api/*` calls.
- **Data layer**: Test `createKudos` with a real (local) Supabase to verify inserts into `kudos` + `kudos_hashtags` + `kudo_mentions` in one call.
- **User workflows**: Open → fill → submit → observe new kudo. Covered by a single integration test + manual QA.

### Test Categories

| Category | Applicable? | Key Scenarios |
|---|---|---|
| UI ↔ Logic | Yes | Form reducer actions produce expected state; Submit enabled/disabled logic |
| Service ↔ Service | Yes | `createKudos` + mentions insert in one DB transaction |
| App ↔ External API | Yes | `/api/upload` returns signed URL format; client sends file to bucket |
| App ↔ Data Layer | Yes | RLS prevents spoofed `sender_id`; self-send rejected by CHECK constraint |
| Cross-platform | No | Web only; responsive verified in browser dev tools |

### Test Environment

- **Local**: `make up` (local Supabase) + `yarn dev`.
- **CI**: Vitest with mocked Supabase; a lightweight integration job with `supabase start` for service tests.
- **Test data**: Factory helpers in `src/tests/factories/` (create `user`, `kudo`, `hashtag` rows).

### Mocking Strategy

| Dependency | Strategy | Rationale |
|---|---|---|
| Supabase (unit) | Mock | Test service contract in isolation |
| Supabase (integration) | Real (local) | Verify migrations, RLS, CHECK constraints |
| `/api/*` in component tests | `vi.spyOn(global, 'fetch')` mock | Component behavior only |
| Image storage | Mock for unit; real for integration | Keeps uploads deterministic |
| TipTap | Real | Too much behavior to mock meaningfully; render in JSDOM |

### Key Test Scenarios

1. **Happy Path**
   - Open → fill all required → submit → assert `POST /api/kudos` called with correct payload → assert modal closes.
   - Anonymous kudo → assert `anonymous: true` in payload.
2. **Error Handling**
   - 400 (server validation) → assert inline errors visible, modal stays open.
   - 401 during submit → assert redirect to `/login`.
   - Upload 413 → assert inline error on the failing thumbnail; other fields unaffected.
3. **Edge Cases**
   - Self-recipient → Submit stays disabled and the inline error appears client-side (before server round-trip).
   - 5 images attached → `+ Image` hidden; remove one → button reappears.
   - Rich-text with XSS payload → server strips it, DB stores sanitized version.
   - Recipient search returns no matches → popover shows "Không tìm thấy người dùng" row; the field stays invalid and Submit stays disabled.
   - Title field `> 100` chars → border turns red, Submit disabled, inline helper explains limit.
   - Network dropped mid-submit → error toast, form retains values, user can retry.
   - Hashtag count hits 5 → `+ Hashtag` button hidden; picker rejects further adds.
   - Image still uploading when user clicks Gửi → Submit stays disabled, "Đang tải ảnh…" indicator visible.

### Coverage Goals

| Area | Target | Priority |
|---|---|---|
| Reducer + hooks | 95% | High |
| Service layer (kudos-service, search-users, sanitize) | 90% | High |
| Components | 70% | Medium |
| Error branches in route handlers | 80% | High |

---

## Dependencies & Prerequisites

### Required Before Start

- [x] `constitution.md` reviewed
- [x] `spec.md` finalized (modulo 3 blocking questions — see Open Questions)
- [x] `design-style.md` finalized
- [ ] **Q1** (Danh hiệu source) answered — plan assumes combobox with suggestions + free text; if strictly curated, drop `/api/titles` search and load a static list
- [ ] **Q7** (Community Standards destination) answered — can ship with a disabled link or a `TODO` toast until confirmed
- [ ] **Q8** (Image constraints) answered — plan assumes 5 MB / jpeg/png/webp / 5 max
- [ ] Supabase Storage bucket `kudo-images` created (local + production)

### External Dependencies

- Supabase Storage bucket with public-read, authenticated-write policy.
- Environment variables (already configured): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
- No new third-party services.

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| TipTap bundle blows past 100 KB gzipped budget | Medium | Medium | Lazy-load via `dynamic(..., { ssr: false })`; trim StarterKit extensions to only what is used |
| TipTap v2 + React 19 compatibility issues | Medium | Medium | Use `@tiptap/react ≥ 2.10` (first version with explicit React 19 support). Verify in Phase 3 by mounting a minimal editor in Storybook-free local test. If blocking, pin to React 18 is NOT an option (project ships React 19.1.4); fall back to Lexical as secondary choice. |
| XSS via rich-text message | Low (with sanitizer) | High | DOMPurify on server; allowlist tags/attrs; unit tests for known payloads (`<script>`, `<img onerror>`, `javascript:` URLs) |
| Uploaded images leak outside the bucket policy | Low | Medium | Signed-URL flow with short TTL (5 min); bucket policy restricts by MIME and size |
| `kudo_mentions` insert partial-fails after kudo insert | Low | Medium | Wrap both in a Supabase RPC (Postgres function) or rely on Supabase client's "insert then rollback on error" — document current behavior |
| TipTap's `Mention` extension SSR incompatibility | Medium | Low | Already handled by `dynamic({ ssr: false })` |
| Cloudflare Workers runtime restriction on DOMPurify | Medium | Medium | Use `isomorphic-dompurify` specifically (works in Node + Workers); verify in preview build |
| `title` column default empty string migrates existing rows to empty | Low | Low | Project is pre-launch; no production data to migrate |
| Live Board list stale after submit | Medium | Low | `useKudosFeed.prependKudo(kudo)` inserts the server response at index 0 of local state. Fall back: `router.refresh()` if the feed hook's state gets out of sync. |
| No rate limiting on `POST /api/kudos` | Medium | Low | Out of scope for v1 but noted. Worst case: a malicious authenticated user spams kudos. Mitigate post-launch via Supabase `pg_net` throttle or a Cloudflare rule. Track as a follow-up ticket. |
| Accessibility regressions in rich-text editor | Medium | Medium | Cover the keyboard flow in an explicit test; reference WCAG 2.1 AA |
| Conflicting modal + language dropdown z-index | Low | Low | Explicit z-index map documented in globals.css comment |

---

## Open Questions

Carried forward from spec. Blocking ones must be answered before Phase 2 begins:

### Blocking (must answer before implementation)

- [ ] **Q1**: Danh hiệu source — (a) free text only, (b) combobox with suggestions + free text, (c) curated dropdown? *Plan assumes (b).*
- [ ] **Q7**: Community Standards link destination — modal / in-app route / external URL? *Plan ships a disabled link with TODO toast until answered.*
- [ ] **Q8**: Image constraints — file size, MIME types, total count. *Plan assumes 5 MB / jpeg+png+webp / 5 max.*

### Non-blocking (safe defaults documented)

- [ ] Q2 Self-recipient rule — assumed blocked (DB CHECK constraint + client validation).
- [ ] Q3 Hashtag creation policy — assumed user-creatable (adds `POST /api/hashtags`).
- [ ] Q4 Anonymous scope — assumed public masking only; true `sender_id` retained.
- [ ] Q5 Exact `--color-link-accent` hex — assumed `#DFA72D`.
- [ ] Q6 Dropdown item style — reuse Recipient listbox.
- [ ] Q9 Draft persistence — in-memory only for v1.

---

## Next Steps

After plan approval:

1. Resolve **Q1**, **Q7**, **Q8** with product.
2. Run `/momorph.tasks` to generate the ordered task breakdown.
3. Create the Supabase Storage bucket (`kudo-images`) in local + production.
4. Begin Phase 0 (assets) while tasks are sliced.

---

## Notes

- The existing `createKudosSchema` has `hashtags.default([])` — this plan tightens it to `.min(1)`, which is a **server-side breaking behavior change**. There is no existing caller other than the modal this feature builds, so this is safe. Verify by grep before shipping.
- The `kudos_no_self_send` CHECK constraint already enforces FR-012 at the DB level. Client-side guard is still added to prevent a wasted round-trip.
- Several CSS tokens in the design-style already exist under different names in `globals.css` (`--color-card-bg-cream` = `#FFF8E1`, `--color-border-gold` = `#998C5F`). Prefer **aliasing** the existing token rather than introducing duplicates.
- Implementation should start from the **service layer** (schema + service + migration) and work outward to the UI, following TDD. This keeps the feedback loop tight and avoids rework when the DB shape settles.
- Revalidate this plan if Q1 answer shifts to "curated only" — that drops `/api/titles` and `list-title-suggestions.ts` and simplifies `TitleField` to a plain select.

---

## Spec / Design Coverage Matrix

Cross-check — every spec requirement and design component mapped to a plan location:

| Spec item | Plan location |
|---|---|
| US1 (P1) Basic kudo | Phase 2, all steps |
| US2 (P2) Rich text + mentions + images | Phase 3, steps 1–5 |
| US3 (P2) Anonymous | Phase 4, step 1 |
| US4 (P3) Discard & close | Phase 4, steps 2–3 |
| FR-001 Open from Live Board | Phase 2, step 9 (KudosInputBar wiring) |
| FR-002 Recipient autocomplete | Phase 2, step 4 (`RecipientField`) |
| FR-003 Danh hiệu combobox | Phase 2, step 4 (`TitleField`) |
| FR-003a Community Standards link | Phase 3, step 3 (`CommunityStandardsLink`, Q7 pending) |
| FR-004 Rich-text toolbar | Phase 3, steps 1, 3 |
| FR-005 @mention | Phase 3, step 2 (`MentionList`) |
| FR-006 Hashtags 1–5 | Phase 2, step 6 + Phase 3 create-hashtag |
| FR-007 Images 0–5 | Phase 3, step 4 (`ImageUploader`) |
| FR-008 Anonymous | Phase 4, step 1 |
| FR-009 Submit disable logic | `use-send-kudos.ts` + reducer (Phase 2 step 2) |
| FR-010 POST + refresh | `use-send-kudos` + `useKudosFeed.prependKudo` (Phase 2) |
| FR-011 Field errors | Phase 5, step 2 |
| FR-012 No self-send | DB CHECK + client guard (covered in Notes) |
| FR-013 Cancel/Escape/backdrop | Phase 4, step 2 |
| FR-014 Focus restoration | Phase 5, step 1 (`useFocusTrap`) |
| TR-001 Zod shared schema | `schemas.ts` (Phase 1) |
| TR-002 Thin route handler | Existing `/api/kudos/route.ts` pattern retained |
| TR-003 Supabase server lib | Existing pattern |
| TR-004 Signed-URL uploads | Phase 3, step 4 + `/api/upload` |
| TR-005 Sanitization | `sanitize-html.ts` (Phase 3, step 5) |
| TR-006 No URL state | Zustand store |
| TR-007 Cache refresh | `useKudosFeed.prependKudo` |
| TR-008 MIME + size check | Phase 3, step 4 (client) + bucket policy (server) |
| Modal Title | Inline in `SendKudosModal.tsx` (static label, no dedicated component) |
| Recipient Field, Label, Search | `RecipientField.tsx` + `ComboboxBase` + `FieldLabel` |
| Danh hiệu Field, Combobox, Helper | `TitleField.tsx` + `ComboboxBase` + `FieldHelper` |
| Format Toolbar + 6 buttons | `FormatToolbar.tsx` + TipTap extensions |
| Community Standards Link | `CommunityStandardsLink.tsx` |
| Message Textarea + helper | `MessageEditor.tsx` + `FieldHelper` |
| Hashtag Field, Label, Chips, Add | `HashtagField.tsx`, `HashtagChip.tsx`, `AddHashtagButton.tsx`, `HashtagPickerPopover.tsx` |
| Image Uploader, Label, Thumbnails, Add | `ImageUploader.tsx`, `ImageThumbnail.tsx` (built-in add button) |
| Thumbnail Remove (red x) | Inside `ImageThumbnail.tsx` using `MM_MEDIA_Close Tiny` icon |
| Anonymous Checkbox | `AnonymousToggle.tsx` |
| Cancel / Submit Buttons | `ModalFooter.tsx` |
| "Tối đa 5" counter | `MaxCount.tsx` (shared atom) |

Every item has a home. No silently-dropped requirement.
