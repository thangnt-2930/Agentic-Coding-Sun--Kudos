# Feature Specification: Viết Kudo (Send Kudos Dialog)

**Frame ID**: `ihQ26W78P2` (Figma node `520:11602`, modal `520:11647`)
**Frame Name**: `Viết Kudo`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-04-21
**Status**: Draft

---

## Overview

The **Viết Kudo** screen is a modal dialog that opens on top of the **Sun\* Kudos – Live Board** and allows an authenticated Sun\* member to compose and send a kudo (thank-you and recognition message) to a colleague. A single submission captures: recipient, **danh hiệu** (a short title/distinction the sender awards to the recipient, e.g. "Người truyền động lực cho tôi"), a rich-text message (with `@mention` support), 1–5 hashtags, up to 5 optional attached images, and an optional "anonymous" flag. Upon successful submission, the new kudo is persisted and surfaces on the Live Board feed, with the **danh hiệu** rendered as the kudo's headline.

**Target users**: All authenticated Sun\* employees participating in the Sun\* Awards 2025 program.

**Business context**: The Kudos feature is the primary engagement mechanism of the Sun\* Awards 2025 program. Making the composition flow fast, inclusive (anonymous option), and expressive (rich text + images + hashtags) is critical to drive participation volume and thus program ROI.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Send a basic kudo to a teammate (Priority: P1)

A logged-in user opens the compose dialog from the Live Board, selects a recipient, picks a **danh hiệu** (title/distinction), writes a short thank-you message, attaches at least one hashtag, and submits. The kudo immediately appears at the top of the Live Board with the danh hiệu rendered as its headline.

**Why this priority**: This is the core value proposition of the whole Kudos product. Without this path working end-to-end, nothing else matters. It is the MVP on its own.

**Independent Test**: From a seeded Live Board, click the compose entry point → fill all required fields with valid values → click "Gửi" → assert (a) the modal closes, (b) a success toast appears, (c) the new kudo is the first item on the Live Board with the danh hiệu as its title, (d) a new row exists in `kudos` with the correct sender, recipient, danh hiệu, message, and hashtags.

**Acceptance Scenarios**:

1. **Given** an authenticated user on the Live Board, **When** they click the "Hôm nay, bạn muốn gửi lời cảm ơn…" pill (or "SEND KUDOS" CTA), **Then** the Viết Kudo modal opens centered, with focus on the recipient field and the page behind it dimmed.
2. **Given** the modal is open with all required fields valid (recipient, danh hiệu, message ≥ 1 char, ≥ 1 hashtag), **When** the user clicks "Gửi", **Then** the Submit button enters a loading state, the kudo is posted to `POST /api/kudos`, the modal closes, a success toast "Đã gửi kudo!" is shown, and the Live Board list refreshes with the new kudo at the top.
3. **Given** the modal is open with any required field empty, **When** the user clicks "Gửi", **Then** the Submit button remains disabled (no request is sent) and the first invalid field is announced/focused with inline error text.
4. **Given** the Danh hiệu field is focused, **When** the user types or clicks the dropdown, **Then** a picker lists previously-used / suggested titles and also accepts a free-typed value (min 1, max 100 chars); the chosen value becomes the kudo's headline.

---

### User Story 2 — Write an expressive message with formatting, mentions, and images (Priority: P2)

A user composes a richer kudo by using the formatting toolbar (bold, italic, strikethrough, numbered list, link, quote), `@`-mentioning other teammates inside the message, and attaching up to 5 images.

**Why this priority**: Enables stronger emotional recognition and visibility (mentions notify additional people, images make kudos shareable). Enhances the core P1 flow but is not required for the feature to be useful.

**Independent Test**: With a draft kudo having all required fields valid, toggle each toolbar button and verify formatting applies to selected text; type `@` and assert an autocomplete popover of users appears; pick a user and assert a mention token is inserted; attach 3 images and assert 3 thumbnails appear with remove ("x") controls and that the "+ Image" affordance is still visible; attach 2 more and assert the "+ Image" button is hidden once 5 images are present.

