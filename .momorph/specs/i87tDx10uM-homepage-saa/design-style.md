# Design Style: Homepage SAA

**Frame ID**: `2167:9026`
**Frame Name**: `Homepage SAA`
**Figma Link**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C
**Extracted At**: 2026-04-10

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-primary | #00101A | 100% | Page background, gradient base |
| --color-header-bg | #0B0F12 | 80% | Header background (semi-transparent) |
| --color-accent-gold | #FFEA9E | 100% | CTA button fill, digit box border, widget bg, gold accents |
| --color-accent-gold-hover | #FFF0B8 | 100% | Gold button hover state |
| --color-accent-gold-active | #F5E08E | 100% | Gold button active/pressed state |
| --color-text-white | #FFFFFF | 100% | Primary text, headings, labels |
| --color-text-white-70 | #FFFFFF | 70% | Secondary text, descriptions |
| --color-text-white-50 | #FFFFFF | 50% | Tertiary text, captions, subtle labels |
| --color-text-dark | #00101A | 100% | Text on gold buttons |
| --color-divider | #2E3940 | 100% | Footer top border, section dividers |
| --color-card-bg | #0A1218 | 100% | Award card background |
| --color-card-border | #FFEA9E | 30% | Award card border (subtle gold) |
| --color-gradient-overlay-start | #00101A | 100% | Cover gradient start |
| --color-gradient-overlay-end | #001320 | 0% | Cover gradient end (transparent) |
| --color-btn-outline-border | #FFFFFF | 50% | Outline button border |
| --color-notification-dot | #EF4444 | 100% | Notification badge dot |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing | Usage |
|------------|-------------|------|--------|-------------|----------------|-------|
| --text-nav-link | Montserrat | 16px | 600 | 24px | 0.15px | Header nav links |
| --text-nav-link-selected | Montserrat | 16px | 700 | 24px | 0.15px | Active nav link (gold) |
| --text-countdown-digit | Digital Numbers | 49px | 400 | auto | 0% | Countdown digit numbers |
| --text-countdown-label | Montserrat | 20px | 700 | 28px | 0px | DAYS / HOURS / MINUTES labels |
| --text-coming-soon | Montserrat | 20px | 700 | 28px | 0px | "Coming soon" subtitle |
| --text-event-label | Montserrat | 16px | 500 | 24px | 0px | Event info labels ("Thoi gian:", "Dia diem:") |
| --text-event-value | Montserrat | 16px | 700 | 24px | 0px | Event info values ("18h30", venue) |
| --text-event-note | Montserrat | 14px | 400 | 20px | 0px | Livestream note text |
| --text-cta-button | Montserrat | 16px | 700 | 24px | 0.5px | CTA button text |
| --text-section-caption | Montserrat | 16px | 600 | 24px | 2px | "Sun* annual awards 2025" caption |
| --text-section-title | Montserrat | 40px | 700 | 52px | 0px | "He thong giai thuong" heading |
| --text-section-desc | Montserrat | 16px | 400 | 28px | 0px | Section description text |
| --text-card-title | Montserrat | 20px | 700 | 28px | 0px | Award card title |
| --text-card-desc | Montserrat | 14px | 400 | 22px | 0px | Award card description (2-line clamp) |
| --text-card-link | Montserrat | 14px | 600 | 20px | 0px | "Chi tiết" link text |
| --text-kudos-label | Montserrat | 16px | 600 | 24px | 2px | "Phong trao ghi nhan" label |
| --text-kudos-title | Montserrat | 40px | 700 | 52px | 0px | "Sun* Kudos" title |
| --text-kudos-desc | Montserrat | 16px | 400 | 28px | 0px | Kudos description paragraph |
| --text-body-content | Montserrat | 16px | 400 | 28px | 0px | Root Further body paragraphs |
| --text-footer | Montserrat Alternates | 16px | 700 | 24px | 0px | Copyright text |
| --text-footer-link | Montserrat | 14px | 600 | 20px | 0px | Footer nav links |
| --text-lang-label | Montserrat | 16px | 700 | 24px | 0.15px | Language selector "VN" |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-page-x | 144px | Main content horizontal padding |
| --spacing-header-x | 144px | Header horizontal padding |
| --spacing-header-y | 12px | Header vertical padding |
| --spacing-hero-content-gap | 40px | Gap between countdown and event info |
| --spacing-cta-gap | 16px | Gap between CTA buttons |
| --spacing-section-gap | 120px | Gap between major page sections |
| --spacing-countdown-unit-gap | 32px | Gap between countdown units (days/hours/min) |
| --spacing-digit-gap | 12px | Gap between two digit boxes in a unit |
| --spacing-digit-to-label | 12px | Gap between digit boxes and label text |
| --spacing-card-grid-gap | 24px | Gap between award cards in grid |
| --spacing-card-inner-y | 20px | Card content vertical padding |
| --spacing-card-inner-x | 16px | Card content horizontal padding |
| --spacing-kudos-x | 80px | Kudos section horizontal padding |
| --spacing-kudos-y | 60px | Kudos section vertical padding |
| --spacing-footer-x | 144px | Footer horizontal padding |
| --spacing-footer-y | 40px | Footer vertical padding |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-btn | 8px | CTA buttons |
| --radius-digit-box | 8px | Countdown digit box corners |
| --radius-card | 12px | Award card corners |
| --radius-card-image | 8px | Award card image corners |
| --radius-widget | 32px | Widget button pill shape |
| --radius-lang-btn | 4px | Language selector button |
| --border-digit-box | 0.75px solid #FFEA9E | Digit box border (gold) |
| --border-card | 1px solid rgba(255,234,158,0.3) | Card border (subtle gold) |
| --border-footer | 1px solid #2E3940 | Footer top divider |
| --border-outline-btn | 1px solid rgba(255,255,255,0.5) | Outline button border |

### Shadows / Effects

| Token Name | Value | Usage |
|------------|-------|-------|
| --blur-digit-box | blur(16px) | Digit box backdrop blur (glassmorphism) |
| --blur-header | blur(8px) | Header backdrop blur |
| --shadow-card-glow | 0 0 40px rgba(255,234,158,0.15) | Award card image glow effect |
| --shadow-btn-hover | 0 4px 12px rgba(255,234,158,0.3) | Gold button hover shadow |
| --shadow-widget | 0 4px 16px rgba(255,234,158,0.4) | Widget button shadow |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 1440px | Desktop design width |
| height | auto (scrolling) | Long scrolling page |
| background | #00101A | Dark blue-black |
| overflow-x | hidden | Clip horizontal overflow |

### Layout Structure (ASCII)

