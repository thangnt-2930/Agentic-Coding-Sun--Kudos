# Design Style: Kudo Detail Modal

**Feature ID**: `kudo-detail-modal`
**Figma Frame**: *(not captured — derived from provided mockup screenshot; tokens inherited from Live Board design language)*
**Extracted At**: 2026-04-22

---

## Design Tokens

### Colors

Inherited from [globals.css](../../../src/app/globals.css). No new tokens introduced.

| Token | Hex / Value | Usage in Modal |
|---|---|---|
| `--color-bg-primary` | `#00101A` | Page background behind backdrop |
| `--color-card-bg-cream` | `#FFF8E1` | Modal card background |
| `--color-card-bg-light` | `#FFF3C6` | Inner message box background (slightly lighter) |
| `--color-border-gold` | `#998C5F` | Message box border, divider (at 30 % opacity) |
| `--color-text-muted` | `#999` | Timestamp, department name, dark-mode muted text |
| `--color-bg-primary` *(as text)* | `#00101A` | Names, title, message body |
| `--color-hashtag-bg` | `#D4271D` | Hashtag chip color (matches Live Board) |
| `--color-heart-active` | `#F17676` | Heart icon when liked |
| Modal backdrop | `rgba(0, 0, 0, 0.55)` | Backdrop dim |

### Typography

Primary: **Montserrat** (weight 700 everywhere).

| Usage | Size | Line Height | Weight | Notes |
|---|---|---|---|---|
| User name (sender / receiver) | 18–20px | 24–28px | 700 | Slightly larger than Live Board card |
| Department / badge meta | 12–14px | 16–20px | 700 | Tracking 0.15–0.5 px |
| Timestamp | 14px | 20px | 700 | `--color-text-muted` |
| Title (danh hiệu) | 18–22px | 24–28px | 700 | **UPPERCASE**, text-align: center, letter-spacing 0.5–1 px |
| Message body | 16px | 26–28px | 700 | `--color-bg-primary`, whitespace-pre-wrap |
| Hashtag | 14px | 20px | 700 | `--color-hashtag-bg` |
| Heart count | 16px | 24px | 700 | Muted when 0 |
| "Sao chép link" / "Đóng" | 14–16px | 20–24px | 700 | Tracking 0.15 px |

### Spacing

| Token | Value | Usage |
|---|---|---|
| Modal padding | 32–40px (desktop), 24px (tablet), 16px (mobile) | Outer padding of cream card |
| Section gap | 24px | Between header / message / hashtags / footer |
| Inline gap | 8–12px | Between avatar and name, between icon and label |
| Message box padding | 20–24px | Around the message body |
| Divider margin | 16–20px | Above and below the two dividers |

### Border & Radius

| Token | Value | Usage |
|---|---|---|
| `--radius-card-kudos` | `24px` | Modal card border-radius |
| Message box radius | `8px` | Inner message container |
| Avatar border | `1.869px solid #FFFFFF` | White ring around avatars (matches `UserInfoBlock`) |
| Divider | `1px solid var(--color-border-gold)` at 30 % opacity | Horizontal separators |

### Shadows

| Value | Usage |
|---|---|
| `0 24px 60px rgba(0, 0, 0, 0.35)` | Modal card elevation over dark backdrop |
| (backdrop handled by `bg-black/55`) | — |

---

## Layout Specifications

### Modal Card Container

| Property | Value | Notes |
|---|---|---|
| position | fixed, centered | `top: 50%, left: 50%, translate(-50%, -50%)` or flex center |
| max-width | 720px (desktop), 640px (tablet), 100vw (mobile) | — |
| max-height | 90vh | Internal scroll for overflow |
| padding | 40px 32px (desktop) | Responsive drops |
| gap | 24px | Flex column between sections |
| background | `var(--color-card-bg-cream)` | — |
| border-radius | 24px (0 on mobile full-screen) | — |
| z-index | `var(--z-modal)` (50) | Above header |