**Acceptance Scenarios**:

1. **Given** the textarea has focus, **When** the user selects a range of text and clicks the "B" toolbar button, **Then** the selection is wrapped as bold and the "B" button shows its active/toggled state.
2. **Given** the textarea has focus, **When** the user types `@` followed by one or more characters, **Then** a mention autocomplete appears with up to 8 matching users, and selecting one inserts a `@Full Name` mention chip that, when rendered, links to that user's profile.
3. **Given** the image uploader is empty, **When** the user clicks "+ Image" and selects 3 valid images (each ≤ 5 MB, jpeg/png/webp), **Then** 3 thumbnails are uploaded via `POST /api/uploads`, rendered inline with an "x" control per thumbnail, and the "+ Image" button remains visible.
4. **Given** the user has 5 uploaded images, **When** they look at the uploader, **Then** the "+ Image" button is hidden; **When** they click "x" on any thumbnail, **Then** that image is removed and the "+ Image" button reappears.

---

### User Story 3 — Send a kudo anonymously (Priority: P2)

A user who prefers not to disclose their identity toggles "Gửi lời cám ơn và ghi nhận ẩn danh" before submitting. The kudo still appears on the Live Board but is attributed to "Người ẩn danh" instead of their name/avatar.

**Why this priority**: Important for psychological safety and to raise participation from shy members, but the feature still works without it.

**Independent Test**: Send a kudo with the anonymous toggle on; verify the posted kudo on the Live Board renders with the anonymous identity; verify that the record in the database still records the true `sender_id` but sets `anonymous = true`; verify that the notification sent to the recipient (if any) masks the sender.

**Acceptance Scenarios**:

1. **Given** the modal is open, **When** the user checks the "Gửi ẩn danh" box and submits, **Then** the POST payload carries `anonymous: true` and the rendered kudo on the Live Board shows "Người ẩn danh" in place of the sender's name/avatar.
2. **Given** the toggle is on, **When** the recipient opens their notifications, **Then** the sender name is hidden (shown as "Người ẩn danh") but the kudo content is visible.

---

### User Story 4 — Discard a draft and close the modal (Priority: P3)

A user decides not to send the kudo and clicks "Hủy" (or presses Escape / clicks outside the modal). All draft state is discarded and they are returned to the Live Board at the same scroll position.

**Why this priority**: Polishing / UX correctness. Prevents dead-end UI and accidental publishing. Nice-to-have but expected.

**Independent Test**: Open the modal, fill some fields, click "Hủy", then reopen the modal; assert all fields are cleared. Repeat with Escape key and backdrop click.

**Acceptance Scenarios**:

1. **Given** the modal has unsaved content, **When** the user clicks "Hủy", **Then** the modal closes, no API call is made, and reopening the modal shows a clean form (empty fields).
2. **Given** the modal is open, **When** the user presses Escape or clicks the dimmed backdrop, **Then** the same close/discard behavior applies.
3. **Given** the modal has unsaved content, **When** the user attempts to close it, **Then** a confirmation prompt "Bạn có chắc muốn hủy? Nội dung sẽ không được lưu." appears; confirming discards, canceling keeps the modal open.

---

### Edge Cases