```
+=====================================================================+
|  Screen (1440px wide, long scroll, bg: #00101A)                      |
|                                                                      |
|  +--- A1_Header (fixed top, z:50, h:80px) ----------------------+   |
|  |  [Logo]  [About SAA 2025] [Awards Info] [Sun* Kudos]         |   |
|  |                          [Bell] [VN v] [Avatar]               |   |
|  +---------------------------------------------------------------+   |
|                                                                      |
|  +--- 3.5_Keyvisual (Hero Section, full-width) -----------------+   |
|  |  BG: hero-bg.png (full-bleed artwork)                         |   |
|  |  Overlay: Cover gradient (18deg, bottom-dark to top-clear)    |   |
|  |                                                               |   |
|  |  +--- Bia (content layer, px:144) --------------------------+ |   |
|  |  |                                                          | |   |
|  |  |  [ROOT FURTHER Logo] (root-text.png + further-text.png)  | |   |
|  |  |                                                          | |   |
|  |  |  +--- B1_Countdown time ---+                             | |   |
|  |  |  |  "Coming soon"          |                             | |   |
|  |  |  |  [DD] [DD]  [HH] [HH]  [MM] [MM]                    | |   |
|  |  |  |   DAYS       HOURS      MINUTES                      | |   |
|  |  |  +--------------------------+                             | |   |
|  |  |                                                          | |   |
|  |  |  +--- B2_Event Info -------+                             | |   |
|  |  |  |  Thoi gian: 18h30       |                             | |   |
|  |  |  |  Dia diem: Nha hat...   |                             | |   |
|  |  |  |  Tuong thuat truc tiep..|                             | |   |
|  |  |  +--------------------------+                             | |   |
|  |  |                                                          | |   |
|  |  |  +--- B3_CTA ----+----+                                 | |   |
|  |  |  | ABOUT AWARDS  | ABOUT KUDOS |                        | |   |
|  |  |  +----(gold fill)-+---(outline)--+                       | |   |
|  |  +----------------------------------------------------------+ |   |
|  +---------------------------------------------------------------+   |
|                                                                      |
|  +--- Frame 486 (Root Further Content, px:144) -----------------+   |
|  |  [ROOT]  [FURTHER]  (large typography images)                 |   |
|  |                                                               |   |
|  |  B4_content: Multi-paragraph description text                 |   |
|  +---------------------------------------------------------------+   |
|                                                                      |
|  +--- He thong giai thuong (Awards Section, px:144) ------------+   |
|  |  C1: "Sun* annual awards 2025"                                |   |
|  |      "He thong giai thuong"                                   |   |
|  |      ------- (gold divider) -------                           |   |
|  |      Description text                                         |   |
|  |                                                               |   |
|  |  C2: Award Grid (3 columns)                                   |   |
|  |  +----------+  +----------+  +----------+                     |   |
|  |  | Top      |  | Top      |  | Top Proj |                     |   |
|  |  | Talent   |  | Project  |  | Leader   |                     |   |
|  |  +----------+  +----------+  +----------+                     |   |
|  |  +----------+  +----------+  +----------+                     |   |
|  |  | Best     |  | Signature|  | MVP      |                     |   |
|  |  | Manager  |  | Creator  |  |          |                     |   |
|  |  +----------+  +----------+  +----------+                     |   |
|  +---------------------------------------------------------------+   |
|                                                                      |
|  +--- D1_Sunkudos (Kudos Promo, full-width) --------------------+   |
|  |  BG: kudos-bg.png                                             |   |
|  |  Left: "Phong trao ghi nhan" / "Sun* Kudos" / desc / [CTA]   |   |
|  |  Right: Kudos logo illustration                               |   |
|  +---------------------------------------------------------------+   |
|                                                                      |
|  +--- 7_Footer (full-width, border-top) ------------------------+   |
|  |  [Logo]  [About SAA] [Awards Info] [Kudos] [Tieu chuan]      |   |
|  |                          "Ban quyen thuoc ve Sun* (c) 2025"   |   |
|  +---------------------------------------------------------------+   |
|                                                                      |
|  +--- 6_Widget Button (fixed, bottom-right) --------------------+   |
|  |  [Pen / SAA]  (pill, gold bg, 105x64)                        |   |
|  +---------------------------------------------------------------+   |
+=====================================================================+
```

---

## Component Style Details

### A1_Header - Navigation Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9091 | - |
| width | 1440px | `width: 100%` |
| height | 80px | `height: 80px` |
| padding | 12px 144px | `padding: 12px 144px` |
| background | rgba(11, 15, 18, 0.8) | `background-color: rgba(11, 15, 18, 0.8)` |
| backdrop-filter | blur(8px) | `backdrop-filter: blur(8px)` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| position | fixed top | `position: fixed; top: 0; left: 0` |
| z-index | 50 | `z-index: 50` |

> **Note**: Header is `position: fixed` so it remains visible during scroll. The semi-transparent background with `backdrop-filter: blur(8px)` creates a glassmorphism effect against the background artwork.

---

### A1.1_Logo - SAA 2025 Logo

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2167:9091;178:1033 | - |
| width | 64px | `width: 64px` |
| height | 60px | `height: 60px` |
| content | SAA 2025 logo image | `next/image` component |
| cursor | pointer | `cursor: pointer` |

**Asset**: `assets/logo-saa.png`

---

### A1.2_Button-Selected - Nav Link (Selected State)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2167:9091;186:1579 | - |
| padding | 8px 16px | `padding: 8px 16px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| cursor | pointer | `cursor: pointer` |

**Text:**
| Property | Value | CSS |
|----------|-------|-----|
| content | "About SAA 2025" | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| color | #FFEA9E | `color: #FFEA9E` |
| text-decoration | underline | `text-decoration: underline; text-underline-offset: 4px` |

---

### A1.3_Button-Hover - Nav Link (Hover State)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2167:9091;186:1587 | - |
| padding | 8px 16px | `padding: 8px 16px` |
| background | rgba(255, 255, 255, 0.08) | `background: rgba(255, 255, 255, 0.08)` |
| border-radius | 4px | `border-radius: 4px` |

**Text:**
| Property | Value | CSS |
|----------|-------|-----|
| content | "Awards Information" | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 600 | `font-weight: 600` |
| line-height | 24px | `line-height: 24px` |
| color | #FFFFFF | `color: #FFFFFF` |

---

### A1.5_Button-Normal - Nav Link (Normal State)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2167:9091;186:1593 | - |
| padding | 8px 16px | `padding: 8px 16px` |
| background | transparent | `background: transparent` |

**Text:**
| Property | Value | CSS |
|----------|-------|-----|
| content | "Sun* Kudos" | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 600 | `font-weight: 600` |
| line-height | 24px | `line-height: 24px` |
| color | rgba(255, 255, 255, 0.7) | `color: rgba(255, 255, 255, 0.7)` |

**Nav Link States Summary:**
| State | Text Color | Font Weight | Background | Decoration |
|-------|-----------|-------------|------------|------------|
| Normal | rgba(255,255,255,0.7) | 600 | transparent | none |
| Hover | #FFFFFF | 600 | rgba(255,255,255,0.08) | none |
| Selected | #FFEA9E | 700 | transparent | underline |
| Focus | #FFFFFF | 600 | transparent | outline: 2px solid rgba(255,255,255,0.5) |

---

### A1.6_Notification - Bell Icon

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2167:9091;186:2101 | - |
| width | 40px | `width: 40px` |
| height | 40px | `height: 40px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |
| cursor | pointer | `cursor: pointer` |
| position | relative | `position: relative` |

**Badge Dot** (unread indicator):
| Property | Value | CSS |
|----------|-------|-----|
| width | 8px | `width: 8px` |
| height | 8px | `height: 8px` |
| background | #EF4444 | `background-color: #EF4444` |
| border-radius | 50% | `border-radius: 50%` |
| position | absolute | `position: absolute; top: 6px; right: 6px` |

