# Design Style: Sun* Kudos - Live Board

**Frame ID**: `2940:13431`
**Frame Name**: `Sun* Kudos - Live board`
**Figma Link**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C
**Extracted At**: 2026-04-13

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-primary | #00101A | 100% | Page background, gradient base |
| --color-bg-dark | #00070C | 100% | Dark container background (Spotlight) |
| --color-header-bg | #101417 | 80% | Header background (semi-transparent) |
| --color-accent-gold | #FFEA9E | 100% | Primary gold accent, stats numbers, active borders, hashtags |
| --color-accent-gold-10 | #FFEA9E | 10% | Secondary button normal state |
| --color-accent-gold-40 | #FFEA9E | 40% | Secondary button hover state |
| --color-card-bg | #FFF8E1 | 100% | Kudos card background (All Kudos) |
| --color-card-bg-light | #FFF3C6 | 100% | Light gold card variant |
| --color-text-white | #FFFFFF | 100% | Primary text on dark backgrounds |
| --color-text-muted | #999999 | 100% | Secondary/muted text, timestamps |
| --color-text-gold | #FFEA9E | 100% | Primary text emphasis, labels |
| --color-border-gold | #998C5F | 100% | Standard borders |
| --color-border-gold-bright | #FFEA9E | 100% | Active/highlight borders |
| --color-divider | #2E3940 | 100% | Section dividers, separator lines |
| --color-notification-red | #D4271D | 100% | Notification badge, hashtag background |
| --color-heart-active | #F17676 | 100% | Active heart/love state |
| --color-beige | #DBD1C1 | 100% | Warm beige accents |
| --color-btn-primary-hover | #FFF8E1 | 100% | Primary button hover |
| --color-gradient-kv | linear-gradient(25deg, #00101A 14.74%, rgba(0, 19, 32, 0.00) 47.8%) | - | Key visual overlay gradient |
| --color-gradient-fade-left | linear-gradient(270deg, #00101A 50%, rgba(255, 255, 255, 0.00) 100%) | - | Left fade overlay |
| --color-gradient-fade-right | linear-gradient(90deg, #00101A 50%, rgba(255, 255, 255, 0.00) 100%) | - | Right fade overlay |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing | Usage |
|------------|-------------|------|--------|-------------|----------------|-------|
| --text-display | Montserrat | 57px | 700 | 64px | -0.25px | Section titles: "HIGHLIGHT KUDOS", "ALL KUDOS", "SPOTLIGHT BOARD" |
| --text-hero-title | Montserrat | 36px | 700 | 44px | 0px | Hero title "Hệ thống ghi nhận và cảm ơn" |
| --text-spotlight-count | Montserrat | 36px | 700 | 44px | 0px | Spotlight "388 KUDOS" counter |
| --text-stat-number | Montserrat | 32px | 700 | 40px | 0px | Statistics numbers (25, etc.) |
| --text-section-subtitle | Montserrat | 24px | 700 | 32px | 0px | "Sun* Annual Awards 2025" subtitles |
| --text-stat-label | Montserrat | 22px | 700 | 28px | 0px | Sidebar stat labels, user names |
| --text-sidebar-title | Montserrat | 22px | 700 | 28px | 0px | "10 SUNNER NHẬN QUÀ MỚI NHẤT" |
| --text-kudos-content | Montserrat | 20px | 700 | 32px | 0px | Kudos message content text |
| --text-body | Montserrat | 16px | 700 | 24px | 0.15px | Nav links, body text, labels |
| --text-body-wide | Montserrat | 16px | 700 | 24px | 0.5px | Hashtags, timestamps, CTA labels |
| --text-small | Montserrat | 14px | 700 | 20px | 0.1px | Small labels, department info |
| --text-footer | Montserrat Alternates | 16px | 700 | 24px | 0% | Copyright text |
| --text-kudos-logo | SVN-Gotham | 139.78px | 400 | 34.95px | -13% | Large decorative "KUDOS" text in KV |
| --text-spotlight-name | Montserrat | 6.66px | 700 | 6.36px | 0.21px | Spotlight board user names (scaled) |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-page-x | 144px | Main content horizontal margin |
| --spacing-header-x | 144px | Header horizontal padding |
| --spacing-header-y | 12px | Header vertical padding |
| --spacing-section-gap | 120px | Gap between major page sections |
| --spacing-kv-pt | 96px | Top padding of content area |
| --spacing-kv-pb | 120px | Bottom padding of content area |
| --spacing-subsection-gap | 64px | Gap between subsections |
| --spacing-content-gap | 48px | Gap between content blocks |
| --spacing-card-gap | 40px | Gap between section header and content |
| --spacing-card-inner | 24px | Kudos card inner padding |
| --spacing-card-inner-x | 16px | Kudos card horizontal padding |
| --spacing-element-gap | 16px | Standard element gap |
| --spacing-sm | 10px | Small gap |
| --spacing-xs | 8px | Extra small gap |
| --spacing-xxs | 4px | Minimal gap |
| --spacing-sidebar-x | 40px | Sidebar horizontal padding |
| --spacing-footer-x | 90px | Footer horizontal padding |
| --spacing-footer-y | 40px | Footer vertical padding |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-card | 24px | Kudos card corners |
| --radius-btn | 8px | Button corners (Mở quà) |
| --radius-pill | 100px | Pill-shaped buttons, hashtags, badges |
| --radius-sm | 4px | Small elements, nav buttons |
| --border-gold-thin | 0.5px solid #FFEA9E | Thin gold border |
| --border-gold | 1px solid #998C5F | Standard gold border |
| --border-gold-active | 4px solid #FFEA9E | Active/highlight thick border |
| --border-avatar | 1.869px solid #FFF | Avatar white border ring |
| --border-bottom-gold | 1px solid #FFEA9E | Gold bottom border (active tab) |
| --border-top-divider | 1px solid #2E3940 | Footer top divider |

### Shadows / Effects

| Token Name | Value | Usage |
|------------|-------|-------|
| --text-shadow-glow | 0 0 1.3px #FFF | White text glow |
| --text-shadow-dark | 0 0.386px 1.543px #000 | Subtle dark text shadow |
| --text-shadow-hero | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | Hero text combined drop-shadow + gold glow |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 1440px | Desktop design width |
| height | 5862px | Full page height (scrolling) |
| background | #00101A | Dark blue-black |
| overflow-x | hidden | Clip horizontal overflow |

### Layout Structure (ASCII)

```
+=====================================================================+
|  Screen (1440px wide, bg: #00101A, scrollable)                       |
|                                                                      |
|  +--- Keyvisual (1440x512px, absolute, bg-image + gradient) ----+   |
|  |  BG: kv-background.png (full-bleed artwork)                   |   |
|  |  Cover: gradient(25deg, #00101A → transparent)                |   |
|  +---------------------------------------------------------------+   |
|                                                                      |
|  +--- Header (fixed, 1440x80px, bg: #101417/80%) ---------------+   |
|  |  [Logo]  [About SAA 2025] [Awards Info] [Sun* Kudos(active)]  |   |
|  |                          [Bell] [VN v] [Avatar]               |   |
|  +---------------------------------------------------------------+   |
|                                                                      |
|  +--- Bìa (Content wrapper, px:0, pt:96, pb:120, gap:120) ------+   |
|  |                                                               |   |
|  |  +--- Frame 532 (KV + Highlight, gap:64) ------------------+  |   |
|  |  |                                                          |  |   |
|  |  |  +--- A_KV Kudos (Hero section) ----------------------+  |  |   |
|  |  |  |  "Hệ thống ghi nhận và cảm ơn"                      |  |  |   |
|  |  |  |  [KUDOS logo - SVN-Gotham 139px]                     |  |  |   |
|  |  |  |  [kudos-logo.svg]                                    |  |  |   |
|  |  |  |                                                      |  |  |   |
|  |  |  |  A.1: [🖊 Hôm nay, bạn muốn gửi lời cảm ơn...]      |  |  |   |
|  |  |  |       (pill input, full-width, click=open dialog)    |  |  |   |
|  |  |  +------------------------------------------------------+  |  |   |
|  |  |                                                          |  |   |
|  |  |  +--- B_Highlight Section ----------------------------+  |  |   |
|  |  |  |  B.1: "Sun* Annual Awards 2025"                     |  |  |   |
|  |  |  |       "HIGHLIGHT KUDOS" (57px display)               |  |  |   |
|  |  |  |       [Hashtag ▼] [Phòng ban ▼] (filters)           |  |  |   |
|  |  |  |                                                      |  |  |   |
|  |  |  |  B.2: Carousel (5 cards, left/right arrows)          |  |  |   |
|  |  |  |  +----------------------------------------------+    |  |  |   |
|  |  |  |  | [◀] B.3: Highlight Kudo Card              [▶]|    |  |  |   |
|  |  |  |  |  [Avatar] Name ──→ [Avatar] Name              |    |  |  |   |
|  |  |  |  |  10:00 - 10/30/2025                           |    |  |  |   |
|  |  |  |  |  "Cảm ơn..." (3-line clamp)                   |    |  |  |   |
|  |  |  |  |  #Dedicated #Inspiring...                     |    |  |  |   |
|  |  |  |  |  ❤ 10  | 🔗 Copy Link                        |    |  |  |   |
|  |  |  |  +----------------------------------------------+    |  |  |   |
|  |  |  |                                                      |  |  |   |
|  |  |  |  B.5: [◀] 2/5 [▶] (pagination)                      |  |  |   |
|  |  |  +------------------------------------------------------+  |  |   |
|  |  +----------------------------------------------------------+  |   |
|  |                                                               |   |
|  |  +--- Spotlight Section (1440x791px) ----------------------+  |   |
|  |  |  B.6: "Sun* Annual Awards 2025"                          |  |   |
|  |  |       "SPOTLIGHT BOARD" (57px display)                    |  |   |
|  |  |                                                          |  |   |
|  |  |  B.7: Interactive word cloud / name diagram              |  |   |
|  |  |       B.7.1: "388 KUDOS" (count)                         |  |   |
|  |  |       B.7.2: Pan/Zoom control                            |  |   |
|  |  |       B.7.3: [🔍 Tìm kiếm] (search bar)                 |  |   |
|  |  +----------------------------------------------------------+  |   |
|  |                                                               |   |
|  |  +--- C_All Kudos (1440x3237px, gap:40) -------------------+  |   |
|  |  |  C.1: "Sun* Annual Awards 2025"                          |  |   |
|  |  |       "ALL KUDOS" (57px display)                          |  |   |
|  |  |                                                          |  |   |
|  |  |  +--- Main Content (2-column layout) ----------------+   |  |   |
|  |  |  |  LEFT: Kudos Feed         | RIGHT: Sidebar (D)     |   |  |   |
|  |  |  |                           |                        |   |  |   |
|  |  |  |  C.2: Kudos Cards List    | D.1: Stats Summary     |   |  |   |
|  |  |  |  +--------------------+   | Kudos received: 25     |   |  |   |
|  |  |  |  | C.3: Kudo Card     |   | Kudos sent: 25         |   |  |   |
|  |  |  |  | [Sender]──[Recv]   |   | Hearts received: 25    |   |  |   |
|  |  |  |  | Time               |   | ──────────             |   |  |   |
|  |  |  |  | Content (5 lines)  |   | Secret Box opened: 25  |   |  |   |
|  |  |  |  | [img][img][img]... |   | Secret Box unopened: 25|   |  |   |
|  |  |  |  | #tags              |   | [Mở quà] (CTA button)  |   |  |   |
|  |  |  |  | ❤ 10 | 🔗          |   |                        |   |  |   |
|  |  |  |  +--------------------+   | D.3: 10 SUNNER         |   |  |   |
|  |  |  |  | C.5: Kudo Card     |   |   NHẬN QUÀ MỚI NHẤT   |   |  |   |
|  |  |  |  | ...                |   | [Avatar] Name           |   |  |   |
|  |  |  |  +--------------------+   | [Avatar] Name           |   |  |   |
|  |  |  |  | C.6: Kudo Card     |   | ...                     |   |  |   |
|  |  |  |  | ...                |   |                        |   |  |   |
|  |  |  |  +--------------------+   |                        |   |  |   |
|  |  |  |  | C.7: Kudo Card     |   |                        |   |  |   |
|  |  |  |  | ...                |   |                        |   |  |   |
|  |  |  |  +--------------------+   |                        |   |  |   |
|  |  |  +----------------------------------------------------+   |  |   |
|  |  +----------------------------------------------------------+  |   |
|  |                                                               |   |
|  |  +--- Footer (1440px, px:90, py:40, border-top) -----------+  |   |
|  |  |  [Logo]  [About SAA] [Awards Info] [Kudos] [Tiêu chuẩn] |  |   |
|  |  |                "Bản quyền thuộc về Sun* © 2025"           |  |   |
|  |  +----------------------------------------------------------+  |   |
|  +---------------------------------------------------------------+   |
+=====================================================================+
```

---

## Component Style Details

### Header - Navigation Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13433 | - |
| width | 1440px | `width: 100%` |
| height | 80px | `height: 80px` |
| padding | 12px 144px | `padding: 12px 144px` |
| background | rgba(16, 20, 23, 0.8) | `background-color: rgba(16, 20, 23, 0.8)` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| gap | 238px | `gap: 238px` |
| position | fixed top | `position: fixed; top: 0; left: 0` |
| z-index | 50 | `z-index: 50` |

> **Note**: Same Header component as Homepage SAA. On this page, "Sun* Kudos" nav link is in the **selected state** (gold color, underline).

---

### A_KV Kudos - Hero Banner

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13437 | - |
| width | 1440px | `width: 100%` |
| height | 512px | `height: 512px` |
| position | relative | `position: relative` |

**Background Image (kv-background.png):**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2940:13432;2167:5141 | - |
| position | absolute | `position: absolute; inset: 0` |
| object-fit | cover | `object-fit: cover` |

**Asset**: `assets/kv-background.png`

**Cover Gradient Overlay:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2940:13432;1210:12612 | - |
| background | linear-gradient(25deg, #00101A 14.74%, rgba(0, 19, 32, 0.00) 47.8%) | same |

**Hero Title "Hệ thống ghi nhận và cảm ơn":**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 36px | `font-size: 36px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 44px | `line-height: 44px` |
| color | #FFFFFF | `color: white` |

**Decorative "KUDOS" Text:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13440 (adjacent logo SVG) | - |
| font-family | SVN-Gotham | `font-family: 'SVN-Gotham', sans-serif` |
| font-size | 139.78px | `font-size: 139.78px` |
| font-weight | 400 | `font-weight: 400` |
| color | #DBD1C1 | `color: #DBD1C1` |

**Asset**: `assets/kudos-logo.svg`

---

### A.1_Button ghi nhận - Kudos Input Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13449 | - |
| width | 100% | `width: 100%` |
| height | auto | `height: auto` |
| padding | 16px 24px | `padding: 16px 24px` |
| background | rgba(255, 234, 158, 0.1) | `background: rgba(255, 234, 158, 0.1)` |
| border | 0.5px solid #FFEA9E | `border: 0.5px solid #FFEA9E` |
| border-radius | 100px | `border-radius: 100px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 10px | `gap: 10px` |
| cursor | pointer | `cursor: pointer` |

**Pen Icon** (left): 24x24, SVG, color: #FFEA9E (Node ID: I2940:13449;186:2759)
**Search Icon** (right): 24x24, SVG, color: #FFEA9E (Node ID: I2940:13450;186:2759)
**Placeholder Text:**
| Property | Value | CSS |
|----------|-------|-----|
| content | "Hôm nay, bạn muốn gửi lời cảm ơn và ghi nhận đến ai?" | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| color | #999 | `color: #999` |

**States:**
| State | Changes |
|-------|---------|
| Default | bg: rgba(255,234,158,0.1), border: 0.5px solid #FFEA9E |
| Hover | bg: rgba(255,234,158,0.4) |
| Focus | border: 1px solid #FFEA9E, outline: 2px solid rgba(255,234,158,0.3), outline-offset: 2px |
| Click | Opens Send Kudos dialog |

---

### B.1_Header - Highlight Section Header

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13452 | - |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 16px | `gap: 16px` |

**Subtitle "Sun* Annual Awards 2025":**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 24px | `font-size: 24px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 32px | `line-height: 32px` |
| color | #FFEA9E | `color: #FFEA9E` |

**Title "HIGHLIGHT KUDOS":**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 57px | `font-size: 57px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 64px | `line-height: 64px` |
| letter-spacing | -0.25px | `letter-spacing: -0.25px` |
| color | #FFFFFF | `color: white` |
| text-shadow | 0 4px 4px rgba(0,0,0,0.25), 0 0 6px #FAE287 | `text-shadow: ...` |

---

### B.1.1 / B.1.2 - Dropdown Filter Buttons

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | 2940:13459 (Hashtag), 2940:13460 (Phòng ban) | - |
| padding | 8px 16px | `padding: 8px 16px` |
| background | transparent | `background: transparent` |
| border-radius | 4px | `border-radius: 4px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 8px | `gap: 8px` |
| cursor | pointer | `cursor: pointer` |

**Label Text:**
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 16px |
| font-weight | 700 |
| color | #FFFFFF |

**Chevron Down Icon**: 24x24, color: #FFFFFF

**States:**
| State | Changes |
|-------|---------|
| Default | transparent bg |
| Hover | bg: rgba(255,255,255,0.08) |
| Open | Opens respective dropdown list |

---

### B.3_KUDO Highlight - Highlight Kudos Card

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13465 | - |
| width | ~1100px | `width: 100%` (fill container) |
| background | transparent | `background: transparent` (inherits dark page bg #00101A) |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 16px | `gap: 16px` |

> **Note**: Highlight cards render on the dark page background (#00101A), giving them a dark appearance with white text. This is in contrast to the All Kudos cards which have an explicit cream (#FFF8E1) background.

**Sender/Receiver Row:**
| Property | Value | CSS |
|----------|-------|-----|
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | center | `align-items: center` |
| gap | 10px | `gap: 10px` |

**Avatar (Sender/Receiver):**
| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | B.3.1, B.3.5 | - |
| width | 64px | `width: 64px` |
| height | 64px | `height: 64px` |
| border-radius | 64px | `border-radius: 50%` |
| border | 1.869px solid #FFF | `border: 1.869px solid white` |
| cursor | pointer | `cursor: pointer` |

**User Info (Name + Badge):**
| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | B.3.2, B.3.6 | - |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 2px | `gap: 2px` |

**Name Text:**
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 22px |
| font-weight | 700 |
| line-height | 28px |
| color | #FFFFFF |

**Secondary Info (Star count + Department):**
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 14px |
| font-weight | 700 |
| line-height | 20px |
| letter-spacing | 0.1px |
| color | #999 |
| content | e.g., "1.000 * · CECV2" (star count · department) |

**Hero Badge (New Hero, Legend Hero, Rising Hero, Super Hero):**
| Property | Value |
|----------|-------|
| width | ~24px |
| height | auto |
| type | PNG image overlay on avatar |
| position | Adjacent to name or overlaying avatar corner |

**Arrow Icon (B.3.4):** Directional arrow between sender and receiver, non-interactive

---

### B.4_Nội dung - Kudos Content (Highlight Card)

**Timestamp (B.4.1):**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| letter-spacing | 0.5px | `letter-spacing: 0.5px` |
| color | #999 | `color: #999` |
| format | "HH:mm - MM/DD/YYYY" | - |

**Message Content (B.4.2):**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 20px | `font-size: 20px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 32px | `line-height: 32px` |
| color | #FFFFFF | `color: white` |
| overflow | hidden | `-webkit-line-clamp: 3` |

**Hashtags (B.4.3):**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| letter-spacing | 0.5px | `letter-spacing: 0.5px` |
| color | #FFFFFF | `color: white` (text on red pill) |
| background | #D4271D | `background-color: #D4271D` |
| padding | 4px 12px | `padding: 4px 12px` |
| border-radius | 100px | `border-radius: 100px` |
| max-display | 5 tags, 1 line, overflow "..." | - |

> **Note**: On the Highlight card (dark bg), hashtags appear as red pill badges with white text. On the All Kudos card (cream bg), hashtags use the same styling.

---

### B.2.1 / B.2.2 - Inline Carousel Arrows

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | 2940:13470 (back), 2940:13468 (forward) | - |
| width | 32px | `width: 32px` |
| height | 32px | `height: 32px` |
| border-radius | 4px | `border-radius: 4px` |
| position | absolute | `position: absolute; top: 50%; transform: translateY(-50%)` |
| left (back) | 0 | `left: 0` |
| right (forward) | 0 | `right: 0` |
| background | transparent | `background: transparent` |
| cursor | pointer | `cursor: pointer` |

> **Note**: B.2.1 and B.2.2 are positioned on the left/right edges of the carousel viewport. They share the same visual states as B.5 pagination buttons (see below). They trigger the same carousel slide action.

---

### B.5_Slide - Carousel Pagination

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13471 | - |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 16px | `gap: 16px` |

**Navigation Buttons (B.5.1, B.5.3):**
| Property | Value | CSS |
|----------|-------|-----|
| width | 32px | `width: 32px` |
| height | 32px | `height: 32px` |
| border-radius | 4px | `border-radius: 4px` |
| cursor | pointer | `cursor: pointer` |

**Navigation Button States:**
| State | Changes | CSS |
|-------|---------|-----|
| Default | icon: #FFFFFF, bg: transparent | `color: white` |
| Hover | bg: rgba(255,255,255,0.08) | `background: rgba(255,255,255,0.08)` |
| Disabled | opacity: 0.3, cursor: not-allowed | `opacity: 0.3; cursor: not-allowed; pointer-events: none` |
| Focus | outline: 2px solid rgba(255,255,255,0.5) | `outline: 2px solid rgba(255,255,255,0.5); outline-offset: 2px` |

> **Note**: Back button (B.5.1/B.2.1) is disabled on card 1. Forward button (B.5.3/B.2.2) is disabled on card 5 (last). Same disabled visual applies to both the pagination controls (B.5) and the inline carousel arrows (B.2.1, B.2.2).

**Page Counter (B.5.2):**
| Property | Value |
|----------|-------|
| content | "2/5" |
| font-family | Montserrat |
| font-size | 16px |
| color | #FFFFFF |

---

### B.7_Spotlight - Spotlight Board

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:14174 | - |
| width | 1440px | `width: 100%` |
| height | 791px | `height: 791px` |
| background | var(--Details-Container-2, #00070C) | `background: #00070C` |
| position | relative | `position: relative` |
| overflow | hidden | `overflow: hidden` |

**"388 KUDOS" Counter (B.7.1):**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 36px | `font-size: 36px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 44px | `line-height: 44px` |
| color | #FFEA9E | `color: #FFEA9E` |

**Search Input (B.7.3):**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:14833 | - |
| padding | 8px 16px | `padding: 8px 16px` |
| border-radius | 4px | `border-radius: 4px` |
| background | transparent | `background: transparent` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |

**Search Input States:**
| State | Changes |
|-------|---------|
| Default | border: 1px solid #998C5F |
| Focus | border: 1px solid #FFEA9E, outline: none |
| Placeholder | color: #999, text: "Tìm kiếm" |

**Dark Image Overlay** (background behind names):
| Property | Value |
|----------|-------|
| background | linear-gradient(0deg, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.70) 100%), url(...) lightgray 50% / cover no-repeat |

> **Note**: The Spotlight Board uses a dark tinted background image with 70% black overlay, ensuring name text remains readable.

**Spotlight Names (word cloud):**
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 6.66px - 11.34px (varies by prominence) |
| font-weight | 700 |
| color | #FFFFFF |
| layout | Scattered word cloud / interactive diagram |

**Fade Overlays:**
| Property | Value |
|----------|-------|
| left-fade | linear-gradient(270deg, #00101A 50%, transparent 100%) |
| right-fade | linear-gradient(90deg, #00101A 50%, transparent 100%) |

---

### C.3_KUDO Post - All Kudos Card

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3127:21871 | - |
| width | ~600px | fill container |
| padding | 24px 16px 24px 24px | `padding: 24px 16px 24px 24px` |
| background | #FFF8E1 | `background-color: #FFF8E1` |
| border-radius | 24px | `border-radius: 24px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 16px | `gap: 16px` |

> **Note**: All Kudos cards use a **cream/light gold background** (#FFF8E1) with dark text, in contrast to the Highlight cards which have a dark background with white text.

**Sender Info (C.3.1):**
| Property | Value |
|----------|-------|
| Avatar | 48x48px, circular, border: 1.869px solid #FFF, with hero badge overlay |
| Name | Montserrat 22px/28px w700, color: #00101A |
| Star count | Montserrat 14px/20px w700, color: #998C5F, format: "1.000 *" |
| Department | Montserrat 14px/20px w700, color: #999, separated by " · " |
| Hero badge | PNG overlay adjacent to star count (see assets-map.md) |

**Receiver Info (C.3.3):** Same structure as sender

**Sent Icon (C.3.2):** Small arrow SVG icon between sender and receiver, color: #FFEA9E

**Timestamp (C.3.4):**
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 16px |
| font-weight | 700 |
| letter-spacing | 0.5px |
| color | #999 |
| format | "HH:mm - MM/DD/YYYY" |

**Message Content (C.3.5):**
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 20px |
| font-weight | 700 |
| line-height | 32px |
| color | #00101A |
| max-lines | 5 (with "..." overflow, `-webkit-line-clamp: 5`) |

**Attached Images (C.3.6):**
| Property | Value | CSS |
|----------|-------|-----|
| display | flex | `display: flex` |
| gap | 8px | `gap: 8px` |
| max-count | 5 images | - |
| thumbnail-width | 80px | `width: 80px` |
| thumbnail-height | 80px | `height: 80px` |
| object-fit | cover | `object-fit: cover` |
| border-radius | 8px | `border-radius: 8px` |
| cursor | pointer | `cursor: pointer` |

**Image Thumbnail States:**
| State | Changes |
|-------|---------|
| Default | border: none |
| Hover | opacity: 0.85, outline: 2px solid #FFEA9E |
| Click | Opens fullscreen image viewer |

**Hashtags (C.3.7):** Same styling as B.4.3

**Action Bar (C.4):**
| Property | Value | CSS |
|----------|-------|-----|
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |

**Heart Button (C.4.1):**
| Property | Value | CSS |
|----------|-------|-----|
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 4px | `gap: 4px` |
| padding | 4px 8px | `padding: 4px 8px` |
| border-radius | 4px | `border-radius: 4px` |
| cursor | pointer | `cursor: pointer` |

**Heart Button States:**
| State | Icon Color | Count Color | Background |
|-------|-----------|-------------|------------|
| Inactive (not liked) | #999 | #999 | transparent |
| Active (liked) | #F17676 | #F17676 | transparent |
| Hover (inactive) | #F17676 at 50% | #999 | rgba(241,118,118,0.08) |
| Focus | #999 | #999 | outline: 2px solid rgba(241,118,118,0.5) |

**Heart Count Text:**
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 16px |
| font-weight | 700 |

**Copy Link Button (C.4.2):**
| Property | Value | CSS |
|----------|-------|-----|
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 4px | `gap: 4px` |
| padding | 4px 8px | `padding: 4px 8px` |
| border-radius | 4px | `border-radius: 4px` |
| cursor | pointer | `cursor: pointer` |
| icon | Link SVG, 24x24 | - |
| label | "Copy Link" | - |

**Copy Link States:**
| State | Changes |
|-------|---------|
| Default | icon: #999, text: #999, bg: transparent |
| Hover | bg: rgba(255,255,255,0.08), text: #FFEA9E |
| Focus | outline: 2px solid rgba(255,234,158,0.5) |
| After click | Toast appears: "Link copied — ready to share!" (2s auto-dismiss) |

---

### D_Thống menu phải - Right Sidebar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13488 | - |
| width | ~345px | fill remaining space |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 32px | `gap: 32px` |

---

### D.1_Thống kê - Statistics Summary

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13489 | - |
| padding | 24px | `padding: 24px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 16px | `gap: 16px` |

**Stat Row:**
| Property | Value | CSS |
|----------|-------|-----|
| display | flex | `display: flex` |
| justify-content | space-between | `justify-content: space-between` |
| align-items | center | `align-items: center` |

**Stat Label:**
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 22px |
| font-weight | 700 |
| line-height | 28px |
| color | #FFFFFF |

**Stat Value:**
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 32px |
| font-weight | 700 |
| line-height | 40px |
| color | #FFEA9E |

**Divider (D.1.5):**
| Property | Value |
|----------|-------|
| width | 100% |
| height | 1px |
| background | #2E3940 |

---

### D.1.8_Button mở quà - Open Gift Button

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13497 | - |
| padding | 12px 24px | `padding: 12px 24px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 8px | `gap: 8px` |
| cursor | pointer | `cursor: pointer` |

**Text:**
| Property | Value |
|----------|-------|
| content | "Mở quà" |
| font-family | Montserrat |
| font-size | 16px |
| font-weight | 700 |
| color | #00101A |

**Icon**: Gift/Open Gift SVG, 24x24

**States:**
| State | Changes |
|-------|---------|
| Normal | bg: #FFEA9E |
| Hover | bg: #FFF8E1, box-shadow: 0 4px 12px rgba(255,234,158,0.3) |
| Active | bg: #F5E08E, transform: scale(0.98) |
| Focus | outline: 2px solid #FFEA9E, outline-offset: 2px |
| Disabled | bg: #999, cursor: not-allowed, opacity: 0.5 |
| Click | Opens Secret Box dialog (linked frame: 1466:7676) |

---

### D.3_10 SUNNER nhận quà - Gift Recipients List

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13510 | - |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 16px | `gap: 16px` |

**Title (D.3.1):**
| Property | Value |
|----------|-------|
| font-family | Montserrat |
| font-size | 22px |
| font-weight | 700 |
| line-height | 28px |
| color | #FFFFFF |

**Sunner Item (D.3.2-D.3.6):**
| Property | Value |
|----------|-------|
| Avatar | 48x48px, circular |
| Name | Montserrat 22px/28px w700, white |
| Description | Montserrat 16px/24px w700, #999 |
| click | Navigate to user profile |

---

### Footer - Page Footer

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2940:13522 | - |
| width | 1440px | `width: 100%` |
| padding | 40px 90px | `padding: 40px 90px` |
| border-top | 1px solid #2E3940 | `border-top: 1px solid #2E3940` |
| display | flex | `display: flex` |

> **Note**: Same Footer component as Homepage SAA.

---

## Component Hierarchy with Styles

```
Screen (bg: #00101A, 1440x5862px)
├── Keyvisual (1440x512px, absolute, bg-image + gradient overlay)
├── Header (fixed, 1440x80px, bg: rgba(16,20,23,0.8), px: 144px)
│   ├── Logo + Nav Links (flex, row, gap: 64px)
│   │   ├── Logo (64x60px, cursor: pointer)
│   │   ├── "About SAA 2025" (normal state)
│   │   ├── "Awards Information" (normal state)
│   │   └── "Sun* Kudos" (selected state, gold + underline)
│   └── Actions (flex, row, gap: 16px)
│       ├── Notification Bell (40x40px, red badge dot)
│       ├── Language Selector "VN" (flex, gap: 4px)
│       └── User Avatar (40x40px, circular)
│
├── Bìa (flex, column, gap: 120px, pt: 96px, pb: 120px)
│   ├── Frame 532 (flex, column, gap: 64px)
│   │   ├── A_KV Kudos (hero content)
│   │   │   ├── Title "Hệ thống ghi nhận và cảm ơn" (36px, white)
│   │   │   ├── "KUDOS" (SVN-Gotham 139px, #DBD1C1)
│   │   │   ├── kudos-logo.svg
│   │   │   └── A.1 Input Bar (pill, gold border, bg: gold/10%)
│   │   │
│   │   └── B_Highlight (flex, column)
│   │       ├── B.1 Header ("HIGHLIGHT KUDOS" 57px, filters)
│   │       │   ├── B.1.1 Hashtag Dropdown
│   │       │   └── B.1.2 Phòng ban Dropdown
│   │       ├── B.2 Carousel (5 highlight cards)
│   │       │   ├── B.2.1 Back Button (32x32px)
│   │       │   ├── B.2.3 Highlight Cards
│   │       │   │   └── B.3 Card (sender→receiver, content, hashtags, actions)
│   │       │   └── B.2.2 Forward Button (32x32px)
│   │       └── B.5 Pagination ([◀] 2/5 [▶])
│   │
│   ├── Spotlight Section (1440x791px)
│   │   ├── B.6 Header ("SPOTLIGHT BOARD" 57px)
│   │   └── B.7 Interactive Board (bg: #00070C)
│   │       ├── B.7.1 "388 KUDOS" (36px, gold)
│   │       ├── B.7.2 Pan/Zoom toggle
│   │       ├── B.7.3 Search input
│   │       └── Word cloud (scattered names, variable sizes)
│   │
│   ├── C_All Kudos (flex, column, gap: 40px)
│   │   ├── C.1 Header ("ALL KUDOS" 57px)
│   │   └── 2-Column Layout
│   │       ├── LEFT: Kudos Feed
│   │       │   ├── C.3 Kudo Card (bg: #FFF8E1, r: 24px)
│   │       │   ├── C.5 Kudo Card
│   │       │   ├── C.6 Kudo Card
│   │       │   └── C.7 Kudo Card
│   │       └── RIGHT: Sidebar (D)
│   │           ├── D.1 Stats (kudos/hearts/secret box counts)
│   │           │   └── D.1.8 "Mở quà" Button (gold)
│   │           └── D.3 "10 SUNNER NHẬN QUÀ MỚI NHẤT"
│   │
│   └── Footer (px: 90px, py: 40px, border-top: #2E3940)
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
| Container | padding-x: 16px (from 144px) |
| Header | hamburger menu, compact nav |
| Highlight Card | stack sender/receiver vertically |
| Carousel | touch swipe enabled |
| Spotlight Board | hidden or simplified view |
| All Kudos | single column, sidebar moves below feed |
| Stats sidebar | full-width block above or below feed |
| Display titles | 36px (from 57px) |
| Avatar sizes | 40px (from 64px) |

#### Tablet (640px - 1023px)

| Component | Changes |
|-----------|---------|
| Container | padding-x: 40px |
| All Kudos | single column, sidebar moves below feed |
| Display titles | 48px (from 57px) |
| Spotlight Board | reduced height |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| Container | max-width: 1440px, padding-x: 144px |
| All Kudos | 2-column layout (feed + sidebar) |
| Spotlight Board | full interactive experience |

---

## Icon Specifications

| Icon Name | Size | Color | Usage |
|-----------|------|-------|-------|
| icon-pen | 24x24 | #FFEA9E | Input bar left icon |
| icon-search-input | 24x24 | #FFEA9E | Input bar right icon |
| icon-search | 24x24 | #FFFFFF | Spotlight search input icon |
| icon-chevron-down | 24x24 | #FFFFFF | Dropdown filters |
| icon-chevron-left | 32x32 | #FFFFFF | Carousel back |
| icon-chevron-right | 32x32 | #FFFFFF | Carousel forward |
| icon-heart | 24x24 | #999 / #F17676 | Like button (inactive/active) |
| icon-link | 24x24 | #999 | Copy link button |
| icon-send | 24x24 | #FFEA9E | Sent indicator (sender→receiver) |
| icon-gift | 24x24 | #00101A | "Mở quà" button icon |
| icon-pan-zoom | 24x24 | #FFFFFF | Spotlight board control |
| icon-notification | 24x24 | #FFFFFF | Header bell |
| badge-dot | 16x16 | #D4271D | Notification badge |

---

## Toast Notification

| Property | Value | CSS |
|----------|-------|-----|
| position | fixed, bottom-center | `position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%)` |
| padding | 12px 24px | `padding: 12px 24px` |
| background | #00101A | `background-color: #00101A` |
| border | 1px solid #998C5F | `border: 1px solid #998C5F` |
| border-radius | 8px | `border-radius: 8px` |
| color | #FFFFFF | `color: white` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 14px | `font-size: 14px` |
| font-weight | 700 | `font-weight: 700` |
| z-index | 100 | `z-index: 100` |
| auto-dismiss | 2 seconds | - |
| enter | opacity 0→1, translateY(8px→0) | `transition: opacity 200ms ease-out, transform 200ms ease-out` |
| exit | opacity 1→0 | `transition: opacity 150ms ease-in` |

> **Note**: Toast is used for "Link copied — ready to share!" confirmation. Same component can be reused for other notifications.

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Input Bar | background, border-color | 150ms | ease-in-out | Hover |
| Dropdown Buttons | background | 150ms | ease-in-out | Hover |
| Carousel | transform (translateX) | 300ms | ease-out | Arrow click |
| Heart Button | color, scale | 200ms | ease-out | Click |
| Copy Link | opacity | 150ms | ease-in-out | Click (toast) |
| "Mở quà" Button | background-color | 150ms | ease-in-out | Hover |
| Avatar | ring-color | 150ms | ease-in-out | Hover |
| Spotlight Board | transform | - | - | Pan/Zoom |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind / CSS Class | React Component |
|----------------|---------------|---------------------|-----------------|
| Page Container | 2940:13431 | `bg-[#00101A] min-h-screen` | `<LiveBoardPage />` |
| Header | 2940:13433 | `fixed top-0 z-50 backdrop-blur` | `<Header />` (shared) |
| KV Hero | 2940:13437 | `relative w-full h-[512px]` | `<KudosHero />` |
| Input Bar | 2940:13449 | `rounded-full border border-gold/50 bg-gold/10` | `<KudosInputBar />` |
| Highlight Section | 2940:13451 | `flex flex-col gap-16` | `<HighlightKudos />` |
| Highlight Card | 2940:13465 | `flex flex-col gap-4` | `<HighlightKudoCard />` |
| Carousel | 2940:13461 | `relative overflow-hidden` | `<KudosCarousel />` |
| Pagination | 2940:13471 | `flex items-center gap-4` | `<CarouselPagination />` |
| Spotlight Board | 2940:14174 | `bg-[#00070C] relative overflow-hidden` | `<SpotlightBoard />` |
| All Kudos Section | 2940:13475 | `flex flex-col gap-10` | `<AllKudos />` |
| Kudos Card | 3127:21871 | `bg-[#FFF8E1] rounded-3xl p-6` | `<KudoCard />` |
| Right Sidebar | 2940:13488 | `flex flex-col gap-8` | `<KudosSidebar />` |
| Stats Summary | 2940:13489 | `flex flex-col gap-4 p-6` | `<StatsPanel />` |
| Gift Button | 2940:13497 | `bg-gold rounded-lg px-6 py-3` | `<OpenGiftButton />` |
| Gift Recipients | 2940:13510 | `flex flex-col gap-4` | `<GiftRecipientsList />` |
| Footer | 2940:13522 | `border-t border-divider px-[90px] py-10` | `<Footer />` (shared) |

---

## Notes

- All colors should use CSS custom properties for theming support
- The page shares the same Header and Footer components as the Homepage SAA
- The Spotlight Board is a highly interactive component (word cloud / diagram) that requires specialized rendering (consider canvas or SVG)
- Font loading: Montserrat, Montserrat Alternates via `next/font`, SVN-Gotham as custom local font
- Ensure color contrast meets WCAG AA (4.5:1 for normal text) - the gold-on-dark and cream-on-dark combinations should be validated
- All icons **MUST BE** in **Icon Component** instead of svg files or img tags
- The Highlight Kudos cards use a dark background with light text, while All Kudos cards use cream background (#FFF8E1) with dark text
- Hero badges (New Hero, Legend Hero, Rising Hero, Super Hero) are PNG images that overlay on user avatars