- What happens when the user is suddenly unauthenticated (session expired) during submit? → API returns 401; show "Phiên đăng nhập hết hạn" toast and redirect to the login page, preserving intent to return here afterward if possible.
- What happens when the image upload API returns 413 (too large) or the MIME type is unsupported? → Show inline error next to the specific thumbnail/button; do not block the rest of the form.
- What happens when the recipient search returns no results? → Show "Không tìm thấy người dùng" in the autocomplete panel; the recipient field remains invalid.
- What happens when the user selects themselves as the recipient? → The submit button remains disabled and an inline error explains "Bạn không thể gửi kudo cho chính mình."
- What happens when the user tries to submit more than 5 hashtags? → The "+ Hashtag" button is hidden once 5 chips exist; the picker also rejects adds past 5.
- What happens when the browser tab loses focus mid-draft? → Draft is kept in local component state only (no autosave in v1). If the user refreshes, draft is lost (acceptable for MVP).
- What happens on a mobile viewport (< 640px)? → The modal becomes full-screen, the header is compressed, and footer buttons stack vertically with "Gửi" on top.
- What happens when images are still uploading and the user clicks "Gửi"? → Submit button stays disabled until all in-flight uploads resolve; a small inline "Đang tải ảnh…" indicator is shown.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Description | Interactions |
|-----------|-------------|--------------|
| Shared Header | Persistent top nav with logo, nav links, language switcher, notifications, avatar | Nav links navigate; modal stays on top if header click is inside same route |
| Modal Overlay | Dim backdrop behind the modal card | Click → close modal (with unsaved-changes confirmation) |
| Modal Title | "Gửi lời cám ơn và ghi nhận đến đồng đội" | None (label) |
| Recipient Field (B) | Required searchable dropdown labeled "Người nhận *" with "Tìm kiếm" placeholder | Type → autocomplete; click item → select; click ▾ → open list |
| Danh hiệu Field | Required combobox labeled "Danh hiệu *" with placeholder "Dành tặng một danh hiệu cho đồng đội" and helper text "Ví dụ: Người truyền động lực cho tôi. Danh hiệu sẽ hiển thị làm tiêu đề Kudos của bạn." | Type → filter suggestions; click item → select; click ▾ → open list; accept free-typed value |
| Format Toolbar (C) | Bold, Italic, Strikethrough, Numbered list, Link, Quote, Community Standards link | Click format buttons → toggle formatting on selection; click "Tiêu chuẩn cộng đồng" → open community standards (see Notes) |
| Community Standards Link | Right-aligned link inside toolbar with text "Tiêu chuẩn cộng đồng" styled as a link (distinct accent color) | Click → navigate to / open the community standards reference |
| Message Textarea (D) | Rich text editor with placeholder "Hãy gửi gắm lời cám ơn và ghi nhận đến đồng đội tại đây nhé!" | Type; `@` triggers mention popover; formatting buttons operate on selection |
| Helper Text (D.1) | "Bạn có thể "@ + tên" để nhắc tới đồng nghiệp khác" | None (hint) |
| Hashtag Field (E) | Required tag picker labeled "Hashtag *" with note "Tối đa 5" | "+ Hashtag" → open picker; chip "x" → remove; min 1, max 5 |
| Image Uploader (F) | Optional image attachments with note "Tối đa 5" | "+ Image" → file picker; thumbnail "x" → remove; button hides at 5 |
| Anonymous Toggle (G) | Checkbox "Gửi lời cám ơn và ghi nhận ẩn danh" | Click → toggles `anonymous` flag |
| Cancel Button (H.1) | Secondary "Hủy" with close icon | Click → close modal (with unsaved-changes confirmation) |
| Submit Button (H.2) | Primary "Gửi" with send icon, disabled until valid | Click → validate → POST → close on success |

### Visual Requirements

See **[design-style.md](./design-style.md)** for:
- Complete design tokens (colors, typography, spacing, radii, shadows)
- Component-level style specs with Figma node IDs
- ASCII layout diagram of the modal and its children
- Responsive breakpoints and mobile-specific overrides
- Icon registry and animation/transition specs
- Implementation mapping (node ID → Tailwind class → React component)

### Navigation Flow

- **From**: Live Board (`MaZUn5xHXZ`) via the pill input bar or "SEND KUDOS" CTA.
- **To (success)**: Returns to Live Board; new kudo is prepended to the feed.
- **To (cancel)**: Returns to Live Board at preserved scroll position.
- **Header links** remain active and navigate to Homepage SAA, Awards Information, etc., but doing so while the modal is open should prompt "Nội dung sẽ không được lưu" before navigating away.

### Responsive Behavior