**States:**
| State | Changes |
|-------|---------|
| Default | Bell icon, no badge |
| Has notifications | Badge dot visible |
| Hover | background: rgba(255,255,255,0.08), border-radius: 4px |

---

### A1.7_Language - Language Selector

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2167:9091;186:1696 | - |
| height | 40px | `height: 40px` |
| padding | 8px 12px | `padding: 8px 12px` |
| border-radius | 4px | `border-radius: 4px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 4px | `gap: 4px` |
| cursor | pointer | `cursor: pointer` |

**Children:**
- Flag icon (24x24): country flag SVG
- Label "VN": Montserrat 16px/24px bold, white
- Chevron down icon (24x24): dropdown arrow

**States:**
| State | Changes | CSS |
|-------|---------|-----|
| Default | transparent background | `background: transparent` |
| Hover | light highlight | `background: rgba(255, 255, 255, 0.08)` |
| Open | chevron rotates | `background: rgba(255, 255, 255, 0.1)` + chevron `transform: rotate(180deg)` |

---

### A1.8_Button-IC - User Avatar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I2167:9091;186:1597 | - |
| width | 40px | `width: 40px` |
| height | 40px | `height: 40px` |
| border-radius | 50% | `border-radius: 50%` |
| overflow | hidden | `overflow: hidden` |
| cursor | pointer | `cursor: pointer` |

**States:**
| State | Changes |
|-------|---------|
| Default | User avatar image |
| Hover | ring: 2px solid rgba(255,255,255,0.3) |
| Active | Opens profile dropdown |

---

### 3.5_Keyvisual - Hero Section

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9027 | - |
| width | 1440px | `width: 100%` |
| height | auto (viewport height) | `min-height: 100vh` |
| position | relative | `position: relative` |

**Background Image (hero-bg.png):**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9028 | - |
| position | absolute | `position: absolute; inset: 0` |
| object-fit | cover | `object-fit: cover` |

**Asset**: `assets/hero-bg.png`

**Cover Gradient Overlay:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9029 | - |
| position | absolute, full-cover | `position: absolute; inset: 0` |
| background | `linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%)` | same |

> **Note**: The gradient at 18deg darkens the bottom-left and fades to transparent toward the upper-right, allowing the colorful artwork to show through at the top while ensuring text readability in the lower content area.

---

### Bia - Hero Content Container

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9030 | - |
| padding | 96px 144px | `padding: 96px 144px` |
| padding-top | 160px (accounts for fixed header) | `padding-top: 160px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| position | relative | `position: relative` |
| z-index | 5 | `z-index: 5` |

---

### Root Further Logo (Hero Branding)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2788:12911 | - |
| width | 451px | `width: 451px` |
| height | auto | `height: auto` |
| content | "ROOT FURTHER" title image | `next/image` component |

**Asset**: `assets/root-further-logo.png` (or separate `root-text.png` + `further-text.png` if compositing)

---

### B1_Countdown time - Countdown Timer

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9035 | - |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 16px | `gap: 16px` |
| align-items | flex-start | `align-items: flex-start` |

---

### B1.2_Coming soon - Subtitle Text

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9036 | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 20px | `font-size: 20px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #FFFFFF | `color: white` |
| text-align | left | `text-align: left` |

> **Note**: Hidden when countdown reaches zero.

---

### B1.3_Countdown - Timer Container

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9037 | - |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| gap | 32px | `gap: 32px` |
| align-items | center | `align-items: center` |

---

### Countdown Unit (Days / Hours / Minutes)

Each unit (B1.3.1_Days, B1.3.2_Hours, B1.3.3_Minutes) has identical structure:

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | Days: 2167:9038, Hours: 2167:9043, Minutes: 2167:9048 | - |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 12px | `gap: 12px` |
| align-items | flex-start | `align-items: flex-start` |

**Digit Row** (two boxes side by side):
| Property | Value | CSS |
|----------|-------|-----|
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| gap | 12px | `gap: 12px` |

---

### Digit Box (Glassmorphism Card - Hero Variant)

| Property | Value | CSS |
|----------|-------|-----|
| **Component** | Reusable digit box instance | - |
| **Example Node IDs** | 2167:9040, 2167:9041, 2167:9045, 2167:9046, 2167:9050, 2167:9051 | - |
| width | 51px | `width: 51px` |
| height | 82px | `height: 82px` |
| position | relative | `position: relative` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |

**Background layer** (inner div or pseudo-element, NOT on container):
| Property | Value | CSS |
|----------|-------|-----|
| border | 0.75px solid #FFEA9E | `border: 0.75px solid #FFEA9E` |
| border-radius | 8px | `border-radius: 8px` |
| opacity | 0.5 | `opacity: 0.5` (background layer ONLY) |
| background | linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.1) 100%) | same |
| backdrop-filter | blur(16px) | `backdrop-filter: blur(16px)` |

> **CRITICAL**: The `opacity: 0.5` applies to the background rectangle ONLY, not the entire digit box. The digit text MUST remain at full opacity (1.0). Implement using an absolute-positioned inner `<div>` for the glassmorphism background with `opacity: 0.5`.

**Digit Text** (inside box):
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Digital Numbers | `font-family: 'Digital Numbers', monospace` |
| font-size | 49px | `font-size: 49px` |
| font-weight | 400 | `font-weight: 400` |
| color | #FFFFFF | `color: white` |
| text-align | center | `text-align: center` |

> **Note**: This is a smaller variant of the countdown page digit boxes (51x82px / 49px font vs 77x123px / 73.73px font on the countdown-prelaunch page).

---

### Unit Label (DAYS / HOURS / MINUTES)

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | DAYS: 2167:9042, HOURS: 2167:9047, MINUTES: 2167:9052 | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 20px | `font-size: 20px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #FFFFFF | `color: white` |
| text-align | left | `text-align: left` |

---

### B2_Thong tin su kien - Event Info Block

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9053 | - |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 8px | `gap: 8px` |
| margin-top | 40px | `margin-top: 40px` |

**Event Row (Time):**
| Property | Value |
|----------|-------|
| **Node ID** | 2167:9055 + 2167:9056 |
| Label | "Thoi gian:" (Montserrat 16px/24px 500, white/70%) |
| Value | "18h30" (Montserrat 16px/24px 700, white) |

**Event Row (Location):**
| Property | Value |
|----------|-------|
| **Node ID** | 2167:9059 + 2167:9060 |
| Label | "Dia diem:" (Montserrat 16px/24px 500, white/70%) |
| Value | "Nha hat nghe thuat quan doi" (Montserrat 16px/24px 700, white) |

**Livestream Note:**
| Property | Value |
|----------|-------|
| **Node ID** | 2167:9061 |
| Text | "Tuong thuat truc tiep tai Group Facebook Sun* Family" |
| Style | Montserrat 14px/20px 400, white/50% |

---

### B3_Call-To-Action - CTA Buttons

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9062 | - |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| gap | 16px | `gap: 16px` |
| margin-top | 32px | `margin-top: 32px` |

---

### B3.1_Button-IC About - Gold Filled CTA (Hover State Shown)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9063 | - |
| height | 48px | `height: 48px` |
| padding | 12px 24px | `padding: 12px 24px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border | none | `border: none` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 8px | `gap: 8px` |
| cursor | pointer | `cursor: pointer` |

