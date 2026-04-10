# Design Style: Hệ thống giải (Awards System)

**Frame ID**: `313:8436`
**Frame Name**: `Hệ thống giải`
**Screen ID**: `zFYDgyj_pD`
**Figma Link**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C
**Extracted At**: 2026-04-10

---

## Design Tokens

### Colors

Reuses the Homepage SAA palette with no new color additions.

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-primary | #00101A | 100% | Page background |
| --color-header-bg | #0B0F12 | 80% | Header background (semi-transparent) |
| --color-accent-gold | #FFEA9E | 100% | Section title, active sidebar item, prize value text, icons |
| --color-accent-gold-hover | #FFF0B8 | 100% | Gold element hover state |
| --color-accent-gold-active | #F5E08E | 100% | Gold element active/pressed state |
| --color-text-white | #FFFFFF | 100% | Primary text, headings, award titles |
| --color-text-white-70 | #FFFFFF | 70% | Description text, inactive sidebar items |
| --color-text-white-50 | #FFFFFF | 50% | Captions, subtle labels |
| --color-text-dark | #00101A | 100% | Text on gold buttons |
| --color-divider | #2E3940 | 100% | Footer top border, section dividers |
| --color-card-bg | #0A1218 | 100% | Award detail card background area |
| --color-card-border | #FFEA9E | 15% | Award detail card border (subtle gold) |
| --color-sidebar-active-border | #FFEA9E | 100% | Active sidebar item left border indicator |
| --color-gradient-overlay-start | #00101A | 100% | Hero gradient start |
| --color-gradient-overlay-end | #001320 | 0% | Hero gradient end (transparent) |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing | Usage |
|------------|-------------|------|--------|-------------|----------------|-------|
| --text-nav-link | Montserrat | 16px | 600 | 24px | 0.15px | Header nav links |
| --text-nav-link-selected | Montserrat | 16px | 700 | 24px | 0.15px | Active header nav link (gold) |
| --text-section-caption | Montserrat | 16px | 600 | 24px | 2px | "Sun* annual awards 2025" caption |
| --text-page-title | Montserrat | 40px | 700 | 52px | 0px | "Hệ thống giải thưởng SAA 2025" main title |
| --text-award-title | Montserrat | 24px | 700 | 32px | 0px | Individual award names (e.g., "Top Talent") |
| --text-award-desc | Montserrat | 16px | 400 | 28px | 0px | Award description paragraphs |
| --text-sidebar-item | Montserrat | 16px | 600 | 24px | 0px | Sidebar navigation items |
| --text-sidebar-item-active | Montserrat | 16px | 700 | 24px | 0px | Active sidebar navigation item (gold) |
| --text-prize-label | Montserrat | 16px | 500 | 24px | 0px | Prize info labels ("Số lượng giải thưởng:", "Giá trị giải thưởng:") |
| --text-prize-value | Montserrat | 16px | 700 | 24px | 0px | Prize info values ("02", "3,000,000 VND") |
| --text-prize-value-large | Montserrat | 20px | 700 | 28px | 0px | Prominent prize value display |
| --text-kudos-label | Montserrat | 16px | 600 | 24px | 2px | "Phong trào ghi nhận" label |
| --text-kudos-title | Montserrat | 40px | 700 | 52px | 0px | "Sun* Kudos" title |
| --text-kudos-desc | Montserrat | 16px | 400 | 28px | 0px | Kudos description paragraph |
| --text-footer | Montserrat Alternates | 16px | 700 | 24px | 0px | Copyright text |
| --text-footer-link | Montserrat | 14px | 600 | 20px | 0px | Footer nav links |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-page-x | 144px | Main content horizontal padding |
| --spacing-header-x | 144px | Header horizontal padding |
| --spacing-header-y | 12px | Header vertical padding |
| --spacing-section-gap | 120px | Gap between major page sections |
| --spacing-sidebar-width | 240px | Sidebar navigation width |
| --spacing-sidebar-content-gap | 48px | Gap between sidebar and content area |
| --spacing-sidebar-item-gap | 8px | Gap between sidebar nav items |
| --spacing-sidebar-item-py | 12px | Sidebar item vertical padding |
| --spacing-sidebar-item-px | 16px | Sidebar item horizontal padding |
| --spacing-award-card-gap | 80px | Vertical gap between award detail cards |
| --spacing-award-image-content-gap | 40px | Horizontal gap between award image and content |
| --spacing-prize-row-gap | 12px | Gap between prize info rows |
| --spacing-kudos-x | 80px | Kudos section horizontal padding |
| --spacing-kudos-y | 60px | Kudos section vertical padding |
| --spacing-footer-x | 144px | Footer horizontal padding |
| --spacing-footer-y | 40px | Footer vertical padding |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-btn | 8px | CTA buttons |
| --radius-card | 12px | Award detail card corners |
| --radius-award-image | 50% | Award circular glow image |
| --radius-sidebar-item | 8px | Sidebar item border-radius |
| --radius-widget | 32px | Widget button pill shape |
| --border-card | 1px solid rgba(255,234,158,0.15) | Award detail card border |
| --border-sidebar-active | 3px solid #FFEA9E | Active sidebar item left border |
| --border-footer | 1px solid #2E3940 | Footer top divider |