- Desktop (≥ 1024px): modal 752 × auto, padding 40px (as designed).
- Tablet (640–1023px): modal max-width 720px with 32px padding; content unchanged.
- Mobile (< 640px): modal expands to 100vw × 100vh, border-radius 0, padding 16px; footer actions stack with "Gửi" on top.

### Accessibility Requirements

- The modal MUST be a WAI-ARIA `dialog` with `aria-modal="true"` and an `aria-labelledby` pointing to the title.
- Opening the modal MUST move focus to the first interactive element (recipient search). Closing MUST restore focus to the invoking element on the Live Board.
- Focus MUST be trapped within the modal while it is open.
- Escape key MUST close the modal (with unsaved-changes confirmation).
- All form fields MUST have explicit `<label>` associations (not placeholder-only).
- Required fields MUST expose `aria-required="true"`; error states MUST use `aria-invalid="true"` with `aria-describedby` linking to the error text.
- Color contrast MUST meet WCAG 2.1 AA. The placeholder-only text is not treated as a label.
- Toolbar buttons MUST have `aria-pressed` to reflect formatting state, and `aria-label` for their icon-only presentation.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Users MUST be able to open the Viết Kudo modal from the Live Board via the pill input bar and the "SEND KUDOS" CTA.
- **FR-002**: System MUST allow selecting exactly one recipient via an autocomplete that queries users by name/email from `GET /api/users?search=`.
- **FR-003**: System MUST allow the user to enter exactly one **danh hiệu** (title) for the kudo. The field is a combobox that (a) loads recent / suggested titles from `GET /api/titles?search=:q` for autocomplete, and (b) accepts a free-typed value. The submitted title MUST be 1–100 characters after trimming. The chosen title MUST be rendered as the kudo's headline on the Live Board.
- **FR-003a**: A "Tiêu chuẩn cộng đồng" (Community Standards) link MUST be visible in the editor toolbar; clicking it MUST open the community standards reference without losing the current draft.
- **FR-004**: Users MUST be able to enter a rich-text message with Bold, Italic, Strikethrough, Ordered list, Link, and Quote formatting.
- **FR-005**: System MUST provide `@mention` autocomplete inside the message and persist mentions as structured references (`{ userId, displayName }`), not plain text.
- **FR-006**: Users MUST be able to attach between 1 and 5 hashtags from a picker backed by `GET /api/hashtags`; the picker MUST allow creating a new hashtag if the typed value is not an exact match (business rule to confirm — see Notes).
- **FR-007**: Users MUST be able to attach between 0 and 5 images via `POST /api/uploads`; the "+ Image" control MUST be hidden when 5 images are attached.
- **FR-008**: Users MUST be able to toggle the "Anonymous" checkbox; when on, the kudo MUST be stored with `anonymous = true` and rendered as "Người ẩn danh" in public views while still attributing the true `sender_id` in the database for audit.
- **FR-009**: The Submit button MUST remain disabled until all required fields are valid (recipient, danh hiệu, non-empty message, ≥ 1 hashtag) and no image upload is in flight.
- **FR-010**: On Submit, system MUST call `POST /api/kudos` with the validated payload; on 2xx, close modal, show success toast, and refresh the Live Board list.
- **FR-011**: On validation or server errors, system MUST present field-level inline errors and/or a toast without discarding user input.
- **FR-012**: Users MUST NOT be able to send a kudo to themselves; the server MUST reject such attempts with a 400 and an explanatory message.
- **FR-013**: Cancel / Escape / backdrop click MUST discard the draft (after confirming if the form is dirty) and close the modal without calling any API.
- **FR-014**: The modal MUST restore focus to the triggering element on close.

### Technical Requirements