**Text:**
| Property | Value | CSS |
|----------|-------|-----|
| content | "ABOUT AWARDS" | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| letter-spacing | 0.5px | `letter-spacing: 0.5px` |
| color | #00101A | `color: #00101A` |
| text-transform | uppercase | `text-transform: uppercase` |

**Arrow Icon** (right side): 16x16, rotated upward arrow, color #00101A

**Gold Filled Button States:**
| State | Changes | CSS |
|-------|---------|-----|
| Normal | bg: #FFEA9E | `background-color: #FFEA9E` |
| Hover | brighter bg, shadow | `background-color: #FFF0B8; box-shadow: 0 4px 12px rgba(255,234,158,0.3); transform: translateY(-1px)` |
| Active | scale down | `transform: scale(0.98); background-color: #F5E08E` |
| Focus | outline | `outline: 2px solid #FFEA9E; outline-offset: 2px` |

---

### B3.2_Button-IC Kudos - Outline CTA (Normal State Shown)

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9064 | - |
| height | 48px | `height: 48px` |
| padding | 12px 24px | `padding: 12px 24px` |
| background | transparent | `background: transparent` |
| border | 1px solid rgba(255,255,255,0.5) | `border: 1px solid rgba(255,255,255,0.5)` |
| border-radius | 8px | `border-radius: 8px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 8px | `gap: 8px` |
| cursor | pointer | `cursor: pointer` |

**Text:**
| Property | Value | CSS |
|----------|-------|-----|
| content | "ABOUT KUDOS" | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| letter-spacing | 0.5px | `letter-spacing: 0.5px` |
| color | #FFFFFF | `color: #FFFFFF` |
| text-transform | uppercase | `text-transform: uppercase` |

**Arrow Icon** (right side): 16x16, rotated upward arrow, color #FFFFFF

**Outline Button States:**
| State | Changes | CSS |
|-------|---------|-----|
| Normal | border: rgba(255,255,255,0.5) | `border: 1px solid rgba(255,255,255,0.5)` |
| Hover | fill gold, dark text (matches B3.1 Normal) | `background-color: #FFEA9E; border-color: #FFEA9E; color: #00101A` |
| Active | scale down | `transform: scale(0.98); background-color: #F5E08E` |
| Focus | outline | `outline: 2px solid rgba(255,255,255,0.5); outline-offset: 2px` |

> **Note**: Both CTA buttons share the same hover state appearance (gold filled). The design shows B3.1 in hover and B3.2 in normal to demonstrate both states.

---

### Frame 486 / B4_content - Root Further Typography Section

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:10152 | - |
| padding | 80px 144px | `padding: 80px 144px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 60px | `gap: 60px` |

**Large Typography Images (ROOT + FURTHER):**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3204:10153 (Group) | - |
| Root text | 3204:10155 | `next/image` |
| Further text | 3204:10154 | `next/image` |
| layout | stacked, large-scale text images | Positioned to span most of the width |

**Assets**: `assets/root-text.png`, `assets/further-text.png`

**B4_content - Description Paragraphs:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 5001:14827 (Group containing 3 text nodes) | - |
| **Text Nodes** | 3204:10156, 3204:10161, 3204:10162 | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 400 | `font-weight: 400` |
| line-height | 28px | `line-height: 28px` |
| color | rgba(255, 255, 255, 0.7) | `color: rgba(255, 255, 255, 0.7)` |
| max-width | 1152px | `max-width: 1152px` (content width minus padding) |

---

### C1_Header Giai thuong - Awards Section Header

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9069 | - |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 16px | `gap: 16px` |
| align-items | flex-start | `align-items: flex-start` |
| margin-bottom | 48px | `margin-bottom: 48px` |

**Caption "Sun* annual awards 2025":**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9070 | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 600 | `font-weight: 600` |
| line-height | 24px | `line-height: 24px` |
| letter-spacing | 2px | `letter-spacing: 2px` |
| color | rgba(255, 255, 255, 0.5) | `color: rgba(255, 255, 255, 0.5)` |
| text-transform | uppercase | `text-transform: uppercase` |

**Divider Line:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9071 | - |
| width | 80px | `width: 80px` |
| height | 2px | `height: 2px` |
| background | #FFEA9E | `background-color: #FFEA9E` |

**Title "He thong giai thuong":**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2167:9073 | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 40px | `font-size: 40px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 52px | `line-height: 52px` |
| color | #FFFFFF | `color: white` |

---

### C2_Award list - Award Cards Grid

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 5005:14974 | - |
| display | grid | `display: grid` |
| grid-template-columns | repeat(3, 1fr) | `grid-template-columns: repeat(3, 1fr)` |
| gap | 24px | `gap: 24px` |

---

### Award Card (Reusable Component)

6 cards: Top Talent (2167:9075), Top Project (2167:9076), Top Project Leader (2167:9077), Best Manager (2167:9079), Signature 2025 Creator (2167:9080), MVP (2167:9081)

**Card Container:**
| Property | Value | CSS |
|----------|-------|-----|
| width | 1fr (grid cell) | `width: 100%` |
| background | rgba(10, 18, 24, 0.8) | `background: rgba(10, 18, 24, 0.8)` |
| border | 1px solid rgba(255, 234, 158, 0.15) | `border: 1px solid rgba(255, 234, 158, 0.15)` |
| border-radius | 12px | `border-radius: 12px` |
| overflow | hidden | `overflow: hidden` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| cursor | pointer | `cursor: pointer` |
| transition | all 200ms ease | `transition: all 200ms ease` |

**Card Image Area (Picture-Award):**
| Property | Value | CSS |
|----------|-------|-----|
| width | 100% | `width: 100%` |
| aspect-ratio | 1 / 1 | `aspect-ratio: 1 / 1` |
| position | relative | `position: relative` |
| overflow | hidden | `overflow: hidden` |
| border-radius | 8px 8px 0 0 | `border-radius: 8px 8px 0 0` |

**Award BG Image** (circular glow behind award icon):
| Property | Value |
|----------|-------|
| position | absolute, centered |
| content | Award-specific background (circular glow) |
| Asset | `assets/award-bg.png` |

**Award Name Image** (overlaid on bg):
| Property | Value |
|----------|-------|
| position | centered in image area |
| content | Award-specific icon |
| Assets | `assets/award-top-talent.png`, `assets/award-top-project.png`, `assets/award-top-project-leader.png`, `assets/award-best-manager.png`, `assets/award-signature-creator.png`, `assets/award-mvp.png` |

**Card Content Area (Frame 490):**
| Property | Value | CSS |
|----------|-------|-----|
| padding | 20px 16px | `padding: 20px 16px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 8px | `gap: 8px` |