### Shadows / Effects

| Token Name | Value | Usage |
|------------|-------|-------|
| --blur-header | blur(8px) | Header backdrop blur |
| --shadow-award-image-glow | 0 0 60px rgba(255,234,158,0.2) | Circular glow around award images |
| --shadow-card-hover | 0 0 40px rgba(255,234,158,0.15) | Award card hover glow |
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
|  |  [Logo]  [About SAA 2025] [Awards Info*] [Sun* Kudos]         |   |
|  |                          [Bell] [VN v] [Avatar]               |   |
|  +---------------------------------------------------------------+   |
|                                                                      |
|  +--- AwardsHero (Hero Section, full-width) --------------------+   |
|  |  BG: hero-bg.png (full-bleed artwork, same as Homepage)       |   |
|  |  Overlay: Cover gradient (18deg, bottom-dark to top-clear)    |   |
|  |                                                               |   |
|  |  +--- Content (centered) ---------------------------------+   |   |
|  |  |  [ROOT FURTHER Logo] (root-further-logo.png)           |   |   |
|  |  +--------------------------------------------------------+   |   |
|  +---------------------------------------------------------------+   |
|                                                                      |
|  +--- Awards Content (px:144, two-column layout) ---------------+   |
|  |                                                               |   |
|  |  +--- Section Title ---+                                      |   |
|  |  |  "Sun* annual awards 2025"                                 |   |
|  |  |  --- (gold divider) ---                                    |   |
|  |  |  "Hệ thống giải thưởng SAA 2025"                          |   |
|  |  +-------------------------+                                  |   |
|  |                                                               |   |
|  |  +--- Two-Column Layout ----------------------------------+   |   |
|  |  |                                                        |   |   |
|  |  |  +-- Sidebar (240px, sticky) --+  +-- Content ------+  |   |   |
|  |  |  |                             |  |                  |  |   |   |
|  |  |  |  [*] Top Talent       (act) |  |  +-- Card 1 --+ |  |   |   |
|  |  |  |  [ ] Top Project            |  |  | [Image]     | |  |   |   |
|  |  |  |  [ ] Top Project Leader     |  |  | [Title]     | |  |   |   |
|  |  |  |  [ ] Best Manager           |  |  | [Desc]      | |  |   |   |
|  |  |  |  [ ] Signature Creator      |  |  | [PrizeInfo] | |  |   |   |
|  |  |  |  [ ] MVP                    |  |  +-------------+ |  |   |   |
|  |  |  |                             |  |                  |  |   |   |
|  |  |  |  (sticky, top:100px)        |  |  +-- Card 2 --+ |  |   |   |
|  |  |  |                             |  |  | ...        | |  |   |   |
|  |  |  +-----------------------------+  |  +-------------+ |  |   |   |
|  |  |                                   |                  |  |   |   |
|  |  |                                   |  +-- Card 3 --+ |  |   |   |
|  |  |                                   |  | ...        | |  |   |   |
|  |  |                                   |  +-------------+ |  |   |   |
|  |  |                                   |                  |  |   |   |
|  |  |                                   |  ... (6 cards)   |  |   |   |
|  |  |                                   +------------------+  |   |   |
|  |  +--------------------------------------------------------+   |   |
|  +---------------------------------------------------------------+   |
|                                                                      |
|  +--- D1_SunKudos (Kudos Promo, full-width) --------------------+   |
|  |  BG: kudos-bg.png                                             |   |
|  |  Left: "Phong trào ghi nhận" / "Sun* Kudos" / desc / [CTA]   |   |
|  |  Right: Kudos logo illustration                               |   |
|  +---------------------------------------------------------------+   |
|                                                                      |
|  +--- 7_Footer (full-width, border-top) ------------------------+   |
|  |  [Logo]  [About SAA] [Awards Info] [Kudos] [Tiêu chuẩn]     |   |
|  |                          "Bản quyền thuộc về Sun* (c) 2025"   |   |
|  +---------------------------------------------------------------+   |
|                                                                      |
|  +--- 6_Widget Button (fixed, bottom-right) --------------------+   |
|  |  [Pen / SAA]  (pill, gold bg, 105x64)                        |   |
|  +---------------------------------------------------------------+   |
+=====================================================================+
```

### Award Detail Card Layout (ASCII)

```
+--- AwardDetailCard (horizontal layout, desktop) -------------------+
|                                                                     |
|  +--- Image Area ---+  +--- Content Area ----------------------+   |
|  |                   |  |                                       |   |
|  |   +----------+    |  |  Award Title (24px bold white)        |   |
|  |   |  336x336 |    |  |                                       |   |
|  |   | circular |    |  |  Description paragraph                |   |
|  |   |  glow    |    |  |  (16px regular white/70%)             |   |
|  |   |  image   |    |  |                                       |   |
|  |   +----------+    |  |  +--- PrizeInfo Rows ---------------+ |   |
|  |                   |  |  | [target] Số lượng giải: 02       | |   |
|  |                   |  |  | [diamond] Giá trị: 3,000,000 VND | |   |
|  |                   |  |  | [license] Chi tiết giải thưởng >> | |   |
|  |                   |  |  +----------------------------------+ |   |
|  +-------------------+  +---------------------------------------+   |
|                                                                     |
+---------------------------------------------------------------------+
```

---

## Component Style Details

### A1_Header - Navigation Bar (Reuse from Homepage)

| Property | Value | CSS |
|----------|-------|-----|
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

> **Note**: Identical to Homepage header. On this page, "Awards Information" nav link is in the selected state (gold, underline). Reuse `<AppHeader />` component.

---

### AwardsHero - Simplified Hero Section

| Property | Value | CSS |
|----------|-------|-----|
| width | 100% | `width: 100%` |
| height | ~400px | `height: 400px` (shorter than Homepage hero) |
| position | relative | `position: relative` |
| overflow | hidden | `overflow: hidden` |

**Background Image (hero-bg.png):**
| Property | Value | CSS |
|----------|-------|-----|
| position | absolute | `position: absolute; inset: 0` |
| object-fit | cover | `object-fit: cover` |
| object-position | center top | `object-position: center top` |

**Asset**: `assets/hero-bg.png` (same asset as Homepage)

**Cover Gradient Overlay:**
| Property | Value | CSS |
|----------|-------|-----|
| position | absolute, full-cover | `position: absolute; inset: 0` |
| background | `linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%)` | same |

**Hero Content Container:**
| Property | Value | CSS |
|----------|-------|-----|
| padding | 160px 144px 60px | `padding: 160px 144px 60px` |
| position | relative | `position: relative` |
| z-index | 5 | `z-index: 5` |
| display | flex | `display: flex` |
| align-items | flex-start | `align-items: flex-start` |

**Root Further Logo:**
| Property | Value | CSS |
|----------|-------|-----|
| width | 451px | `width: 451px` |
| height | auto | `height: auto` |

**Asset**: `assets/root-further-logo.png`

> **Note**: This hero is simplified compared to the Homepage. It does NOT include a countdown timer, event info, or CTA buttons. It only displays the colorful artwork background with the "ROOT FURTHER" logo text.

---

### Section Title - "Hệ thống giải thưởng SAA 2025"

| Property | Value | CSS |
|----------|-------|-----|
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 16px | `gap: 16px` |
| align-items | flex-start | `align-items: flex-start` |
| margin-bottom | 48px | `margin-bottom: 48px` |
| padding | 0 144px | Within page padding context |

**Caption "Sun* annual awards 2025":**
| Property | Value | CSS |
|----------|-------|-----|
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
| width | 80px | `width: 80px` |
| height | 2px | `height: 2px` |
| background | #FFEA9E | `background-color: #FFEA9E` |