- **TR-001**: All form validation MUST run on the server via Zod (or equivalent) schemas shared with the client; the client MUST mirror the same schema for inline feedback.
- **TR-002**: The `POST /api/kudos` handler MUST be a thin route handler in `src/app/api/kudos/route.ts` delegating to a `kudosService` in `src/services/`; no Supabase calls from client components.
- **TR-003**: The Supabase client MUST be created via `src/libs/supabase/server.ts` for server handlers; authentication MUST be verified by the middleware before the handler runs.
- **TR-004**: Image uploads MUST be sent directly from the browser to a signed Supabase Storage URL (or through `/api/uploads`), not base64-inlined into the kudo payload.
- **TR-005**: User-supplied rich text and mentions MUST be sanitized server-side before persistence to prevent stored XSS. Use a well-known HTML sanitizer (e.g. `DOMPurify` on client + a server-side equivalent).
- **TR-006**: Modal open/close MUST be URL-state-free (not a route); use React state or a Zustand store — do not mutate the URL.
- **TR-007**: The kudos list cache on the Live Board MUST be invalidated (or optimistically updated) after a successful submit to avoid a stale view.
- **TR-008**: All file selection / drag-drop MUST validate MIME type (`image/jpeg`, `image/png`, `image/webp`) and size (≤ 5 MB per file) before upload.

### Key Entities

- **Kudo**: A recognition message sent from one user to another.
  - Attributes: `id`, `sender_id`, `recipient_id`, `title` (the user-chosen danh hiệu, 1–100 chars), `message` (sanitized rich-text HTML or JSON), `hashtags` (array of tag IDs), `image_urls` (array of storage URLs), `anonymous` (bool), `created_at`, `mentions` (array of userIds).
  - Relationships: `sender` → User, `recipient` → User, `hashtags` → Hashtag (n:m), `mentions` → User (n:m).
- **User**: Sun\* employee. Relevant here: `id`, `full_name`, `email`, `avatar_url`.
- **Title (Danh hiệu)**: Free-text title awarded to the recipient. Persisted as a string on the kudo; may additionally be tracked as a distinct `kudo_titles` suggestion table with `{ id, name, usage_count }` to power autocomplete suggestions.
- **Hashtag**: `id`, `name`, `usage_count`. Optionally `created_by_user_id` if users can create new ones.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| `/api/users?search=:q` | GET | Autocomplete for recipient and `@mentions` | Predicted (new) |
| `/api/titles?search=:q` | GET | Autocomplete suggestions for Danh hiệu field | Predicted (new) |
| `/api/hashtags?search=:q` | GET | List / search hashtags | Predicted (new) |
| `/api/uploads` | POST | Upload an image; returns `{ id, url }` | Predicted (new) |
| `/api/kudos` | POST | Create a new kudo | Predicted (new — shared with Live Board read) |

### Request / Response Shapes (predicted)

- `POST /api/kudos` request body:
  ```json
  {
    "recipientId": "uuid",
    "title": "Người truyền động lực cho tôi",
    "message": "<sanitized-rich-text>",
    "mentions": ["user-uuid", "..."],
    "hashtags": ["tag-uuid", "..."],
    "imageUrls": ["https://.../image-1.jpg", "..."],
    "anonymous": false
  }
  ```
- `POST /api/kudos` responses:
  - `201 Created` → `{ "kudo": { ...Kudo } }`
  - `400 Bad Request` → `{ "error": "validation", "fieldErrors": { ... } }`
  - `401 Unauthorized` → `{ "error": "unauthenticated" }`
  - `500 Internal Server Error` → `{ "error": "unknown" }`

---

## State Management

### Local Component State

| State | Type | Initial | Purpose |
|-------|------|---------|---------|
| `formData` | `{ recipientId: string; title: string; message: string; hashtags: string[]; imageUrls: string[]; anonymous: boolean; mentions: string[] }` | all empty / false / `[]` | The draft being composed |
| `isDirty` | `boolean` | `false` | Tracks whether the user has edited the form (powers the "confirm discard" prompt on close) |
| `isSubmitting` | `boolean` | `false` | Disables Submit + shows spinner during `POST /api/kudos` |
| `errors` | `Record<string, string>` | `{}` | Per-field validation errors, keyed by field name |
| `recipientQuery` | `string` | `""` | Debounced search text for recipient autocomplete |
| `recipientOptions` | `User[]` | `[]` | Recipient autocomplete results |
| `titleQuery` | `string` | `""` | Debounced search text for Danh hiệu autocomplete |
| `titleOptions` | `string[]` | `[]` | Danh hiệu autocomplete suggestions |
| `hashtagOptions` | `Hashtag[]` | `[]` | Hashtag picker suggestions |
| `uploadingCount` | `number` | `0` | Number of image uploads in flight (Submit stays disabled if > 0) |
| `mentionQuery` | `string \| null` | `null` | Active `@mention` search (null = not in mention mode) |