### Backdrop

- Fixed full-viewport, `background: rgba(0,0,0,0.55)`, `z-index: var(--z-modal-backdrop)` (45).
- Click → close.

### Layout Structure (ASCII)

```
┌────────────── Backdrop (rgba(0,0,0,0.55)) ───────────────┐
│                                                          │
│           ┌── Modal 720×auto, max-h 90vh ──┐              │
│           │  padding 40/32  gap 24  bg cream │           │
│           │                                   │          │
│           │   ┌ Avatar ┐  ▶  ┌ Avatar ┐       │          │
│           │   │  96×96 │     │  96×96 │       │          │
│           │   └────────┘     └────────┘       │          │
│           │   Nguyễn Thị Khỏe   Ngô Đinh ...   │         │
│           │   CEVC3 · [Badge]   CEVC3 · [Badge]│         │
│           │  ────────── divider ──────────────  │        │
│           │                                   │          │
│           │   15:53 - 24/11/2025 (muted)      │          │
│           │                                   │          │
│           │   NGƯỜI LEADER VỮNG CHÃI (center) │          │
│           │                                   │          │
│           │  ┌ Message box (cream-light) ─┐  │          │
│           │  │ Cám ơn anh đã luôn đồng ... │  │          │
│           │  │ ...                          │  │         │
│           │  └──────────────────────────────┘  │         │
│           │                                   │          │
│           │  [Image1] [Image2] ... (if any)   │          │
│           │                                   │          │
│           │   #Giỏi chuyên môn  (red)         │          │
│           │                                   │          │
│           │  ────────── divider ──────────────  │        │
│           │                                   │          │
│           │   49 ❤️            Sao chép link  Đóng │      │
│           └───────────────────────────────────┘          │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Avatars (sender / receiver in the header)

- Size: 96 × 96 px (desktop) / 72 × 72 (mobile)
- `border-radius: 50%`, `border: 1.869px solid #FFFFFF`, `overflow: hidden`
- Next.js `<Image>` with explicit `width` / `height` + object-cover.
- Between avatars: centered triangle "send" icon (24×24 or 32×32), rotated point-right, color `--color-bg-primary`.

### User Name + Meta

- Column, `gap: 4px`, text-align center.
- Name: Montserrat 18–20 / 24–28 / 700, `color: var(--color-bg-primary)`.
- Meta row: `display: flex`, `gap: 4px`, `align-items: center`, 12–14px / muted. Dept · `UserBadge` (`heroTitle` -> badge image).

### Divider

- `<hr>` or `<div>` with `height: 1px`, `background: var(--color-border-gold)` at 30 % opacity, `margin: 20px 0`.

### Timestamp Label

- Montserrat 14 / 20 / 700, `color: var(--color-text-muted)`, left-aligned.
- Format: `HH:mm - DD/MM/YYYY` (24-hour, zero-padded, vi-VN order).
- Implementation: `Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' })` and concatenate — **do NOT** reuse the existing `formatTimestamp` helper in [KudoCard.tsx](../../../src/components/live-board/KudoCard.tsx) (it outputs `MM/DD/YYYY`, a tech-debt item flagged in spec.md).

### Title (Danh hiệu)

- Montserrat 20–22 / 28 / 700, `text-transform: uppercase`, `text-align: center`, `color: var(--color-bg-primary)`, `letter-spacing: 0.5–1px`.
- Rendered as `<h2 id="kudo-detail-title">` for `aria-labelledby`.

### Message Box

| Property | Value |
|---|---|
| background | `var(--color-card-bg-light)` |
| border | `1px solid var(--color-border-gold)` at 30 % opacity |
| border-radius | 8px |
| padding | 20–24px |
| font | Montserrat 16 / 26–28 / 700 |
| color | `var(--color-bg-primary)` |
| white-space | `pre-wrap` |
| word-break | `break-word` |
| rich-text | `dangerouslySetInnerHTML` of already-sanitised HTML from `kudo.message` |
| min-height | 80px |
| max-height | none — modal container handles scroll |

