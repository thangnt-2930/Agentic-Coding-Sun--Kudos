# Design Style: Viết Kudo (Send Kudos Dialog)

**Frame ID**: `ihQ26W78P2` (Figma node `520:11602`)
**Frame Name**: `Viết Kudo`
**Figma Link**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=520:11602
**Extracted At**: 2026-04-21

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-page | #00101A | 100% | Page background (dark) |
| --color-bg-header | #101417 | 80% | Fixed header bar background |
| --color-overlay-gradient | linear-gradient(0deg, #00101A 25%, rgba(0,19,32,0) 50%) | — | Bottom-to-top fade over page |
| --color-bg-modal | #FFF8E1 | 100% | Modal card background |
| --color-bg-input | #FFFFFF | 100% | Input, textarea, image tile background |
| --color-btn-primary | #FFEA9E | 100% | Primary submit button "Gửi" |
| --color-btn-secondary | rgba(255, 234, 158, 0.10) | 10% | Cancel button "Hủy" background |
| --color-border | #998C5F | 100% | Inputs, buttons, tag chip border |
| --color-text-primary | #00101A | 100% | Titles, labels, body text |
| --color-text-placeholder | #999999 | 100% | Placeholder, chip label, disabled text |
| --color-text-chip-muted | #999999 | 100% | Hashtag / add-image chip label |
| --color-required | #CF1322 | 100% | Required field asterisk |
| --color-link-accent | #DFA72D *(assumed)* | 100% | "Tiêu chuẩn cộng đồng" link text — exact hex pending design confirmation |
| --color-error | #D4271D | 100% | Error border/text |
| --color-error-soft | #E46060 | 100% | Secondary error color |
| --color-error-bg | rgba(255, 34, 0, 0.20) | 20% | Error surface (toast background) |
| --color-transparent | rgba(0,0,0,0) | 0% | Toolbar default state |

### Typography

Primary font family: **Montserrat** (all weights observed: 700).
Secondary font family: **Noto Sans JP** (used only for the `*` required asterisk glyph).

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-modal-title | Montserrat | 32px | 700 | 40px | 0 |
| --text-section-title | Montserrat | 22px | 700 | 28px | 0 |
| --text-button-primary | Montserrat | 22px | 700 | 28px | 0 |
| --text-input | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-button-secondary | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-helper | Montserrat | 16px | 700 | 24px | 0.5px |
| --text-chip | Montserrat | 11px | 700 | 16px | 0.5px |
| --text-required | Noto Sans JP | 16px | 700 | 20px | 0 |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-2xs | 2px | Tiny icon gaps, add-image internal gap |
| --spacing-xs | 4px | Helper text gap |
| --spacing-sm | 8px | Tag chip internal gap, button icon gap |
| --spacing-md | 16px | Field gap, toolbar padding, image tile gap |
| --spacing-lg | 24px | Toolbar icon padding, search padding-x, footer gap |
| --spacing-xl | 32px | Modal content vertical gap |
| --spacing-2xl | 40px | Modal card padding |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-xs | 4px | Cancel button, checkbox |
| --radius-sm | 8px | Input, submit button, toolbar bottom edges |
| --radius-md | 18px | Image thumbnail |
| --radius-lg | 24px | Modal card |
| --radius-pill | 100px | Small pill shapes (chips if pill-style) |
| --radius-toolbar-tl | 8px 0 0 0 | First toolbar button |
| --radius-toolbar-tr | 0 8px 0 0 | Last toolbar button |
| --radius-textarea | 0 0 8px 8px | Textarea below toolbar |
| --border-width | 1px | Default border |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| --shadow-kudo-glow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Featured kudo card (page background) |
| --shadow-modal | (not defined on node) | Use a soft overlay (rgba(0,0,0,0.5)) behind modal |

---

## Layout Specifications

### Page Canvas

| Property | Value |
|----------|-------|
| width | 1440px |
| height | 1024px |
| background-color | #00101A |

### Header (shared, overlaying modal)

| Property | Value |
|----------|-------|
| width | 1440px |
| height | 80px |
| padding | 12px 144px |
| background-color | rgba(16,20,23,0.8) |
| display | flex, row, space-between, center |
| gap | 238px |

### Modal Card Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 752px | Fixed (per Figma) |
| height | 1012px (Figma) / `auto` (implementation) | Figma reports the rendered height including the Danh hiệu row; implement with `height: auto` + `max-height: 90vh` and vertical scroll inside the modal |
| padding | 40px | All sides |
| gap | 32px | Between form sections |
| display | flex | column |
| align-items | flex-start | Left align children |
| border-radius | 24px | Rounded modal |
| background | #FFF8E1 | Warm cream |
| position | center (horizontal + vertical) | Centered within viewport |

### Layout Structure (ASCII)

```
┌──────────────────────────── Page 1440x1024 (#00101A) ─────────────────────────────┐
│ ┌────────────────────────── Header 1440x80 (rgba(16,20,23,0.8)) ───────────────┐ │
│ │ Logo │ Nav Links │ LangSwitcher │ Notif │ Avatar                              │ │
│ └──────────────────────────────────────────────────────────────────────────────┘ │
│                    ┌───────── Modal 752 × auto ─────────┐                        │
│                    │ padding: 40px   gap: 32px          │                        │
│                    │ border-radius: 24px  bg: #FFF8E1   │                        │
│                    │                                    │                        │
│                    │  Title (A) 672×80 — center 32/40   │                        │
│                    │                                    │                        │
│                    │  Recipient (B) 672×56  [row, gap16] │                       │
│                    │   Label "Người nhận *" │ Search ▾   │                       │
│                    │                                    │                        │
│                    │  Danh hiệu 672×56 [row, gap16]     │                        │
│                    │   Label "Danh hiệu *" │ Combo ▾    │                        │
│                    │   Helper "Ví dụ: ..."  672×2×20    │                        │
│                    │                                    │                        │
│                    │  Toolbar (C) 672×40 [row, space]   │                        │
│                    │   [B][I][S][1.][link][quote]  ...  │                        │
│                    │       "Tiêu chuẩn cộng đồng" →     │                        │
│                    │  Textarea (D) stretch × 200 (min120)│                       │
│                    │   placeholder centered              │                       │
│                    │  Helper (D.1) 672×24 row           │                        │
│                    │                                    │                        │
│                    │  Hashtag (E) 672×48 row gap16      │                        │
│                    │   Label 108×28  |  TagGroup 548×48 │                        │
│                    │                                    │                        │
│                    │  Image (F) 672×80 row gap16        │                        │
│                    │   [80×80][80×80][80×80][+ Image]   │                        │
│                    │                                    │                        │
│                    │  Anonymous (G) 672×28 [□] label    │                        │
│                    │                                    │                        │
│                    │  Footer (H) 672×60 row gap24       │                        │
│                    │   [ Hủy 146×60 ] [ Gửi 502×60 ]    │                        │
│                    └────────────────────────────────────┘                        │
└───────────────────────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### Modal Title (A) — "Gửi lời cám ơn và ghi nhận đến đồng đội"

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;520:9870` | - |
| type | TEXT | - |
| width | 672px | `width: 100%` (fills modal content width) |
| height | 80px | `height: auto` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 32px | `font-size: 32px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 40px | `line-height: 40px` |
| color | #00101A | `color: var(--color-text-primary)` |
| text-align | center | `text-align: center` |

---

### Recipient Field Container (B)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;520:9871` | - |
| type | FRAME | - |
| width | 672px | `width: 100%` |
| height | 56px | `height: 56px` |
| gap | 16px | `gap: var(--spacing-md)` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |

Child title (`B.1` = `I520:11647;520:9872`): width 146px, height 28px, Montserrat 22/28/700, color #00101A. Required `*` uses Noto Sans JP 16/20/700 color #CF1322.

### Recipient Search Input (B.2)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;520:9873` | - |
| type | INSTANCE | - |
| flex | 1 0 0 | `flex: 1 1 0` |
| height | 56px | `height: 56px` |
| padding | 16px 24px | `padding: 16px 24px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| background | #FFFFFF | `background-color: var(--color-bg-input)` |
| border | 1px solid #998C5F | `border: 1px solid var(--color-border)` |
| border-radius | 8px | `border-radius: var(--radius-sm)` |
| font | Montserrat 16/24/700, ls 0.15 | `font: 700 16px/24px 'Montserrat'` |
| placeholder color | #999999 | `color: var(--color-text-placeholder)` |
| text-align | center | `text-align: center` |
| trailing icon | MM_MEDIA_Down 24×24 | `<Icon name="chevron-down" size={24} />` |

**States:**
| State | Changes |
|-------|---------|
| Default | border #998C5F, bg #FFFFFF |
| Focus | border-color #00101A, box-shadow 0 0 0 3px rgba(0,16,26,0.1) |
| Error | border-color #CF1322, helper text red |
| Disabled | background #EEEEEE, color #999999 |

---

### Danh hiệu Field

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID (container)** | `I520:11647;1688:10448` | - |
| **Node ID (combobox button)** | `I520:11647;1688:10437` | - |
| **Node ID (label)** | `I520:11647;1688:10436` | - |
| type | FRAME (row + helper) | - |
| width | 672px | `width: 100%` |
| height | ~56px + 40px helper | `min-height: 96px` |
| display | flex | `display: flex; flex-direction: column; gap: 8px` |
| inner row | label + combobox | same layout as Recipient Field (B) |
| placeholder | "Dành tặng một danh hiệu cho đồng đội" | `placeholder` |
| helper text | "Ví dụ: Người truyền động lực cho tôi. Danh hiệu sẽ hiển thị làm tiêu đề Kudos của bạn." | Montserrat 16/24/700, ls 0.5, color `var(--color-text-primary)` *(matches Helper D.1 since no distinct style token was captured for this text)* |
| combobox styles | same as Recipient Search B.2 | bg #FFFFFF, border 1px #998C5F, radius 8px, padding 16/24 |

**States** (same as Recipient B.2): Default, Focus, Error, Disabled. Additionally:
| State | Changes |
|-------|---------|
| Free-text allowed | caret visible; dropdown still shows suggestions below |
| Typing | debounce 250ms → `GET /api/titles?search=:q` → dropdown list |
| Over max (> 100 chars) | border-color #CF1322, helper becomes error variant |

---

### Format Toolbar (C)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;520:9877` | - |
| type | FRAME | - |
| height | 40px | `height: 40px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` (format group left, link right) |

### Toolbar Buttons (C.1–C.6)

| Property | Value |
|----------|-------|
| **Node IDs** | C.1 Bold `I520:11647;520:9881`, C.2 Italic `662:11119`, C.3 Strike `662:11213`, C.4 Number `662:10376`, C.5 Link `662:10507`, C.6 Quote `662:10647` |
| height | 40px |
| padding | 10px 16px |
| gap | 8px |
| display | flex, center, center |
| background | transparent (default) |
| border | 1px solid #998C5F |
| border-radius (first/C.1) | 8px 0 0 0 |
| border-radius (last/C.6) | 0 8px 0 0 |
| border-radius (middle) | 0 |
| icon | 24×24 |

**States (toolbar button):**
| State | Changes |
|-------|---------|
| Default | background transparent |
| Hover | background rgba(0,16,26,0.05) |
| Active / toggled on | background #FFEA9E, icon color #00101A |
| Focus | outline 2px solid #00101A, outline-offset -2px |

### Community Standards Link ("Tiêu chuẩn cộng đồng")

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;3053:11619` (child text `I520:11647;3053:11621`) | - |
| type | FRAME wrapping TEXT (acts as link/button) | - |
| height | 40px (matches toolbar) | `height: 40px` |
| padding | 10px 16px | `padding: 10px 16px` |
| background | transparent | `background: transparent` |
| font | Montserrat 16/24/700 | `font: 700 16px/24px 'Montserrat'` |
| color | `--color-link-accent` *(≈ #DFA72D, confirm with design)* | `color: var(--color-link-accent)` |
| text-decoration | none (underline on hover) | `text-decoration: none` |
| cursor | pointer | `cursor: pointer` |
| alignment | right-aligned within toolbar | `margin-left: auto` |

**States:**
| State | Changes |
|-------|---------|
| Default | color `--color-link-accent`, no underline |
| Hover | text-decoration: underline |
| Focus | outline 2px solid `--color-link-accent`, outline-offset 2px |
| Visited | same as default |

**Open question (tracked in spec.md):** destination (modal / in-app route / external URL) is not derivable from the Figma frame.

---

### Message Textarea (D)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;520:9886` | - |
| type | INSTANCE | - |
| align-self | stretch | `align-self: stretch` |
| height | 200px | `height: 200px` |
| min-height | 120px | `min-height: 120px` |
| padding | 16px 24px (left 24px observed) | `padding: 16px 24px` |
| display | flex | `display: flex` |
| align-items | flex-start | `align-items: flex-start` |
| background | #FFFFFF | `background-color: var(--color-bg-input)` |
| border | 1px solid #998C5F | `border: 1px solid var(--color-border)` |
| border-radius | 0 0 8px 8px | `border-radius: 0 0 var(--radius-sm) var(--radius-sm)` |
| placeholder | Montserrat 16/24/700, ls 0.15, #999999 | `color: var(--color-text-placeholder)` |
| text-align (placeholder) | center | `text-align: center` |

**States:**
| State | Changes |
|-------|---------|
| Default | border #998C5F |
| Focus | border-color #00101A |
| Error | border-color #CF1322 |
| Mention popup | popup below cursor, bg #FFFFFF, shadow-lg |

### Helper Text (D.1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;520:9887` | - |
| type | FRAME | - |
| width | 672px | `width: 100%` |
| height | 24px | `height: 24px` |
| gap | 4px | `gap: 4px` |
| font | Montserrat 16/24/700, ls 0.5 | — |
| color | #00101A | — |
| text | "Bạn có thể "@ + tên" để nhắc tới đồng nghiệp khác" | — |

---

### Hashtag Field (E)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;520:9890` | - |
| type | FRAME | - |
| width | 672px | `width: 100%` |
| height | 48px | `height: 48px` |
| gap | 16px | `gap: 16px` |
| display | flex | row, flex-start |

Child title (`E.1` = `I520:11647;520:9891`): width 108px, Montserrat 22/28/700, #00101A + required `*`.

### Tag Group (E.2)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;662:8595` | - |
| type | FRAME | - |
| width | 548px | `flex: 1 1 0` |
| height | 48px | `height: 48px` |
| gap | 8px | `gap: 8px` |
| display | flex, row, center |

### Hashtag Chip / Add-Hashtag Button

| Property | Value |
|----------|-------|
| height | 48px |
| padding | 4px 8px |
| gap | 8px |
| background | #FFFFFF |
| border | 1px solid #998C5F |
| border-radius | 8px |
| font | Montserrat 11/16/700, ls 0.5 |
| color | #999999 |

**States:**
| State | Changes |
|-------|---------|
| Default | bg #FFFFFF, border #998C5F |
| Hover | bg rgba(255,234,158,0.2) |
| Selected (chip with value) | bg #FFEA9E, color #00101A |
| Error (0 tags) | border-color #CF1322 |

---

### Image Uploader (F)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;520:9896` | - |
| type | FRAME | - |
| width | 672px | `width: 100%` |
| height | 80px | `height: 80px` |
| gap | 16px | `gap: 16px` |
| display | flex | row, flex-start, center |

### Image Thumbnail (F.2–F.4)

| Property | Value |
|----------|-------|
| **Node IDs** | F.2 `662:9197`, F.3 `662:9393`, F.4 `662:9439` |
| width × height | 80 × 80 |
| aspect-ratio | 1 / 1 |
| background | #FFFFFF |
| border | 1px solid #998C5F |
| border-radius | 18px |
| overflow | hidden (image fills) |
| remove icon | `MM_MEDIA_Close Tiny` (20×20) — white glyph on red circular background (`--color-error` #D4271D), positioned top-right, offset +4px outside the tile |

### Add Image Button (F.5)

| Property | Value |
|----------|-------|
| **Node ID** | `I520:11647;662:9132` |
| width | 98px |
| height | 48px |
| gap | 2px |
| display | flex, column, center |
| inner button padding | 4px 8px |
| inner button background | #FFFFFF |
| inner button border | 1px solid #998C5F |
| inner button border-radius | 8px |
| label | Montserrat 11/16/700, ls 0.5, #999999 |
| trailing icon | MM_MEDIA_Plus 24×24 |

**Behavior**: Hidden when 5 images already attached.

---

### Anonymous Checkbox (G)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;520:14099` | - |
| type | INSTANCE | - |
| width | 672px | `width: 100%` |
| height | 28px | `height: 28px` |
| gap | 16px | `gap: 16px` |
| display | flex | row, center |
| checkbox | 24×24, border 1px #999999, bg #FFFFFF, border-radius 4px | — |
| label font | Montserrat 22/28/700 | — |
| label color | #999999 | — |
| label text | "Gửi lời cám ơn và ghi nhận ẩn danh" | — |

**States:**
| State | Changes |
|-------|---------|
| Unchecked | border #999999, empty box |
| Checked | background #FFEA9E, check icon #00101A |
| Focus | outline 2px solid #00101A |

---

### Footer Actions (H)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;520:9905` | - |
| type | FRAME | - |
| width | 672px | `width: 100%` |
| height | 60px | `height: 60px` |
| gap | 24px | `gap: 24px` |
| display | flex | row, flex-start |

### Cancel Button "Hủy" (H.1)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;520:9906` | - |
| width | 146px | `width: auto` (hug) |
| height | 60px | `height: 60px` |
| padding | 16px 40px | `padding: 16px 40px` |
| gap | 8px | `gap: 8px` |
| display | flex | `display: flex; align-items: center` |
| background | rgba(255,234,158,0.10) | `background-color: var(--color-btn-secondary)` |
| border | 1px solid #998C5F | `border: 1px solid var(--color-border)` |
| border-radius | 4px | `border-radius: 4px` |
| font | Montserrat 16/24/700, ls 0.15 | — |
| color | #00101A | — |
| leading icon | MM_MEDIA_Close 24×24 | — |

**States:**
| State | Changes |
|-------|---------|
| Default | bg rgba(255,234,158,0.10), border #998C5F |
| Hover | bg rgba(255,234,158,0.20) |
| Active | bg rgba(255,234,158,0.30) |
| Focus | outline 2px solid #00101A, outline-offset 2px |
| Disabled | N/A (always enabled) |

### Submit Button "Gửi" (H.2)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | `I520:11647;520:9907` | - |
| width | 502px | `flex: 1 1 0` |
| height | 60px | `height: 60px` |
| padding | 16px | `padding: 16px` |
| gap | 8px | `gap: 8px` |
| display | flex | `display: flex; align-items: center; justify-content: center` |
| background | #FFEA9E | `background-color: var(--color-btn-primary)` |
| border | none | `border: none` |
| border-radius | 8px | `border-radius: 8px` |
| font | Montserrat 22/28/700 | `font: 700 22px/28px 'Montserrat'` |
| color | #00101A | `color: var(--color-text-primary)` |
| leading icon | MM_MEDIA_Send 24×24 | — |

**States:**
| State | Changes |
|-------|---------|
| Default | bg #FFEA9E |
| Hover | bg #FFD947 |
| Active | bg #F5C93B |
| Focus | outline 2px solid #00101A, outline-offset 2px |
| Disabled | bg #E5DDB2, color #999999, cursor not-allowed |
| Loading | replace icon with spinner, text stays |

---

## Component Hierarchy with Styles

```
Page (bg: #00101A)
├── Header (fixed, 1440×80, bg rgba(16,20,23,0.8), padding 12px 144px)
├── BackgroundCover (dim overlay, rgba(0,0,0,0.5))
└── Modal Card (752×auto, bg #FFF8E1, radius 24px, padding 40px, gap 32px, flex-col)
    ├── Title A (text 32/40, #00101A, center)
    ├── Recipient B (row, gap 16, h56)
    │   ├── Title B.1 (22/28 + red *)
    │   └── Search B.2 (flex1, h56, padding 16/24, border, radius 8)
    ├── Danh hiệu (col, gap 8)
    │   ├── Row (row, gap 16, h56)
    │   │   ├── Title (22/28 + red *)
    │   │   └── Combobox (flex1, h56, padding 16/24, border, radius 8)
    │   └── Helper (14/20, #00101A)
    ├── TextEditor Group
    │   ├── Toolbar C (row, h40, justify-space-between)
    │   │   ├── Format group (6 buttons, 40h, border, first rounded-tl last rounded-tr)
    │   │   └── CommunityStandardsLink (Montserrat 16/24/700 accent, margin-left:auto)
    │   └── Textarea D (stretch, h200, min-h 120, border, radius 0 0 8 8)
    ├── Helper D.1 (row, h24, text 16/24, ls 0.5)
    ├── Hashtag E (row, gap 16, h48)
    │   ├── Title E.1 (22/28 + *)
    │   └── TagGroup E.2 (row, gap 8, h48)
    │       └── [Chips + "+ Hashtag"] (h48, radius 8, border)
    ├── ImageUploader F (row, gap 16, h80)
    │   ├── Thumbnail × n (80×80, radius 18, border)
    │   └── AddImageButton F.5 (w98, h48)
    ├── Anonymous G (row, gap 16, h28)
    │   ├── Checkbox (24×24, radius 4, border)
    │   └── Label (22/28, #999999)
    └── Footer H (row, gap 24, h60)
        ├── CancelButton H.1 (w146, padding 16/40, radius 4, border, bg rgba(255,234,158,.1))
        └── SubmitButton H.2 (flex 1, radius 8, bg #FFEA9E, icon+text)
```

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 0 | 639px |
| Tablet | 640px | 1023px |
| Desktop | 1024px | ∞ |

### Responsive Changes

#### Mobile (< 640px)

| Component | Changes |
|-----------|---------|
| Modal | width: 100vw, height: 100vh, border-radius: 0, padding: 16px, gap: 16px |
| Title | font-size: 22px, line-height: 28px |
| Recipient B | flex-direction: column, align-items: stretch, gap: 8px |
| Title B.1 / E.1 | font-size: 16px, width: auto, align-self: flex-start |
| Textarea D | min-height: 160px |
| Image tile | 64×64 |
| Footer H | flex-direction: column-reverse, gap: 12px |
| CancelButton | width: 100%, padding: 12px 16px |
| SubmitButton | width: 100%, padding: 12px 16px, font-size: 16px |

#### Tablet (640px – 1023px)

| Component | Changes |
|-----------|---------|
| Modal | width: min(720px, calc(100vw - 32px)), padding: 32px |
| Title | font-size: 28px |

#### Desktop (≥ 1024px)

| Component | Changes |
|-----------|---------|
| Modal | width: 752px, padding: 40px (as designed) |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|-----------|------|-------|-------|
| MM_MEDIA_Down | 24×24 | #00101A | Recipient dropdown chevron |
| MM_MEDIA_Bold | 24×24 | #00101A | Toolbar bold |
| MM_MEDIA_Italic | 24×24 | #00101A | Toolbar italic |
| MM_MEDIA_Strike | 24×24 | #00101A | Toolbar strikethrough |
| MM_MEDIA_Number | 24×24 | #00101A | Toolbar numbered list |
| MM_MEDIA_Link | 24×24 | #00101A | Toolbar insert link |
| MM_MEDIA_Quote | 24×24 | #00101A | Toolbar quote |
| MM_MEDIA_Plus | 24×24 | #999999 | Add Image, Add Hashtag |
| MM_MEDIA_Close | 24×24 | #00101A | Cancel button leading icon |
| MM_MEDIA_Close Tiny | 20×20 | #FFFFFF on `--color-error` (#D4271D) circular background | Remove button on image thumbnails (top-right corner) |
| MM_MEDIA_Send | 24×24 | #00101A | Submit button |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Modal open | opacity, transform (translateY(-8px → 0)) | 200ms | ease-out | Open |
| Modal close | opacity, transform | 150ms | ease-in | Close |
| Backdrop | opacity | 200ms | ease-out | Open/Close |
| Submit button | background-color | 150ms | ease-in-out | Hover/Active |
| Input/Textarea | border-color, box-shadow | 150ms | ease-in-out | Focus |
| Toolbar button | background-color | 100ms | ease-in-out | Toggle |
| Chip add/remove | opacity, transform (scale .95 → 1) | 150ms | ease-out | Add/Remove |
| Image thumbnail | opacity | 150ms | ease-out | Upload complete |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|----------------------|-----------------|
| Modal Card | `520:11647` | `fixed inset-0 m-auto w-[752px] h-auto max-h-[90vh] bg-[#FFF8E1] rounded-3xl p-10 flex flex-col gap-8` | `<KudoModal />` |
| Modal Title | `I520:11647;520:9870` | `text-[32px] leading-10 font-bold text-center text-[#00101A]` | `<ModalTitle />` |
| Recipient Field | `I520:11647;520:9871` | `flex flex-row gap-4 items-center h-14 w-full` | `<RecipientField />` |
| Recipient Label (B.1) | `I520:11647;520:9872` | `w-[146px] text-[22px] leading-7 font-bold text-[#00101A] flex items-center gap-1 shrink-0` | `<FieldLabel required>Người nhận</FieldLabel>` |
| Recipient Search | `I520:11647;520:9873` | `flex-1 h-14 px-6 bg-white border border-[#998C5F] rounded-lg flex items-center justify-between` | `<SearchableDropdown />` |
| Danh hiệu Field | `I520:11647;1688:10448` | `flex flex-col gap-2 w-full` | `<TitleField />` |
| Danh hiệu Label | `I520:11647;1688:10436` | `text-[22px] leading-7 font-bold text-[#00101A] flex items-center gap-1 shrink-0` | `<FieldLabel required>Danh hiệu</FieldLabel>` |
| Danh hiệu Combobox | `I520:11647;1688:10437` | `flex-1 h-14 px-6 bg-white border border-[#998C5F] rounded-lg flex items-center justify-between` | `<TitleCombobox />` |
| Danh hiệu Helper | `I520:11647;1688:10447` | `text-base leading-6 font-bold tracking-[0.5px] text-[#00101A]` | `<FieldHelper />` |
| Format Toolbar | `I520:11647;520:9877` | `flex flex-row justify-between items-center h-10` | `<FormatToolbar />` |
| Community Standards Link | `I520:11647;3053:11619` | `ml-auto px-4 py-2.5 text-base font-bold text-[#DFA72D] hover:underline` | `<CommunityStandardsLink />` |
| Toolbar Button | `I520:11647;520:9881` (and siblings) | `h-10 px-4 py-2.5 flex items-center justify-center border border-[#998C5F] first:rounded-tl-lg last:rounded-tr-lg` | `<ToolbarButton />` |
| Message Textarea | `I520:11647;520:9886` | `w-full min-h-[120px] h-[200px] px-6 py-4 bg-white border border-[#998C5F] rounded-b-lg` | `<MessageEditor />` |
| Helper Text | `I520:11647;520:9887` | `w-full h-6 text-base leading-6 font-bold tracking-[0.5px] text-[#00101A]` | `<HelperText />` |
| Hashtag Field | `I520:11647;520:9890` | `flex flex-row gap-4 items-start h-12 w-full` | `<HashtagField />` |
| Hashtag Label (E.1) | `I520:11647;520:9891` | `w-[108px] text-[22px] leading-7 font-bold text-[#00101A] flex items-center gap-1 shrink-0` | `<FieldLabel required>Hashtag</FieldLabel>` |
| Tag Group | `I520:11647;662:8595` | `flex flex-row gap-2 items-center flex-1 h-12` | `<TagGroup />` |
| Hashtag Chip | (chip instances) | `h-12 px-2 py-1 bg-white border border-[#998C5F] rounded-lg text-[11px] font-bold text-[#999] tracking-[0.5px]` | `<HashtagChip />` |
| "Tối đa 5" counter | (inline small text inside Frame 541 / Frame 542) | `text-[11px] leading-4 font-bold tracking-[0.5px] text-[#999]` | `<MaxCount value={5} />` |
| Image Uploader | `I520:11647;520:9896` | `flex flex-row gap-4 items-center h-20 w-full` | `<ImageUploader />` |
| Image Label (F.1) | `I520:11647;520:9897` | `text-[22px] leading-7 font-bold text-[#00101A] shrink-0` | `<FieldLabel>Image</FieldLabel>` |
| Image Thumbnail | `I520:11647;662:9197` | `w-20 h-20 bg-white border border-[#998C5F] rounded-2xl overflow-hidden relative` | `<ImageThumbnail />` |
| Thumbnail Remove | `I520:11647;662:9197;662:9287` | `absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#D4271D] text-white flex items-center justify-center` | `<RemoveImageButton />` |
| Add Image Button | `I520:11647;662:9132` | `w-[98px] h-12 bg-white border border-[#998C5F] rounded-lg flex items-center justify-center gap-2 text-[11px] font-bold text-[#999]` | `<AddImageButton />` |
| Anonymous Checkbox | `I520:11647;520:14099` | `flex flex-row gap-4 items-center h-7 w-full` | `<AnonymousToggle />` |
| Footer Actions | `I520:11647;520:9905` | `flex flex-row gap-6 w-full h-[60px]` | `<ModalFooter />` |
| Cancel Button | `I520:11647;520:9906` | `h-[60px] px-10 py-4 bg-[#FFEA9E]/10 border border-[#998C5F] rounded flex items-center gap-2 text-base font-bold` | `<Button variant="secondary">` |
| Submit Button | `I520:11647;520:9907` | `flex-1 h-[60px] p-4 bg-[#FFEA9E] rounded-lg flex items-center justify-center gap-2 text-[22px] leading-7 font-bold text-[#00101A]` | `<Button variant="primary">` |

---

## Notes

- All colors should use Tailwind v4 `@theme` custom tokens referenced from `globals.css`.
- The modal appears on top of the Live Board; background cover uses `rgba(0,0,0,0.5)` (not captured in Figma node but required for modal UX).
- Primary font **Montserrat** must be loaded via `next/font` (Google Fonts). Weight 700 is the only weight currently used.
- **Noto Sans JP** is only used for the required-asterisk glyph; consider substituting with the Unicode `*` in Montserrat if JP font load cost is too high, then style with `color: var(--color-required)`.
- Icons **MUST** be imported as React components (no raw `<img>` or inline `<svg>`), per the project icon system.
- Ensure color contrast meets WCAG AA: cream modal on dark bg passes; placeholder #999 on white has 2.8:1 — supplement with label text above inputs for accessibility.
- The current Figma node does not show explicit focus/error states; defaults above are derived from the constitution (focus rings, error borders) and should be reviewed with design.
- Interactive elements MUST be keyboard-navigable. The modal MUST trap focus and restore focus on close per WAI-ARIA modal dialog spec.
- The **Danh hiệu** and **Community Standards link** are present in the Figma node tree but **not surfaced in `list_design_items`**, so token values (e.g. `--color-link-accent`) and behavior have been inferred from the rendered frame and may need design confirmation — see "Clarification Needed" in [spec.md](./spec.md).