### Global State

| State | Store | Read/Write | Purpose |
|-------|-------|------------|---------|
| `currentUser` | auth store (Supabase session) | Read | Attribute sender (when not anonymous); exclude from recipient autocomplete |
| `kudosList` cache | React Query / Zustand store used by Live Board | Invalidate / optimistic update | Refresh Live Board after successful submit |
| `modalOpen` (Viết Kudo) | UI store (e.g. Zustand) | Read / Write | Controls modal visibility; set by Live Board trigger, cleared on close |

### UI States

- **Loading (submit)**: Submit button shows spinner icon, both footer buttons disabled, form inputs non-interactive, Escape still closes (with confirm).
- **Loading (upload)**: Each uploading thumbnail shows a spinner overlay; `+ Image` button is disabled until queue drains; Submit disabled while `uploadingCount > 0`.
- **Error (validation)**: Offending field shows red border + inline red helper text; `aria-invalid="true"`; Submit remains disabled until corrected.
- **Error (server)**: Toast at top of modal shows the message; form values and images preserved; Submit re-enabled.
- **Success**: Modal fades out (150 ms), success toast "Đã gửi kudo!" appears for 3 s, Live Board prepends the new kudo.
- **Empty (recipient search)**: "Không tìm thấy người dùng" row inside the dropdown; recipient remains invalid.
- **Empty (initial)**: All fields blank, Submit disabled, no errors shown yet (errors appear only after first blur / submit attempt).

### Cache & Persistence

- Recipient and Danh hiệu autocomplete responses: cache 60 s per query via React Query.
- Hashtag suggestions: cache 5 min (list is near-static).
- Draft body: **in-memory only for v1** (see Q9 in Clarification Needed). No localStorage autosave.
- After a successful submit: invalidate the `kudos:list` query key so the Live Board refetches.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: ≥ 95 % of valid submissions complete (Gửi clicked to success toast) in under **1.5 s P95** on a cable connection.
- **SC-002**: ≥ 80 % of users who open the modal submit at least one kudo (funnel: modal-open → submit) during launch week.
- **SC-003**: 0 cases of stored XSS via the rich-text message in production (verified by security review + pen test).
- **SC-004**: Keyboard-only users can complete the entire flow (open, fill, submit, close) with no mouse. Verified by accessibility audit.
- **SC-005**: ≥ 30 % of submitted kudos include at least one image or one `@mention` within the first month (engagement signal).
- **SC-006**: Lighthouse accessibility score ≥ 95 on the Live Board page with the modal open.

---

## Out of Scope

- Scheduling a kudo to send later.
- Editing or deleting a kudo after submission (planned for a future "My Kudos" management screen).
- Draft autosave across sessions / devices.
- Emoji reactions or threaded replies inside the compose modal (those live on the Live Board card).
- Sending a kudo to multiple recipients at once.
- Rich-text beyond the six toolbar options (no headings, tables, code blocks, colors).
- Video or file-type attachments other than the listed image formats.
- Translation of the message content.

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/API.yml`) — endpoints above are predicted; must be formalized
- [ ] Database design completed (`.momorph/database.sql`) — `kudos` (with `title` column), `hashtags`, `kudo_hashtags`, `kudo_mentions`, optional `kudo_titles` suggestion table
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`) — updated with Viết Kudo node
- [ ] Rich-text editor library chosen (candidates: TipTap, Lexical, Slate) — decision owner: FE lead
- [ ] Mention data source confirmed (`/api/users?search=` vs a separate `/api/mentions`)
- [ ] Hashtag creation policy confirmed (predefined list vs user-created)
- [ ] Image storage bucket + retention policy decided with backend
- [ ] Community Standards destination confirmed (modal vs route vs external URL)
- [ ] Danh hiệu source confirmed (free text only vs autocomplete from past titles vs curated list)