**Card Title:**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 20px | `font-size: 20px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #FFFFFF | `color: white` |

**Card Description:**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 14px | `font-size: 14px` |
| font-weight | 400 | `font-weight: 400` |
| line-height | 22px | `line-height: 22px` |
| color | rgba(255, 255, 255, 0.7) | `color: rgba(255, 255, 255, 0.7)` |
| overflow | hidden | `overflow: hidden` |
| display | -webkit-box | `-webkit-line-clamp: 2; -webkit-box-orient: vertical` |
| text-overflow | ellipsis | 2-line clamp |

**Card "Chi tiết" Link:**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 14px | `font-size: 14px` |
| font-weight | 600 | `font-weight: 600` |
| line-height | 20px | `line-height: 20px` |
| color | #FFEA9E | `color: #FFEA9E` |
| display | flex, row | `display: flex; align-items: center; gap: 4px` |

Arrow icon: 16x16, color #FFEA9E, pointing right-up

**Card States:**
| State | Changes | CSS |
|-------|---------|-----|
| Default | As specified above | - |
| Hover | Lift + glow | `transform: translateY(-4px); box-shadow: 0 0 40px rgba(255,234,158,0.15); border-color: rgba(255,234,158,0.3)` |
| Active | Scale | `transform: scale(0.98)` |
| Focus | Outline | `outline: 2px solid #FFEA9E; outline-offset: 2px` |

---

### D1_Sunkudos - Sun* Kudos Promotion Section

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 3390:10349 | - |
| width | 100% | `width: 100%` |
| position | relative | `position: relative` |
| overflow | hidden | `overflow: hidden` |
| border-radius | 12px | `border-radius: 12px` |
| margin | 0 144px | Within the page padding context |

**Background Image:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I3390:10349;313:8416 | - |
| position | absolute, full-bleed | `position: absolute; inset: 0; object-fit: cover` |

**Asset**: `assets/kudos-bg.png`

**D2_Content - Content Block:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I3390:10349;313:8419 | - |
| padding | 60px 80px | `padding: 60px 80px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 24px | `gap: 24px` |
| position | relative | `position: relative` |
| z-index | 2 | `z-index: 2` |
| max-width | 60% | `max-width: 60%` |

**"Phong trao ghi nhan" Label:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I3390:10349;313:8421 | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 600 | `font-weight: 600` |
| line-height | 24px | `line-height: 24px` |
| letter-spacing | 2px | `letter-spacing: 2px` |
| color | rgba(255, 255, 255, 0.5) | `color: rgba(255, 255, 255, 0.5)` |
| text-transform | uppercase | `text-transform: uppercase` |

**"Sun* Kudos" Title:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I3390:10349;313:8422 | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 40px | `font-size: 40px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 52px | `line-height: 52px` |
| color | #FFFFFF | `color: white` |

**Description Text:**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I3390:10349;313:8423 | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 400 | `font-weight: 400` |
| line-height | 28px | `line-height: 28px` |
| color | rgba(255, 255, 255, 0.7) | `color: rgba(255, 255, 255, 0.7)` |

**"Chi tiết" CTA Button (D2.1):**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I3390:10349;313:8426 | - |
| Same as B3.1 gold filled button style | - | - |

**Kudos Logo (right side):**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I3390:10349;329:2948 | - |
| position | right-aligned within section | `position: absolute; right: 80px; top: 50%; transform: translateY(-50%)` |
| content | Kudos brand logo + "KUDOS" text | SVG illustration |

**Asset**: `assets/kudos-logo.svg`

---

### 6_Widget Button - Floating Action Button

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 5022:15169 | - |
| width | 105px | `width: 105px` |
| height | 64px | `height: 64px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border-radius | 32px | `border-radius: 32px` |
| position | fixed | `position: fixed` |
| bottom | 32px | `bottom: 32px` |
| right | 32px | `right: 32px` |
| z-index | 40 | `z-index: 40` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |
| gap | 4px | `gap: 4px` |
| cursor | pointer | `cursor: pointer` |
| box-shadow | 0 4px 16px rgba(255,234,158,0.4) | `box-shadow: 0 4px 16px rgba(255,234,158,0.4)` |

**Children:**
- Pen icon (24x24): pencil/write icon, color #00101A
- Divider "/" text: Montserrat 16px, color #00101A
- SAA/Kudos icon (24x24): SAA brand icon, color #00101A

**States:**
| State | Changes | CSS |
|-------|---------|-----|
| Default | As specified | - |
| Hover | Brighter, lift | `background-color: #FFF0B8; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(255,234,158,0.5)` |
| Active | Scale | `transform: scale(0.95)` |
| Click | Opens quick-action menu | - |

---

### 7_Footer - Footer Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 5001:14800 | - |
| width | 1440px | `width: 100%` |
| padding | 40px 144px | `padding: 40px 144px` |
| border-top | 1px solid #2E3940 | `border-top: 1px solid #2E3940` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| background | #00101A | `background-color: #00101A` |

**7.1_Logo (Left):**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I5001:14800;342:1408 | - |
| width | 69px | `width: 69px` |
| height | 64px | `height: 64px` |
| cursor | pointer | `cursor: pointer` |

**Footer Nav Links (Center):**
| Property | Value |
|----------|-------|
| **Node IDs** | 7.2: I5001:14800;342:1410, 7.3: I5001:14800;342:1411, 7.4: I5001:14800;342:1412, 7.5: I5001:14800;1161:9487 |
| Links | "About SAA 2025", "Awards Information", "Sun* Kudos", "Tiêu chuẩn chung" |
| Style | Montserrat 14px/20px 600, rgba(255,255,255,0.7) |
| Hover | color: #FFFFFF |
| Display | flex, row, gap: 32px |