### Image Grid

- Only rendered when `kudo.images.length > 0`.
- `display: grid`, `grid-template-columns: repeat(auto-fill, minmax(120px, 1fr))`, `gap: 12px`.
- Each tile: `aspect-ratio: 1`, `border-radius: 12px`, `overflow: hidden`, `<Image>` with `fill` + object-cover.
- Click handler: `window.open(url, '_blank', 'noopener,noreferrer')` for v1 (no lightbox).

### Hashtag Chips

- Same styling as Live Board's `HashtagBadge` component (reuse directly).
- Clicking navigates to `/kudos?hashtag={id}` (router.push) and closes modal first.

### Footer

| Component | Position | Style |
|---|---|---|
| Heart | left | Reuse `HeartButton` with `disabled={isOwnKudo}`. Color `--color-heart-active` when liked, muted otherwise. |
| Copy Link | center-right (ml-auto) | Button `text + link icon`, Montserrat 14/20/700 tracking 0.15px, color `--color-bg-primary`. |
| Close ("Đóng") | far right | Text button, same typography, `color: var(--color-bg-primary)`, hover underline. |

**States for the footer buttons:**

| State | Value |
|---|---|
| Default | color `--color-bg-primary` |
| Hover | background `rgba(0,16,26,0.05)` + cursor pointer |
| Focus | outline 2px solid `--color-bg-primary`, outline-offset 2px |
| Disabled (heart on own kudo) | opacity 0.6, cursor `not-allowed` |

### Empty State (kudo not found)

- Replace main content with centered illustration (reuse `/assets/logo-saa.png` or similar fallback) + text "Kudo không tồn tại hoặc đã bị xoá." Font Montserrat 16 / 24 / 700, muted color.
- Single "Đóng" button at the bottom → navigates to `/kudos`.

---

## Responsive Specifications

### Breakpoints

| Name | Min Width |
|---|---|
| Mobile | 0 |
| Tablet | 640px |
| Desktop | 1024px |

### Mobile (< 640px)

| Component | Override |
|---|---|
| Modal | 100vw × 100vh, border-radius 0, padding 16px |
| Avatars | 72×72 |
| Title | 18/24 |
| Message body | 15/24 |
| Footer | Sticky bottom inside scroll container, `position: sticky; bottom: 0`. Stacked if space is tight (heart full row; copy link + close in a second row). |

### Tablet (640 – 1023px)

| Component | Override |
|---|---|
| Modal | max-width 640px, padding 24px |

### Desktop (≥ 1024px)

As designed in the mockup (720px modal, 40/32 padding).

---

## Icon Specifications

| Icon | Size | Color | Where |
|---|---|---|---|
| SendIcon (exists) | 24×24 or 32×32 | `--color-bg-primary` | Between sender/receiver avatars, rotated to point right |
| HeartIcon (exists) | 24×24 | `--color-heart-active` when liked, muted otherwise | Footer |
| LinkIcon (exists) | 16×16 | `--color-bg-primary` | After "Sao chép link" label |
| UserBadge images | 24×24 | — | Next to user name |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---|---|---|---|---|
| Backdrop | opacity (0 → 1) | 150ms | ease-out | Mount |
| Modal | opacity + translateY(-8px → 0) | 200ms | ease-out | Mount |
| Modal close | reverse | 150ms | ease-in | Unmount |
| Heart icon | transform scale 1 → 1.15 → 1 | 200ms | ease-out | Click (liked) |
| Footer button hover | background-color | 100ms | ease-in-out | Hover |

---

## Implementation Mapping