---

## Notes

- The **Danh hiệu** field (Figma node `I520:11647;1688:10448`, inner button `I520:11647;1688:10437`, inner title `I520:11647;1688:10436`) is present in the frame node tree but **not exposed in `list_design_items`**, so the behavior has been inferred from the visual design and placeholder/helper copy:
  - Placeholder: "Dành tặng một danh hiệu cho đồng đội"
  - Helper text: "Ví dụ: Người truyền động lực cho tôi. Danh hiệu sẽ hiển thị làm tiêu đề Kudos của bạn."
  - The visual has a right-side chevron suggesting a dropdown/combobox, so this spec treats it as a **combobox** that loads suggestions via `GET /api/titles?search=` and also accepts free-typed values (1–100 chars). **Please confirm** with product whether free text is allowed or the list is curated (open question below).
- The **"Tiêu chuẩn cộng đồng" (Community Standards) link** (Figma node `I520:11647;3053:11619`) sits at the far right of the format toolbar, styled as an accent-colored link. The destination (modal, in-app route, or external URL) is **not derivable from the current frame** and needs product confirmation.
- The rich-text editor's mention popover is not separately drawn in Figma; this spec assumes a lightweight dropdown overlay styled with `--shadow-lg` and the same border/radius as the recipient dropdown.
- Anonymous behavior stores the real `sender_id` (for moderation / abuse audit) but masks it in all public rendering and notifications. Confirm legal / HR signoff on this approach.
- All copy in this modal is Vietnamese. If i18n is later introduced, keys should live under `kudos.compose.*` and the placeholder/helper strings moved out of the template.
- The spec intentionally does NOT pin a specific rich-text library; the plan phase will decide based on bundle-size and sanitization maturity.

---

## Clarification Needed

**Business Logic:**
- **Q1 (Danh hiệu source)**: Should the Danh hiệu field be (a) free text only, (b) combobox that shows past/suggested titles but lets users type any value, or (c) strictly a dropdown from a curated list? The visual strongly suggests a dropdown, but the placeholder copy ("Dành tặng một danh hiệu…") and helper example ("Người truyền động lực cho tôi") imply free composition. **Current assumption: option (b).**
- **Q2 (Self-recipient rule)**: Is sending a kudo to oneself allowed? (Current assumption: blocked; rejected client-side and server-side.)
- **Q3 (Hashtag source)**: Is the hashtag list curated (pre-defined by admins) or can users create a new hashtag inline?
- **Q4 (Anonymous scope)**: Does "anonymous" hide the sender only from the recipient and public feed, or also from admins/moderators? (Current assumption: masked publicly; true `sender_id` retained for audit.)

**Design / Visual:**
- **Q5 (Community Standards link style)**: Confirm the exact link color and underline state. From the screenshot it appears to be an accent/yellow (`#DFA72D`-ish) link. Is this `--color-link-accent` token that needs adding?
- **Q6 (Danh hiệu dropdown item look)**: No dropdown open state is captured in the Figma frame — is there an existing dropdown item component (similar to the recipient dropdown) we should reuse?

**Technical:**
- **Q7 (Community Standards destination)**: Does "Tiêu chuẩn cộng đồng" open a modal overlay on top of the compose modal, navigate to an in-app route (e.g. `/community-standards`), or link to an external page? The SCREENFLOW.md does not currently list a target for this trigger.
- **Q8 (Image constraints)**: What are the canonical limits — file size (≤ 5 MB is our assumption), allowed MIME types (jpeg/png/webp), and max total-kudo image payload?
- **Q9 (Draft persistence)**: Should drafts survive a page reload (localStorage) or are they purely in-memory for v1? (Current assumption: in-memory only.)