**Title "Hệ thống giải thưởng SAA 2025":**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 40px | `font-size: 40px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 52px | `line-height: 52px` |
| color | #FFEA9E | `color: #FFEA9E` |

> **Note**: The title color is gold (#FFEA9E) on this page, unlike the Homepage where the equivalent section title is white. This distinguishes the dedicated awards page title.

---

### AwardsSidebar - Sticky Sidebar Navigation

| Property | Value | CSS |
|----------|-------|-----|
| width | 240px | `width: 240px` |
| position | sticky | `position: sticky` |
| top | 100px | `top: 100px` (accounts for fixed header 80px + 20px gap) |
| align-self | flex-start | `align-self: flex-start` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 8px | `gap: 8px` |
| flex-shrink | 0 | `flex-shrink: 0` |

**Sidebar Nav Item (Normal State):**
| Property | Value | CSS |
|----------|-------|-----|
| padding | 12px 16px | `padding: 12px 16px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 12px | `gap: 12px` |
| border-left | 3px solid transparent | `border-left: 3px solid transparent` |
| border-radius | 0 8px 8px 0 | `border-radius: 0 8px 8px 0` |
| cursor | pointer | `cursor: pointer` |
| transition | all 200ms ease | `transition: all 200ms ease` |

**Sidebar Nav Item Text (Normal):**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 600 | `font-weight: 600` |
| line-height | 24px | `line-height: 24px` |
| color | rgba(255, 255, 255, 0.7) | `color: rgba(255, 255, 255, 0.7)` |

**Sidebar Nav Item Icon (Normal):**
| Property | Value | CSS |
|----------|-------|-----|
| width | 20px | `width: 20px` |
| height | 20px | `height: 20px` |
| color | rgba(255, 255, 255, 0.7) | `color: rgba(255, 255, 255, 0.7)` |
| content | Target/crosshair icon | SVG icon component |

**Sidebar Nav Item States:**
| State | Text Color | Font Weight | Border Left | Icon Color | Background |
|-------|-----------|-------------|-------------|------------|------------|
| Normal | rgba(255,255,255,0.7) | 600 | 3px transparent | rgba(255,255,255,0.7) | transparent |
| Hover | #FFFFFF | 600 | 3px transparent | #FFFFFF | rgba(255,255,255,0.05) |
| Active | #FFEA9E | 700 | 3px solid #FFEA9E | #FFEA9E | rgba(255,234,158,0.08) |

**Sidebar Items List (6 items):**
1. Top Talent
2. Top Project
3. Top Project Leader
4. Best Manager
5. Signature 2025 Creator
6. MVP

> **Note**: The sidebar uses scrollspy behavior. As the user scrolls through award detail cards in the content area, the corresponding sidebar item becomes active. Clicking a sidebar item smooth-scrolls to the corresponding award card.

---

### AwardDetailCard - Individual Award Detail

Each award has a horizontal card layout with the award image on the left and content on the right.

**Card Container:**
| Property | Value | CSS |
|----------|-------|-----|
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| align-items | flex-start | `align-items: flex-start` |
| gap | 40px | `gap: 40px` |
| padding | 40px 0 | `padding: 40px 0` |
| scroll-margin-top | 100px | `scroll-margin-top: 100px` (for scrollspy anchor offset) |

**Card Separator (between cards):**
| Property | Value | CSS |
|----------|-------|-----|
| width | 100% | `width: 100%` |
| height | 1px | `height: 1px` |
| background | rgba(255, 234, 158, 0.15) | `background: rgba(255, 234, 158, 0.15)` |

---

### AwardDetailCard - Image Area

| Property | Value | CSS |
|----------|-------|-----|
| width | 336px | `width: 336px` |
| height | 336px | `height: 336px` |
| flex-shrink | 0 | `flex-shrink: 0` |
| position | relative | `position: relative` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |

**Circular Glow Background:**
| Property | Value | CSS |
|----------|-------|-----|
| position | absolute | `position: absolute` |
| width | 100% | `width: 100%` |
| height | 100% | `height: 100%` |
| border-radius | 50% | `border-radius: 50%` |
| background | radial-gradient(circle, rgba(255,234,158,0.15) 0%, transparent 70%) | `background: radial-gradient(...)` |
| filter | blur(20px) | `filter: blur(20px)` |

**Award Icon Image:**
| Property | Value | CSS |
|----------|-------|-----|
| position | relative | `position: relative` |
| z-index | 2 | `z-index: 2` |
| width | ~280px | `width: 280px` |
| height | ~280px | `height: 280px` |
| object-fit | contain | `object-fit: contain` |

**Assets**: Each award has its own image:
- `assets/award-top-talent.png`
- `assets/award-top-project.png`
- `assets/award-top-project-leader.png`
- `assets/award-best-manager.png`
- `assets/award-signature-creator.png`
- `assets/award-mvp.png`

**Award BG (shared circular glow)**: `assets/award-bg.png`

---

### AwardDetailCard - Content Area

| Property | Value | CSS |
|----------|-------|-----|
| flex | 1 | `flex: 1` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 20px | `gap: 20px` |
| padding-top | 20px | `padding-top: 20px` |

**Award Title:**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 24px | `font-size: 24px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 32px | `line-height: 32px` |
| color | #FFFFFF | `color: #FFFFFF` |

**Award Description:**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 400 | `font-weight: 400` |
| line-height | 28px | `line-height: 28px` |
| color | rgba(255, 255, 255, 0.7) | `color: rgba(255, 255, 255, 0.7)` |

---

### PrizeInfo - Prize Information Rows

Container for prize detail rows displayed below the award description.

**Prize Info Container:**
| Property | Value | CSS |
|----------|-------|-----|
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 12px | `gap: 12px` |
| margin-top | 16px | `margin-top: 16px` |

**Prize Info Row (generic):**
| Property | Value | CSS |
|----------|-------|-----|
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 12px | `gap: 12px` |

**Prize Info Row - Icon:**
| Property | Value | CSS |
|----------|-------|-----|
| width | 24px | `width: 24px` |
| height | 24px | `height: 24px` |
| color | #FFEA9E | `color: #FFEA9E` |
| flex-shrink | 0 | `flex-shrink: 0` |

**Prize Info Row Types:**

1. **Số lượng giải thưởng (Prize Count):**

| Element | Value | CSS |
|---------|-------|-----|
| Icon | Target/crosshair icon (24x24) | SVG, color: #FFEA9E |
| Label | "Số lượng giải thưởng:" | Montserrat 16px/24px 500, white/70% |
| Value | "02" (bold gold badge) | Montserrat 16px/24px 700, #FFEA9E |
| Value container | background pill | `background: rgba(255,234,158,0.15); padding: 2px 10px; border-radius: 4px` |

2. **Giá trị giải thưởng (Prize Value):**

| Element | Value | CSS |
|---------|-------|-----|
| Icon | Diamond/gem icon (24x24) | SVG, color: #FFEA9E |
| Label | "Giá trị giải thưởng:" | Montserrat 16px/24px 500, white/70% |
| Value | e.g., "3,000,000 VND" | Montserrat 20px/28px 700, #FFEA9E |

3. **Chi tiết giải thưởng (Prize Details Link):**

| Element | Value | CSS |
|---------|-------|-----|
| Icon | License/document icon (24x24) | SVG, color: #FFEA9E |
| Text | "Chi tiết giải thưởng" | Montserrat 16px/24px 600, #FFEA9E |
| Arrow | Right-pointing chevron (16x16) | SVG, color: #FFEA9E |
| cursor | pointer | `cursor: pointer` |
| Hover | text underline | `text-decoration: underline` |

---

### D1_SunKudos - Sun* Kudos Promotion Section (Reuse from Homepage)

| Property | Value | CSS |
|----------|-------|-----|
| width | 100% | `width: 100%` |
| position | relative | `position: relative` |
| overflow | hidden | `overflow: hidden` |
| border-radius | 12px | `border-radius: 12px` |
| margin | 0 144px | Within the page padding context |

**Background Image:**
| Property | Value | CSS |
|----------|-------|-----|
| position | absolute, full-bleed | `position: absolute; inset: 0; object-fit: cover` |

**Asset**: `assets/kudos-bg.png`

**Content Block:**
| Property | Value | CSS |
|----------|-------|-----|
| padding | 60px 80px | `padding: 60px 80px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 24px | `gap: 24px` |
| position | relative | `position: relative` |
| z-index | 2 | `z-index: 2` |
| max-width | 60% | `max-width: 60%` |

**"Phong trào ghi nhận" Label:**
| Property | Value | CSS |
|----------|-------|-----|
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
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 40px | `font-size: 40px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 52px | `line-height: 52px` |
| color | #FFFFFF | `color: white` |

**Description Text:**
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 400 | `font-weight: 400` |
| line-height | 28px | `line-height: 28px` |
| color | rgba(255, 255, 255, 0.7) | `color: rgba(255, 255, 255, 0.7)` |

**"Chi tiết" CTA Button:**
| Property | Value | CSS |
|----------|-------|-----|
| Same as Homepage gold filled button style | - | - |

**Kudos Logo (right side):**
| Property | Value | CSS |
|----------|-------|-----|
| position | right-aligned | `position: absolute; right: 80px; top: 50%; transform: translateY(-50%)` |

**Asset**: `assets/kudos-logo.svg`

> **Note**: This section is identical to the Homepage Kudos section. Reuse `<KudosSection />` component directly.

---

### 7_Footer - Footer Bar (Reuse from Homepage)

| Property | Value | CSS |
|----------|-------|-----|
| width | 100% | `width: 100%` |
| padding | 40px 144px | `padding: 40px 144px` |
| border-top | 1px solid #2E3940 | `border-top: 1px solid #2E3940` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| background | #00101A | `background-color: #00101A` |

**Footer Nav Links:**
| Property | Value |
|----------|-------|
| Links | "About SAA 2025", "Awards Information", "Sun* Kudos", "Tiêu chuẩn chung" |
| Style | Montserrat 14px/20px 600, rgba(255,255,255,0.7) |
| Hover | color: #FFFFFF |
| Display | flex, row, gap: 32px |

**Copyright Text:**
| Property | Value | CSS |
|----------|-------|-----|
| content | "Bản quyền thuộc về Sun* (c) 2025" | - |
| font-family | Montserrat Alternates | `font-family: 'Montserrat Alternates', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| color | #FFFFFF | `color: white` |

> **Note**: Identical to Homepage footer. Reuse `<AppFooter />` component directly.

---

### 6_Widget Button - Floating Action Button (Reuse from Homepage)

| Property | Value | CSS |
|----------|-------|-----|
| width | 105px | `width: 105px` |
| height | 64px | `height: 64px` |
| background | #FFEA9E | `background-color: #FFEA9E` |
| border-radius | 32px | `border-radius: 32px` |
| position | fixed | `position: fixed` |
| bottom | 32px | `bottom: 32px` |
| right | 32px | `right: 32px` |
| z-index | 40 | `z-index: 40` |
| box-shadow | 0 4px 16px rgba(255,234,158,0.4) | `box-shadow: 0 4px 16px rgba(255,234,158,0.4)` |

---

## Component Hierarchy with Styles

```
Screen (bg: #00101A, 1440px wide, relative, overflow-x: hidden, min-h: screen)
|
+-- A1_Header (fixed top, z-50, h:80, px:144, py:12, bg:rgba(11,15,18,0.8), backdrop-blur)
|   +-- Frame (flex, items-center, justify-between, w:full)
|       +-- Logo (w:64, h:60) -- logo-saa.png
|       +-- Nav Links (flex, gap:8)
|       |   +-- "About SAA 2025" (normal state, white/70%)
|       |   +-- "Awards Information" (selected state, gold, underline)
|       |   +-- "Sun* Kudos" (normal state, white/70%)
|       +-- Right Controls (flex, items-center, gap:8)
|           +-- Language Selector
|           +-- Notification Bell
|           +-- User Avatar
|
+-- AwardsHero (relative, h:400px, overflow-hidden)
|   +-- BG Image (absolute inset-0, object-cover) -- hero-bg.png
|   +-- Cover Gradient (absolute inset-0, gradient 18deg)
|   +-- Content (relative, z-5, px:144, pt:160, pb:60)
|       +-- Root Further Logo (w:451, h:auto) -- root-further-logo.png
|
+-- Awards Content Section (px:144, py:80)
|   +-- Section Title (flex-col, gap:16, mb:48)
|   |   +-- "Sun* annual awards 2025" (16px 600, white/50%, uppercase, tracking-wide)
|   |   +-- Divider (80x2, gold)
|   |   +-- "Hệ thống giải thưởng SAA 2025" (40px 700, gold)
|   |
|   +-- Two-Column Layout (flex-row, gap:48)
|       +-- AwardsSidebar (w:240, sticky, top:100, flex-col, gap:8)
|       |   +-- SidebarItem "Top Talent" (active: gold, border-left gold)
|       |   |   +-- Icon (20x20, target icon)
|       |   |   +-- Text (16px 700, gold)
|       |   +-- SidebarItem "Top Project" (normal: white/70%)
|       |   +-- SidebarItem "Top Project Leader"
|       |   +-- SidebarItem "Best Manager"
|       |   +-- SidebarItem "Signature 2025 Creator"
|       |   +-- SidebarItem "MVP"
|       |
|       +-- Content Area (flex-1, flex-col, gap:0)
|           +-- AwardDetailCard #1 (flex-row, gap:40, py:40)
|           |   +-- Image Area (w:336, h:336, relative)
|           |   |   +-- Circular Glow BG (absolute, radial-gradient, blur)
|           |   |   +-- Award Icon Image (relative, z-2, 280x280)
|           |   +-- Content (flex-1, flex-col, gap:20, pt:20)
|           |       +-- Title "Top Talent" (24px 700, white)
|           |       +-- Description (16px 400, white/70%)
|           |       +-- PrizeInfo (flex-col, gap:12)
|           |           +-- Row: [target icon] "Số lượng giải thưởng:" "02"
|           |           +-- Row: [diamond icon] "Giá trị giải thưởng:" "3,000,000 VND"
|           |           +-- Row: [license icon] "Chi tiết giải thưởng" [arrow]
|           +-- Separator (w:100%, h:1px, gold/15%)
|           +-- AwardDetailCard #2 (same structure)
|           +-- Separator
|           +-- AwardDetailCard #3
|           +-- Separator
|           +-- AwardDetailCard #4
|           +-- Separator
|           +-- AwardDetailCard #5
|           +-- Separator
|           +-- AwardDetailCard #6
|
+-- D1_SunKudos (relative, mx:144, rounded-xl, overflow-hidden)
|   +-- BG Image (absolute, object-cover) -- kudos-bg.png
|   +-- Content (relative, z-2, p:60-80, flex-col, gap:24, max-w:60%)
|   |   +-- "Phong trào ghi nhận" (16px 600, white/50%, uppercase)
|   |   +-- "Sun* Kudos" (40px 700, white)
|   |   +-- Description (16px 400, white/70%)
|   |   +-- "Chi tiết" CTA (gold fill button)
|   +-- Kudos Logo (right side) -- kudos-logo.svg
|
+-- 7_Footer (border-top: 1px #2E3940, px:144, py:40, flex, items-center, justify-between)
|   +-- Logo (w:69, h:64) -- logo-saa.png
|   +-- Nav Links (flex, gap:32)
|   |   +-- "About SAA 2025" (14px 600, white/70%)
|   |   +-- "Awards Information"
|   |   +-- "Sun* Kudos"
|   |   +-- "Tiêu chuẩn chung"
|   +-- "Bản quyền thuộc về Sun* (c) 2025" (Montserrat Alternates 16/24 bold white)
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
| AwardsHero | height: auto; min-height: 280px; padding: 120px 16px 40px |
| Root Further Logo | width: 100%; max-width: 280px |
| Section Title | "Hệ thống giải thưởng SAA 2025" font-size: 28px; line-height: 36px; padding: 0 16px |
| AwardsSidebar | Hidden; replaced by horizontal scrollable tab bar at top of content area |
| Horizontal Tab Bar | display: flex; overflow-x: auto; gap: 8px; padding: 12px 16px; position: sticky; top: 80px; z-index: 10; background: #00101A; border-bottom: 1px solid rgba(255,234,158,0.15) |
| Tab Item | padding: 8px 16px; white-space: nowrap; border-radius: 20px; font-size: 14px |
| Tab Item (active) | background: rgba(255,234,158,0.15); color: #FFEA9E; font-weight: 700 |
| Two-Column Layout | flex-direction: column; gap: 0; padding: 0 16px |
| AwardDetailCard | flex-direction: column; gap: 24px |
| Award Image Area | width: 100%; max-width: 280px; height: auto; aspect-ratio: 1/1; margin: 0 auto |
| Award Title | font-size: 20px; line-height: 28px |
| Prize Value Large | font-size: 18px |
| D1_SunKudos | margin: 0 16px; padding: 32px 20px; flex-direction: column |
| Kudos Content | max-width: 100% |
| Kudos Logo | position: static; margin-top: 24px; width: 50% |
| 7_Footer | flex-direction: column; gap: 24px; padding: 24px 16px; text-align: center |
| Footer Nav | flex-wrap: wrap; justify-content: center; gap: 16px |
| 6_Widget Button | width: 80px; height: 52px; bottom: 16px; right: 16px |

#### Tablet (640px - 1023px)

| Component | Changes |
|-----------|---------|
| A1_Header | padding: 12px 48px |
| AwardsHero | height: 340px; padding: 140px 48px 48px |
| Root Further Logo | width: 350px |
| Section Title | font-size: 32px; line-height: 44px; padding: 0 48px |
| AwardsSidebar | width: 200px |
| Two-Column Layout | gap: 32px; padding: 0 48px |
| Award Image Area | width: 260px; height: 260px |
| Award Title | font-size: 22px; line-height: 30px |
| D1_SunKudos | margin: 0 48px |
| Kudos Content | max-width: 55% |
| 7_Footer | padding: 32px 48px |
| 6_Widget Button | Same as desktop |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| All | Use Figma design values as documented above |
| Container | max-width: 1440px; margin: 0 auto |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Nav Link | color, background-color | 150ms | ease-in-out | Hover |
| Sidebar Item | color, border-color, background-color | 200ms | ease | Hover / Scrollspy activation |
| Sidebar Active Indicator | border-left-color | 200ms | ease | Scrollspy activation |
| Award Detail Card | opacity, transform | 400ms | ease-out | Scroll into viewport (intersection observer) |
| Award Image Glow | opacity | 300ms | ease-in-out | Card enters viewport |
| Prize Info Row | opacity, transform(translateX) | 300ms | ease-out | Card enters viewport (staggered 100ms per row) |
| "Chi tiết giải thưởng" Link | color, transform | 150ms | ease-in-out | Hover (arrow shifts right 4px) |
| Kudos Section | opacity, transform | 400ms | ease-out | Scroll into viewport |
| Widget Button | background-color, transform, box-shadow | 150ms | ease-in-out | Hover |
| Language Chevron | transform (rotate) | 200ms | ease-in-out | Dropdown open/close |
| Background Image | opacity | 500ms | ease-out | Page load (fade in) |
| Smooth Scroll | scroll-behavior | 600ms | ease-in-out | Sidebar item click |

---

## Implementation Mapping

| Design Element | Tailwind Classes | React Component |
|----------------|-----------------|-----------------|
| Page Container | `relative min-h-screen bg-[#00101A] overflow-x-hidden` | `<AwardsPage />` at `/awards-information` |
| Header | `fixed top-0 w-full h-20 px-36 py-3 flex items-center justify-between bg-[#0B0F12]/80 backdrop-blur-sm z-50` | `<AppHeader />` (reuse) |
| Hero Section | `relative h-[400px] overflow-hidden` | `<AwardsHero />` |
| Hero BG Image | `absolute inset-0 object-cover object-top` | `<Image />` (next/image, priority) |
| Hero Gradient | `absolute inset-0` + inline gradient style | `<div />` |
| Hero Content | `relative z-[5] px-36 pt-40 pb-[60px] flex` | `<div>` |
| Root Further Logo | `w-[451px] h-auto` | `<Image />` |
| Section Title Container | `px-36 py-20 flex flex-col gap-4 mb-12` | Part of `<AwardsPage />` |
| Caption | `text-base font-semibold text-white/50 uppercase tracking-[2px]` | `<span>` |
| Gold Divider | `w-20 h-0.5 bg-[#FFEA9E]` | `<div>` |
| Page Title | `text-[40px] font-bold leading-[52px] text-[#FFEA9E]` | `<h1>` |
| Two-Column Layout | `flex gap-12` | `<div>` |
| Sidebar | `w-[240px] sticky top-[100px] self-start flex flex-col gap-2 shrink-0` | `<AwardsSidebar />` |
| Sidebar Item (normal) | `flex items-center gap-3 px-4 py-3 border-l-[3px] border-transparent rounded-r-lg text-base font-semibold text-white/70 cursor-pointer transition-all hover:text-white hover:bg-white/5` | `<SidebarItem />` |
| Sidebar Item (active) | `flex items-center gap-3 px-4 py-3 border-l-[3px] border-[#FFEA9E] rounded-r-lg text-base font-bold text-[#FFEA9E] bg-[#FFEA9E]/[0.08] cursor-pointer` | `<SidebarItem active />` |
| Content Area | `flex-1 flex flex-col` | `<div>` |
| Award Card Container | `flex gap-10 py-10 scroll-mt-[100px]` | `<AwardDetailCard />` |
| Card Separator | `w-full h-px bg-[#FFEA9E]/15` | `<div>` or `<hr>` |
| Award Image Area | `w-[336px] h-[336px] shrink-0 relative flex items-center justify-center` | `<div>` |
| Circular Glow | `absolute w-full h-full rounded-full bg-[radial-gradient(circle,rgba(255,234,158,0.15)_0%,transparent_70%)] blur-[20px]` | `<div>` |
| Award Icon | `relative z-[2] w-[280px] h-[280px] object-contain` | `<Image />` |
| Card Content | `flex-1 flex flex-col gap-5 pt-5` | `<div>` |
| Award Title | `text-2xl font-bold text-white` | `<h2>` |
| Award Description | `text-base leading-7 text-white/70` | `<p>` |
| Prize Info Container | `flex flex-col gap-3 mt-4` | `<PrizeInfo />` |
| Prize Row | `flex items-center gap-3` | `<div>` |
| Prize Icon | `w-6 h-6 text-[#FFEA9E] shrink-0` | SVG icon |
| Prize Label | `text-base font-medium text-white/70` | `<span>` |
| Prize Value | `text-base font-bold text-[#FFEA9E]` | `<span>` |
| Prize Value (large) | `text-xl font-bold text-[#FFEA9E]` | `<span>` |
| Prize Count Badge | `bg-[#FFEA9E]/15 px-2.5 py-0.5 rounded text-base font-bold text-[#FFEA9E]` | `<span>` |
| Prize Detail Link | `flex items-center gap-1 text-base font-semibold text-[#FFEA9E] cursor-pointer hover:underline` | `<a>` or `<Link>` |
| Kudos Section | `relative mx-36 rounded-xl overflow-hidden` | `<KudosSection />` (reuse) |
| Footer | `w-full px-36 py-10 border-t border-[#2E3940] flex items-center justify-between` | `<AppFooter />` (reuse) |
| Widget Button | `fixed bottom-8 right-8 z-40 w-[105px] h-16 bg-[#FFEA9E] rounded-full flex items-center justify-center gap-1 shadow-[0_4px_16px_rgba(255,234,158,0.4)] cursor-pointer hover:bg-[#FFF0B8] hover:-translate-y-0.5 transition-all` | `<WidgetButton />` (reuse) |

---

## Notes

- **Reusable Components**: This page reuses `<AppHeader />`, `<AppFooter />`, `<KudosSection />`, and `<WidgetButton />` from the Homepage. Only `<AwardsHero />`, `<AwardsSidebar />`, `<AwardDetailCard />`, and `<PrizeInfo />` are new components specific to this page.
- **Fonts**: Montserrat (weights 400, 500, 600, 700) and Montserrat Alternates (700) must all be loaded. Ensure weight 600 (`font-semibold`) is included in the Montserrat config since it is used extensively for sidebar items, prize labels, and links.
- **Scrollspy Behavior**: The sidebar uses Intersection Observer to detect which award detail card is currently in the viewport and highlights the corresponding sidebar item. The `scroll-margin-top: 100px` on each card accounts for the fixed header height.
- **Smooth Scroll**: Clicking a sidebar item triggers `scrollIntoView({ behavior: 'smooth' })` on the corresponding award card section. The card containers should have `id` attributes matching the sidebar navigation targets.
- **Sidebar Sticky Positioning**: The sidebar uses `position: sticky; top: 100px` to remain visible while the user scrolls through the award detail cards. On mobile, the sidebar transforms into a horizontal scrollable tab bar that sticks below the header.
- **Hero Differences from Homepage**: The awards hero is significantly shorter (~400px vs full viewport height) and contains only the background artwork with the "ROOT FURTHER" logo. It does NOT include countdown timer, event info, or CTA buttons.
- **Section Title Color**: The main page title "Hệ thống giải thưởng SAA 2025" uses gold (#FFEA9E) color, distinguishing it from the Homepage equivalent which uses white.
- **Award Detail Cards**: All 6 award cards share identical layout structure. Only the image asset, title text, description text, prize count, and prize value differ per card. The circular glow image is 336x336px on desktop and uses a radial gradient with blur to create the ethereal glow effect around the award icon.
- **Prize Info Icons**: Three distinct icon types are used: target/crosshair for prize count, diamond/gem for prize value, and license/document for detail links. All icons render in gold (#FFEA9E).
- **Two-Column Layout Gap**: The gap between sidebar and content area is 48px on desktop, 32px on tablet. On mobile, the layout collapses to a single column.
- **Card Separators**: Thin horizontal lines (1px, gold at 15% opacity) separate consecutive award detail cards. The first card has no separator above it; the last card has no separator below it.
- **Color Contrast**: White text (#FFFFFF) on dark (#00101A) exceeds WCAG AA 4.5:1 ratio. Gold text (#FFEA9E) on dark (#00101A) also passes AA standards.
- **Background Assets**: Use `next/image` with `priority` for the hero background. Award card images and the Kudos background should use `loading="lazy"` since they are below the fold.
- **Nav State Management**: On this page, the "Awards Information" header nav link should be in the selected state (gold text with underline).