| Design Element | Tailwind / CSS | React Component |
|---|---|---|
| Modal Backdrop | `fixed inset-0 bg-black/55 z-[var(--z-modal-backdrop)]` | `<KudoDetailModal />` root |
| Modal Card | `relative m-auto w-full max-w-[720px] max-h-[90vh] overflow-y-auto bg-[var(--color-card-bg-cream)] rounded-3xl p-10 flex flex-col gap-6` | `<KudoDetailModal />` inner |
| Header Sender/Receiver | `flex flex-row gap-6 items-center justify-center` with `UserInfoBlock` in "vertical" layout | reuse `UserInfoBlock` with `avatarSize={96}` `layout="vertical"` |
| Divider | `h-px w-full bg-[var(--color-border-gold)]/30` | — |
| Timestamp | `text-sm font-bold text-[var(--color-text-muted)]` | `<KudoDetailMeta />` |
| Title | `text-[22px] leading-7 font-bold uppercase tracking-[0.5px] text-center text-[#00101A]` | `<KudoDetailTitle />` |
| Message box | `w-full p-6 bg-[var(--color-card-bg-light)] border border-[var(--color-border-gold)]/30 rounded-lg text-base leading-7 font-bold text-[#00101A] whitespace-pre-wrap` | `<KudoDetailMessage />` |
| Image grid | `grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-3` | `<KudoDetailImages />` |
| Hashtag list | `flex flex-wrap gap-2` | reuse `HashtagBadge` |
| Footer | `flex items-center gap-4` with `ml-auto` on Close/Copy | `<KudoDetailFooter />` |
| Heart | reuse `HeartButton` | — |
| Copy Link | `inline-flex items-center gap-2 px-3 py-2 rounded hover:bg-black/5` | `<CopyLinkButton />` (reuse from Live Board) |
| Close | `inline-flex items-center px-3 py-2 rounded hover:bg-black/5 text-[var(--color-bg-primary)]` | `<KudoDetailCloseButton />` |

---

## Notes

- Reuses almost all Live Board tokens; no new CSS variable needed. Keep code in the same design language.
- If the plan adopts parallel-intercepted routes, the modal lives at `src/app/kudos/@modal/(.)[id]/page.tsx`; otherwise a plain `src/app/kudos/[id]/page.tsx` that renders `<LiveBoardPage initialOpenKudo={kudo} />`.
- Message body already contains sanitized HTML (sanitised on insert by `sanitizeKudoHtml`). Render with `dangerouslySetInnerHTML`; do not double-sanitise on read.
- Anonymous masking is performed server-side in `getKudoById` before shape is handed to the client — do NOT rely on client-side rendering alone.
- **No Figma frame** was captured for this feature. Visual source of truth is the user-provided mockup screenshot; all non-obvious values (avatar 96×96, message box lighter-cream bg, title uppercase + 0.5–1px tracking) are derived from the screenshot and should be revisited if a real Figma frame is created later.

---

## Fallback / State Component Styles

### Skeleton (client-side transition loading)

- Modal shell renders as described; the body section shows three shimmer bars (height 16–20px, gap 12px, border-radius 4px, background linear-gradient(90deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.08) 50%, rgba(0,0,0,0.04) 100%) with `background-size: 200% 100%` + `animation: shimmer 1.4s infinite`).
- Footer skeleton: three small rectangles at heart / copy-link / close positions.

### "Kudo không tồn tại" (empty state)

- Container: same modal shell, but the whole main area replaced by `flex flex-col items-center gap-4 py-16`.
- Icon: muted 48×48 warning / broken-heart glyph — reuse `HeartIcon` with `--color-text-muted` or a new muted placeholder.
- Text: Montserrat 18 / 28 / 700, `--color-text-muted`, centered.
- Button: single "Đóng" in the footer (same styling as the main Close button).

### "Không tải được kudo" (error + retry)

- Same layout as the empty state, with a secondary **"Thử lại"** button above **"Đóng"**.
- Retry button styling matches the Cancel button in Viết Kudo footer (outline, cream-bg 10 % opacity, `--color-border-gold` border, radius 4px).