**Copyright Text (Right):**
| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I5001:14800;342:1413 | - |
| content | "Ban quyen thuoc ve Sun* (c) 2025" | - |
| font-family | Montserrat Alternates | `font-family: 'Montserrat Alternates', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| color | #FFFFFF | `color: white` |
| text-align | right | `text-align: right` |

---

## Component Hierarchy with Styles

```
Screen (bg: #00101A, 1440px wide, relative, overflow-x: hidden, min-h: screen)
|
+-- 3.5_Keyvisual (relative, min-h: 100vh)
|   +-- MM_MEDIA_Keyvisual BG (absolute inset-0, object-cover) -- hero-bg.png
|   +-- Cover (absolute inset-0, gradient 18deg)
|   +-- Bia (relative, z-5, px:144, pt:160, pb:96, flex-col)
|       +-- Frame 487 (flex-col, gap:60)
|       |   +-- Frame 482
|       |   |   +-- MM_MEDIA_Root Further Logo (w:451, h:auto) -- root-further-logo.png
|       |   +-- Frame 523 (flex-col, gap:40)
|       |       +-- B1_Countdown time (flex-col, gap:16)
|       |       |   +-- B1.2_Coming soon (Montserrat 20/28 bold white)
|       |       |   +-- B1.3_Countdown (flex-row, gap:32)
|       |       |       +-- B1.3.1_Days (flex-col, gap:12)
|       |       |       |   +-- Frame 485 (flex-row, gap:12)
|       |       |       |   |   +-- Digit Box (51x82, glassmorphism) -> "0"
|       |       |       |   |   +-- Digit Box (51x82, glassmorphism) -> "0"
|       |       |       |   +-- "DAYS" (Montserrat 20/28 bold white)
|       |       |       +-- B1.3.2_Hours (same structure)
|       |       |       +-- B1.3.3_Minutes (same structure)
|       |       +-- B2_Event Info (flex-col, gap:8)
|       |       |   +-- Frame 522 (flex-col, gap:4)
|       |       |   |   +-- Time row: "Thoi gian:" + "18h30"
|       |       |   |   +-- Location row: "Dia diem:" + "Nha hat..."
|       |       |   +-- Livestream note (14px, white/50%)
|       |       +-- B3_CTA (flex-row, gap:16)
|       |           +-- B3.1_ABOUT AWARDS (gold fill, h:48, px:24, radius:8)
|       |           +-- B3.2_ABOUT KUDOS (outline, h:48, px:24, radius:8)
|
+-- A1_Header (fixed top, z-50, h:80, px:144, py:12, bg:rgba(11,15,18,0.8), backdrop-blur)
|   +-- Frame 488 (flex, items-center, justify-between, w:full)
|       +-- A1.1_LOGO (w:64, h:60) -- logo-saa.png
|       +-- Frame 476 (flex, gap:8)
|       |   +-- A1.2_Button-Selected "About SAA 2025" (gold, underline)
|       |   +-- A1.3_Button-Hover "Awards Information" (white, bg highlight)
|       |   +-- A1.5_Button-Normal "Sun* Kudos" (white/70%)
|       +-- Frame 482 (flex, items-center, gap:8)
|           +-- A1.7_Language (flex, gap:4) -> [Flag] VN [Chevron]
|           +-- A1.6_Notification (w:40, h:40) -> Bell + Badge dot
|           +-- A1.8_Avatar (w:40, h:40, rounded-full)
|
+-- Frame 486 (px:144, py:80, flex-col, gap:60)
|   +-- Group 434
|   |   +-- MM_MEDIA_Root Text -- root-text.png (large)
|   |   +-- MM_MEDIA_Further Text -- further-text.png (large)
|   +-- B4_content (flex-col, gap:24)
|       +-- content (Montserrat 16/28 400 white/70%) -- paragraph 1
|       +-- content -- paragraph 2
|       +-- content -- paragraph 3
|
+-- He thong giai thuong (px:144, py:80, flex-col)
|   +-- C1_Header (flex-col, gap:16, mb:48)
|   |   +-- "Sun* annual awards 2025" (16px 600, white/50%, uppercase, tracking-wide)
|   |   +-- Rectangle 26 (80x2, gold divider)
|   |   +-- Frame 488
|   |       +-- "He thong giai thuong" (40px 700, white)
|   +-- C2_Award list (grid 3-col, gap:24)
|       +-- Row 1 (Frame 491)
|       |   +-- C2.1_Top Talent (card: image + title + desc + link)
|       |   +-- C2.2_Top Project
|       |   +-- C2.3_Top Project Leader
|       +-- Row 2 (Frame 493)
|           +-- C2.4_Best Manager
|           +-- C2.5_Signature 2025 Creator
|           +-- C2.6_MVP
|
+-- D1_Sunkudos (relative, mx:144, rounded-xl, overflow-hidden)
|   +-- MM_MEDIA_Kudos Background (absolute, object-cover) -- kudos-bg.png
|   +-- D2_Content (relative, z-2, p:60-80, flex-col, gap:24, max-w:60%)
|   |   +-- Frame 494 (flex-col, gap:12)
|   |   |   +-- "Phong trao ghi nhan" (16px 600, white/50%, uppercase)
|   |   |   +-- "Sun* Kudos" (40px 700, white)
|   |   |   +-- Description text (16px 400, white/70%)
|   |   +-- Frame 495
|   |       +-- D2.1_Button-IC "Chi tiết" (gold fill button)
|   +-- Frame 367 (spacer)
|   +-- MM_MEDIA_Logo/Kudos (right side) -- kudos-logo.svg
|
+-- 7_Footer (border-top: 1px #2E3940, px:144, py:40, flex, items-center, justify-between)
|   +-- 7.1_LOGO (w:69, h:64) -- logo-saa.png
|   +-- Frame 476 (flex, gap:32)
|   |   +-- 7.2 "About SAA 2025" (14px 600, white/70%)
|   |   +-- 7.3 "Awards Information"
|   |   +-- 7.4 "Sun* Kudos"
|   |   +-- 7.5 "Tiêu chuẩn chung"
|   +-- "Ban quyen thuoc ve Sun* (c) 2025" (Montserrat Alternates 16/24 bold white)
|
+-- 6_Widget Button (fixed, bottom:32, right:32, z-40)
    +-- Pill (105x64, bg:#FFEA9E, rounded-full, shadow)
        +-- Pen icon (24x24)
        +-- "/" divider
        +-- SAA icon (24x24)
```

---

## Responsive Specifications

### Breakpoints

| Name | Min Width | Max Width |
|------|-----------|-----------|
| Mobile | 0 | 639px |
| Tablet | 640px | 1023px |
| Desktop | 1024px | - |

### Responsive Changes

#### Mobile (< 640px)

| Component | Changes |
|-----------|---------|
| A1_Header | padding: 12px 16px; height: auto; nav links collapse to hamburger menu |
| A1.1_Logo | width: 40px; height: auto |
| Nav Links | Hidden; replaced by hamburger menu icon |
| A1.7_Language, A1.6_Notification, A1.8_Avatar | Keep visible in header right side |
| 3.5_Keyvisual | min-height: auto; padding: 120px 16px 48px |
| Root Further Logo | width: 100%; max-width: 280px; height: auto |
| B1.3_Countdown | gap: 16px |
| Digit Box | width: 36px; height: 58px; border-radius: 6px |
| Digit Text | font-size: 32px |
| Unit Label | font-size: 14px; line-height: 20px |
| B2_Event Info | font-size: 14px |
| B3_CTA | flex-direction: column; gap: 12px; width: 100% |
| CTA Buttons | width: 100% |
| Frame 486 | padding: 48px 16px; gap: 32px |
| Root/Further text images | width: 100%; height: auto |
| B4_content | font-size: 14px; line-height: 24px |
| C1_Header | "He thong giai thuong" font-size: 28px; line-height: 36px |
| C2_Award Grid | grid-template-columns: 1fr 1fr; gap: 16px |
| D1_Sunkudos | margin: 0 16px; padding: 32px 20px; flex-direction: column |
| D2_Content | max-width: 100% |
| Kudos Logo | position: static; margin-top: 24px; width: 50% |
| 7_Footer | flex-direction: column; gap: 24px; padding: 24px 16px; text-align: center |
| Footer Nav | flex-wrap: wrap; justify-content: center; gap: 16px |
| 6_Widget Button | width: 80px; height: 52px; bottom: 16px; right: 16px |

#### Tablet (640px - 1023px)

| Component | Changes |
|-----------|---------|
| A1_Header | padding: 12px 48px |
| Nav Links | visible, smaller gap |
| 3.5_Keyvisual | padding: 140px 48px 64px |
| Root Further Logo | width: 350px; height: auto |
| B1.3_Countdown | gap: 24px |
| Digit Box | width: 44px; height: 70px |
| Digit Text | font-size: 40px |
| Unit Label | font-size: 16px; line-height: 24px |
| Frame 486 | padding: 64px 48px |
| C1_Header | "He thong giai thuong" font-size: 32px; line-height: 44px |
| C2_Award Grid | grid-template-columns: 1fr 1fr; gap: 20px |
| D1_Sunkudos | margin: 0 48px |
| D2_Content | max-width: 55% |
| 7_Footer | padding: 32px 48px |
| 6_Widget Button | Same as desktop |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| All | Use Figma design values as documented above |
| Container | max-width: 1440px; margin: 0 auto |

---

## Icon Specifications

| Icon Name | Node ID | Size | Format | Asset Path |
|-----------|---------|------|--------|------------|
| SAA Logo (Header) | I2167:9091;178:1033;178:1030 | 64x60 | PNG | assets/logo-saa.png |
| SAA Logo (Footer) | I5001:14800;342:1408;178:1030 | 69x64 | PNG | assets/logo-saa.png |
| Vietnam Flag | I2167:9091;186:1696;186:1821;186:1709 | 24x24 | SVG | assets/flag-vn.svg |
| Chevron Down | I2167:9091;186:1696;186:1821;186:1441 | 24x24 | SVG | Icon component |
| Notification Bell | I2167:9091;186:2101;186:2020;186:1420 | 24x24 | SVG | Icon component |
| User Avatar | I2167:9091;186:1597;186:1420 | 40x40 | Dynamic | User profile image |
| Arrow Up/Right | I2167:9063;186:1766 | 16x16 | SVG | Icon component |
| Root Further Logo | 2788:12911 | 451xauto | PNG | assets/root-further-logo.png |
| Root Text | 3204:10155 | large | PNG | assets/root-text.png |
| Further Text | 3204:10154 | large | PNG | assets/further-text.png |
| Hero BG | 2167:9028 | 1440xfull | PNG | assets/hero-bg.png |
| Award BG | various | card-width | PNG | assets/award-bg.png |
| Top Talent | I2167:9075;214:1019;214:666;10:951 | card-width | PNG | assets/award-top-talent.png |
| Top Project | I2167:9076;214:1019;214:666;214:654 | card-width | PNG | assets/award-top-project.png |
| Top Project Leader | I2167:9077;214:1019;214:666;214:655 | card-width | PNG | assets/award-top-project-leader.png |
| Best Manager | I2167:9079;214:1019;214:666;214:656 | card-width | PNG | assets/award-best-manager.png |
| Signature Creator | I2167:9080;214:1019;214:666;214:657 | card-width | PNG | assets/award-signature-creator.png |
| MVP | I2167:9081;214:1019;214:666;214:653 | card-width | PNG | assets/award-mvp.png |
| Kudos BG | I3390:10349;313:8416 | full-width | PNG | assets/kudos-bg.png |
| Kudos Logo | I3390:10349;329:2948 | varies | SVG | assets/kudos-logo.svg |
| Pen Icon (Widget) | I5022:15169;214:3839;186:1763 | 24x24 | SVG | Icon component |
| SAA Icon (Widget) | I5022:15169;214:3839;186:1766 | 24x24 | SVG | Icon component |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Nav Link | color, background-color | 150ms | ease-in-out | Hover |
| Gold CTA Button | background-color, transform, box-shadow | 150ms | ease-in-out | Hover |
| Outline CTA Button | background-color, border-color, color, transform | 150ms | ease-in-out | Hover |
| Award Card | transform, box-shadow, border-color | 200ms | ease | Hover |
| "Chi tiết" Link | color, transform | 150ms | ease-in-out | Hover (arrow shifts right 4px) |
| Digit Change | transform (flip/fade) | 300ms | ease-out | Every minute tick |
| Widget Button | background-color, transform, box-shadow | 150ms | ease-in-out | Hover |
| Language Chevron | transform (rotate) | 200ms | ease-in-out | Dropdown open/close |
| Background Image | opacity | 500ms | ease-out | Page load (fade in) |
| Scroll Sections | opacity, transform | 400ms | ease-out | Scroll into viewport (intersection observer) |
| Notification Badge | scale | 200ms | ease-out | New notification (pulse) |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind Classes | React Component |
|----------------|---------------|-----------------|-----------------|
| Page Container | 2167:9026 | `relative min-h-screen bg-[#00101A] overflow-x-hidden` | `<HomepageSAA />` |
| Header | 2167:9091 | `fixed top-0 w-full h-20 px-36 py-3 flex items-center justify-between bg-[#0B0F12]/80 backdrop-blur-sm z-50` | `<Header />` |
| Header Logo | I2167:9091;178:1033 | `w-16 h-[60px] cursor-pointer` | `<Image />` (next/image) |
| Nav Link (normal) | I2167:9091;186:1593 | `px-4 py-2 text-base font-semibold text-white/70 hover:text-white hover:bg-white/[0.08] rounded transition-colors` | `<NavLink />` |
| Nav Link (selected) | I2167:9091;186:1579 | `px-4 py-2 text-base font-bold text-[#FFEA9E] underline underline-offset-4` | `<NavLink active />` |
| Nav Link (hover) | I2167:9091;186:1587 | `px-4 py-2 text-base font-semibold text-white bg-white/[0.08] rounded` | `<NavLink />` :hover state |
| Notification Bell | I2167:9091;186:2101 | `relative w-10 h-10 flex items-center justify-center cursor-pointer` | `<NotificationBell />` |
| Language Selector | I2167:9091;186:1696 | `flex items-center gap-1 px-3 py-2 rounded cursor-pointer` | `<LanguageSelector />` |
| User Avatar | I2167:9091;186:1597 | `w-10 h-10 rounded-full overflow-hidden cursor-pointer` | `<UserAvatar />` |
| Hero Section | 2167:9027 | `relative min-h-screen` | `<HeroSection />` |
| Hero BG Image | 2167:9028 | `absolute inset-0 object-cover` | `<Image />` (next/image, priority) |
| Hero Gradient | 2167:9029 | `absolute inset-0` + inline gradient | `<div />` |
| Hero Content | 2167:9030 | `relative z-[5] px-36 pt-40 pb-24 flex flex-col` | `<div>` |
| Root Further Logo | 2788:12911 | `w-[451px] h-auto` | `<Image />` |
| Countdown Container | 2167:9035 | `flex flex-col gap-4` | `<CountdownSection />` |
| Coming Soon Text | 2167:9036 | `text-xl font-bold text-white` | `<p>` |
| Timer Row | 2167:9037 | `flex gap-8 items-center` | `<CountdownTimer />` |
| Countdown Unit | 2167:9038 etc. | `flex flex-col gap-3` | `<CountdownUnit />` |
| Digit Box | instances | `relative w-[51px] h-[82px] flex items-center justify-center` + inner bg div `absolute inset-0 rounded-lg border-[0.75px] border-[#FFEA9E] opacity-50 backdrop-blur-[16px]` | `<DigitBox />` |
| Digit Text | instances | `font-digital text-[49px] text-white relative z-10` | `<span>` |
| Unit Label | 2167:9042 etc. | `text-xl font-bold text-white font-montserrat` | `<span>` |
| Event Info | 2167:9053 | `flex flex-col gap-2 mt-10` | `<EventInfo />` |
| CTA Container | 2167:9062 | `flex gap-4 mt-8` | `<div>` |
| Gold CTA Button | 2167:9063 | `h-12 px-6 bg-[#FFEA9E] rounded-lg flex items-center gap-2 text-base font-bold text-[#00101A] uppercase tracking-wide hover:bg-[#FFF0B8] hover:shadow-lg transition-all` | `<CTAButton variant="filled" />` |
| Outline CTA Button | 2167:9064 | `h-12 px-6 border border-white/50 rounded-lg flex items-center gap-2 text-base font-bold text-white uppercase tracking-wide hover:bg-[#FFEA9E] hover:border-[#FFEA9E] hover:text-[#00101A] transition-all` | `<CTAButton variant="outline" />` |
| Root Further Content | 3204:10152 | `px-36 py-20 flex flex-col gap-[60px]` | `<RootFurtherSection />` |
| Root Text Image | 3204:10155 | `w-full max-w-[800px]` | `<Image />` |
| Further Text Image | 3204:10154 | `w-full max-w-[800px]` | `<Image />` |
| Body Paragraphs | 5001:14827 | `text-base leading-7 text-white/70 max-w-[1152px]` | `<div>` with `<p>` |
| Awards Section | 2167:9068 | `px-36 py-20` | `<AwardsSection />` |
| Awards Header | 2167:9069 | `flex flex-col gap-4 mb-12` | `<SectionHeader />` |
| Caption Text | 2167:9070 | `text-base font-semibold text-white/50 uppercase tracking-[2px]` | `<span>` |
| Gold Divider | 2167:9071 | `w-20 h-0.5 bg-[#FFEA9E]` | `<div>` |
| Section Title | 2167:9073 | `text-[40px] font-bold leading-[52px] text-white` | `<h2>` |
| Awards Grid | 5005:14974 | `grid grid-cols-3 gap-6` | `<div>` |
| Award Card | 2167:9075 etc. | `bg-[#0A1218]/80 border border-[#FFEA9E]/15 rounded-xl overflow-hidden flex flex-col cursor-pointer hover:translate-y-[-4px] hover:shadow-[0_0_40px_rgba(255,234,158,0.15)] hover:border-[#FFEA9E]/30 transition-all` | `<AwardCard />` |
| Card Image | I...;214:1019 | `w-full aspect-square relative overflow-hidden` | `<div>` with `<Image />` |
| Card Title | I...;214:1021 | `text-xl font-bold text-white` | `<h3>` |
| Card Desc | I...;214:1022 | `text-sm text-white/70 line-clamp-2` | `<p>` |
| Card Link | I...;214:1023 | `text-sm font-semibold text-[#FFEA9E] flex items-center gap-1` | `<Link>` |
| Kudos Section | 3390:10349 | `relative mx-36 rounded-xl overflow-hidden` | `<KudosSection />` |
| Kudos BG | I3390:10349;313:8416 | `absolute inset-0 object-cover` | `<Image />` |
| Kudos Content | I3390:10349;313:8419 | `relative z-[2] p-[60px_80px] flex flex-col gap-6 max-w-[60%]` | `<div>` |
| Kudos Label | I3390:10349;313:8421 | `text-base font-semibold text-white/50 uppercase tracking-[2px]` | `<span>` |
| Kudos Title | I3390:10349;313:8422 | `text-[40px] font-bold leading-[52px] text-white` | `<h2>` |
| Kudos Desc | I3390:10349;313:8423 | `text-base leading-7 text-white/70` | `<p>` |
| Kudos CTA | I3390:10349;313:8426 | Same as Gold CTA Button | `<CTAButton variant="filled" />` |
| Kudos Logo | I3390:10349;329:2948 | `absolute right-20 top-1/2 -translate-y-1/2` | `<Image />` |
| Widget Button | 5022:15169 | `fixed bottom-8 right-8 z-40 w-[105px] h-16 bg-[#FFEA9E] rounded-full flex items-center justify-center gap-1 shadow-[0_4px_16px_rgba(255,234,158,0.4)] cursor-pointer hover:bg-[#FFF0B8] hover:-translate-y-0.5 transition-all` | `<WidgetButton />` |
| Footer | 5001:14800 | `w-full px-36 py-10 border-t border-[#2E3940] flex items-center justify-between` | `<Footer />` |
| Footer Logo | I5001:14800;342:1408 | `w-[69px] h-16 cursor-pointer` | `<Image />` |
| Footer Nav | I5001:14800;342:1409 | `flex gap-8` | `<nav>` |
| Footer Link | I5001:14800;342:1410 etc. | `text-sm font-semibold text-white/70 hover:text-white transition-colors` | `<Link>` |
| Footer Copyright | I5001:14800;342:1413 | `text-base font-bold text-white font-montserrat-alternates` | `<span>` |

---

## Notes

- **Fonts**: Montserrat (weights 400, 500, 600, 700), Montserrat Alternates (700), and Digital Numbers must all be loaded. Use `next/font/google` for Montserrat and Montserrat Alternates. Digital Numbers requires a custom font file. **IMPORTANT**: The current `layout.tsx` only loads Montserrat weights 400/500/700. Weight 600 (`font-semibold`) is needed for nav links, captions, and "Chi tiết" links — must be added to the Montserrat config during implementation.
- **Glassmorphism**: The digit boxes use semi-transparent gradient backgrounds with `backdrop-filter: blur()` and gold borders. The opacity: 0.5 must only apply to the background layer, not the text.
- **Gradient Overlay**: The 18deg gradient darkens from bottom-left, same as the countdown-prelaunch page. This differs from the login page which uses a 90deg left-to-right gradient.
- **Hero Section**: The hero uses the same background artwork as the countdown page but adds more content layers (countdown timer, event info, CTA buttons).
- **Countdown Timer Variant**: The homepage timer is a smaller variant of the countdown-prelaunch page (51x82px boxes at 49px font vs 77x123px boxes at 73.73px font). Reuse the same `<DigitBox>` component with size props.
- **Award Cards**: All 6 cards share the same component structure. Only the image, title, and description differ. The image area includes a circular glow effect behind the award icon.
- **CTA Button Variants**: Two button styles (gold filled and outline) that converge to the same gold-filled appearance on hover. Implement as a single `<CTAButton>` component with a `variant` prop.
- **Widget Button**: Always visible, fixed position, provides quick access to write-kudos and SAA rules.
- **Footer**: Has 4 nav links compared to the header's 3 (adds "Tiêu chuẩn chung"). Same link style behavior.
- **Color Contrast**: White text (#FFFFFF) on dark (#00101A) exceeds WCAG AA 4.5:1. Dark text (#00101A) on gold (#FFEA9E) also passes.
- **Scroll Behavior**: Consider intersection observer-based fade-in animations for the Root Further, Awards, and Kudos sections as users scroll down the page.
- **Background Assets**: All images should use `next/image` with `priority` for hero-bg and proper `loading="lazy"` for below-fold images (award cards, kudos bg).
- **Nav State Management**: The header nav link states (normal/hover/selected) should be managed by the current route. "About SAA 2025" maps to the homepage, "Awards Information" and "Sun* Kudos" map to their respective pages.
