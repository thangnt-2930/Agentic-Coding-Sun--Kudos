# Design Style: Login

**Frame ID**: `662:14387`
**Frame Name**: `Login`
**Figma Link**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C
**Extracted At**: 2026-04-09

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-primary | #00101A | 100% | Page background, gradient base |
| --color-header-bg | #0B0F12 | 80% | Header background (semi-transparent) |
| --color-gradient-overlay-start | #00101A | 100% | Left gradient overlay start |
| --color-gradient-overlay-end | #00101A | 0% | Left gradient overlay end |
| --color-gradient-bottom-start | #00101A | 100% | Bottom gradient start |
| --color-gradient-bottom-end | #001320 | 0% | Bottom gradient end |
| --color-text-white | #FFFFFF | 100% | Body text, labels, footer text |
| --color-btn-login-bg | #FFEA9E | 100% | Login button background |
| --color-btn-login-text | #00101A | 100% | Login button text |
| --color-divider | #2E3940 | 100% | Footer top border |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-hero-desc | Montserrat | 20px | 700 | 40px | 0.5px |
| --text-btn-login | Montserrat | 22px | 700 | 28px | 0px |
| --text-lang-label | Montserrat | 16px | 700 | 24px | 0.15px |
| --text-footer | Montserrat Alternates | 16px | 700 | 24px | 0 (normal) |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-page-x | 144px | Main content horizontal padding |
| --spacing-header-x | 144px | Header horizontal padding |
| --spacing-header-y | 12px | Header vertical padding |
| --spacing-hero-top | 96px | Hero section top padding |
| --spacing-hero-bottom | 96px | Hero section bottom padding |
| --spacing-content-gap | 80px | Gap between key visual and text block |
| --spacing-text-gap | 24px | Gap between text and login button |
| --spacing-footer-x | 90px | Footer horizontal padding |
| --spacing-footer-y | 40px | Footer vertical padding |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-btn | 8px | Login button |
| --radius-lang-btn | 4px | Language selector button |
| --border-footer | 1px solid #2E3940 | Footer top divider |

### Shadows

| Token Name | Value | Usage |
|------------|-------|-------|
| (none) | - | No shadows in this screen |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 1440px | Desktop design width |
| height | 1024px | Desktop design height |
| background | #00101A | Dark blue-black |
| overflow | hidden | Clip background image |

### Layout Structure (ASCII)

```
┌─────────────────────────────────────────────────────────────────┐
│  Screen (1440x1024, bg: #00101A)                                │
│                                                                 │
│  ┌─ C_Keyvisual (1441x1022, z:1) ─────────────────────────┐    │
│  │  Background artwork image, full-bleed                    │    │
│  └──────────────────────────────────────────────────────────┘    │
│                                                                 │
│  ┌─ Gradient Overlay (left→right) ──────────────────────────┐   │
│  │  linear-gradient(90deg, #00101A 0%, #00101A 25.41%,      │   │
│  │                  rgba(0,16,26,0) 100%)                    │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─ Gradient Bottom (bottom→top) ───────────────────────────┐   │
│  │  linear-gradient(0deg, #00101A 22.48%,                    │   │
│  │                  rgba(0,19,32,0) 51.74%)                  │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─ A_Header (1440x80, px:144, py:12) ─────────────────────┐   │
│  │  bg: rgba(11,15,18,0.8), flex, space-between             │   │
│  │  ┌── A.1_Logo ──┐              ┌── A.2_Language ──┐      │   │
│  │  │ SAA Logo     │              │ [VN flag] VN [v] │      │   │
│  │  │ (52x48)      │              │ (108x56)         │      │   │
│  │  └──────────────┘              └──────────────────┘      │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─ B_Bia (px:144, py:96) ─────────────────────────────────┐   │
│  │  flex-col, gap:120px                                      │   │
│  │                                                           │   │
│  │  ┌─ B.1_Key Visual ─────────────────────────────────┐    │   │
│  │  │  "ROOT FURTHER" logo image (451x200)              │    │   │
│  │  └──────────────────────────────────────────────────┘    │   │
│  │                             gap: 80px                     │   │
│  │  ┌─ Frame 550 (pl:16) ──────────────────────────────┐   │   │
│  │  │  flex-col, gap:24px                                │   │   │
│  │  │                                                    │   │   │
│  │  │  ┌─ B.2_Content (480x80) ───────────────────────┐ │   │   │
│  │  │  │  "Bắt đầu hành trình của bạn cùng SAA 2025."  │ │   │   │
│  │  │  │  "Đăng nhập để khám phá!"                     │ │   │   │
│  │  │  │  Montserrat 20px/40px bold, white             │ │   │   │
│  │  │  └──────────────────────────────────────────────┘ │   │   │
│  │  │                          gap: 24px                 │   │   │
│  │  │  ┌─ B.3_Login Button (305x60) ──────────────────┐ │   │   │
│  │  │  │  bg:#FFEA9E, radius:8px, px:24 py:16         │ │   │   │
│  │  │  │  "LOGIN With Google" [G]                      │ │   │   │
│  │  │  │  Montserrat 22px/28px bold, #00101A           │ │   │   │
│  │  │  └──────────────────────────────────────────────┘ │   │   │
│  │  └────────────────────────────────────────────────────┘   │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─ D_Footer (px:90, py:40) ───────────────────────────────┐   │
│  │  border-top: 1px solid #2E3940, flex, center, center      │   │
│  │  "Bản quyền thuộc về Sun* © 2025"                      │   │
│  │  Montserrat Alternates 16px/24px bold, white             │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### A_Header - Navigation Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 662:14391 | - |
| width | 1440px | `width: 100%` |
| height | 80px | `height: 80px` |
| padding | 12px 144px | `padding: 12px 144px` |
| background | rgba(11, 15, 18, 0.8) | `background-color: rgba(11, 15, 18, 0.8)` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | space-between | `justify-content: space-between` |
| position | fixed top | `position: fixed; top: 0; left: 0` |
| z-index | 10 | `z-index: 10` |
| backdrop-filter | blur | `backdrop-filter: blur(8px)` (recommended for semi-transparent bg) |

> **Note**: Figma shows the header as `position: absolute`, but for implementation it SHOULD be `position: fixed` so it remains visible during any page scroll. The semi-transparent background (`rgba(11,15,18,0.8)`) is designed to allow the background artwork to show through, so `backdrop-filter: blur(8px)` is recommended for a polished glass effect.

---

### A.1_Logo - SAA 2025 Logo

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I662:14391;186:2166 | - |
| width | 52px | `width: 52px` |
| height | 56px | `height: 56px` |
| content | SAA 2025 logo image | `next/image` component |

**Asset**: `assets/logo-saa.png`

---

### A.2_Language - Language Selector Button

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | I662:14391;186:1601 | - |
| width | 108px | `width: 108px` |
| height | 56px | `height: 56px` |
| padding | 16px | `padding: 16px` |
| border-radius | 4px | `border-radius: 4px` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| gap | 2px | `gap: 2px` |
| cursor | pointer | `cursor: pointer` |

**Children:**
- Flag icon (24x24): `assets/flag-vn.svg`
- Label "VN": Montserrat 16px/24px bold, white
- Chevron down icon (24x24): dropdown arrow

**States:**
| State | Changes | CSS |
|-------|---------|-----|
| Default | transparent background | `background: transparent` |
| Hover | semi-transparent white highlight | `background: rgba(255, 255, 255, 0.1); cursor: pointer` |
| Active/Open | dropdown visible, chevron rotates | `background: rgba(255, 255, 255, 0.15)` + chevron `transform: rotate(180deg)` |
| Focus | visible outline | `outline: 2px solid rgba(255, 255, 255, 0.5); outline-offset: 2px` |

---

### B.1_Key Visual - Root Further Logo

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 662:14395 | - |
| width | 451px | `width: 451px` |
| height | 200px | `height: 200px` |
| content | "ROOT FURTHER" title image | `next/image` component |

**Asset**: `assets/root-further-logo.png`

---

### B.2_Content - Hero Description Text

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 662:14753 | - |
| width | 480px | `width: 480px` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 20px | `font-size: 20px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 40px | `line-height: 40px` |
| letter-spacing | 0.5px | `letter-spacing: 0.5px` |
| color | #FFFFFF | `color: white` |
| text-align | left | `text-align: left` |

**Content:**
- Line 1: "Bắt đầu hành trình của bạn cùng SAA 2025."
- Line 2: "Đăng nhập để khám phá!"

---

### B.3_Login - Google Login Button

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 662:14425 | - |
| width | 305px | `width: 305px` |
| height | 60px | `height: 60px` |
| padding | 16px 24px | `padding: 16px 24px` |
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
| content | "LOGIN With Google" | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 22px | `font-size: 22px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 28px | `line-height: 28px` |
| color | #00101A | `color: #00101A` |

**Google Icon** (24x24): `assets/google-icon.svg`

**Layout order** (flex-direction: row): `[Text: "LOGIN With Google"] [Google Icon]` — text on the left, icon on the right.

**States:**
| State | Changes | CSS |
|-------|---------|-----|
| Default | background: #FFEA9E | `background-color: #FFEA9E` |
| Hover | brighter background, subtle shadow | `background-color: #FFF0B8; box-shadow: 0 4px 12px rgba(255, 234, 158, 0.3); transform: translateY(-1px)` |
| Active | scale down slightly | `transform: scale(0.98); background-color: #F5E08E` |
| Disabled | dimmed, no interaction, loading spinner replaces Google icon | `opacity: 0.6; cursor: not-allowed; pointer-events: none` |
| Focus | visible outline for keyboard navigation | `outline: 2px solid #FFEA9E; outline-offset: 2px` |
| Loading | Google icon replaced by spinner, text changes to "Logging in..." | Same as Disabled + animated spinner |

---

### D_Footer - Footer Bar

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 662:14447 | - |
| width | 1440px | `width: 100%` |
| padding | 40px 90px | `padding: 40px 90px` |
| border-top | 1px solid #2E3940 | `border-top: 1px solid #2E3940` |
| display | flex | `display: flex` |
| align-items | center | `align-items: center` |
| justify-content | center | `justify-content: center` |

> **Note**: Figma component uses `justify-content: space-between`, but the footer has only one visible child (copyright text). For implementation, use `justify-content: center` to center the text. If additional footer links are added later, switch to `space-between`.

**Text:**
| Property | Value | CSS |
|----------|-------|-----|
| content | "Bản quyền thuộc về Sun* © 2025" | - |
| font-family | Montserrat Alternates | `font-family: 'Montserrat Alternates', sans-serif` |
| font-size | 16px | `font-size: 16px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 24px | `line-height: 24px` |
| color | #FFFFFF | `color: white` |
| text-align | center | `text-align: center` |

---

### Error Message - Auth Error Display

> **Note**: This component is not present in the Figma design (no error state in the frame). The following spec is derived from the constitution (VII. Error Handling) and existing design tokens.

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | N/A (not in Figma) | - |
| position | below B.3_Login button | `margin-top: 16px` |
| width | auto (max 480px) | `max-width: 480px` |
| padding | 12px 16px | `padding: 12px 16px` |
| background | rgba(239, 68, 68, 0.1) | `background-color: rgba(239, 68, 68, 0.1)` |
| border | 1px solid rgba(239, 68, 68, 0.3) | `border: 1px solid rgba(239, 68, 68, 0.3)` |
| border-radius | 8px | `border-radius: 8px` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 14px | `font-size: 14px` |
| font-weight | 500 | `font-weight: 500` |
| line-height | 20px | `line-height: 20px` |
| color | #FCA5A5 | `color: #FCA5A5` (light red on dark bg) |

**Accessibility:** `role="alert"`, `aria-live="polite"`

**Animation:** Fade-in on appear (`opacity: 0 → 1`, 200ms ease-out), auto-dismiss after 5 seconds with fade-out.

---

### Background Layers

**C_Keyvisual (Background Image)**
| Property | Value |
|----------|-------|
| **Node ID** | 662:14388 |
| width | 1441px |
| height | 1022px |
| position | absolute |
| content | Hero artwork background (full-bleed) |

**Rectangle 57 (Left Gradient Overlay)**
| Property | Value |
|----------|-------|
| **Node ID** | 662:14392 |
| background | `linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0,16,26,0) 100%)` |
| position | absolute, full-cover |

**Cover (Bottom Gradient)**
| Property | Value |
|----------|-------|
| **Node ID** | 662:14390 |
| background | `linear-gradient(0deg, #00101A 22.48%, rgba(0,19,32,0) 51.74%)` |
| position | absolute, full-cover |

---

## Component Hierarchy with Styles

```
Screen (bg: #00101A, 1440x1024, relative, overflow: hidden)
├── C_Keyvisual (absolute, full-bleed background image)
├── Rectangle 57 (absolute, left-to-right gradient overlay)
├── Cover (absolute, bottom-to-top gradient overlay)
├── A_Header (fixed top, z-10, h:80px, px:144, py:12, bg:rgba(11,15,18,0.8))
│   │  flex, items-center, justify-between
│   ├── A.1_Logo (w:52, h:56)
│   │   └── Image: logo-saa.png
│   └── A.2_Language (w:108, h:56, p:16, radius:4, flex, items-center, gap:2)
│       ├── Flag Icon (w:24, h:24) - flag-vn.svg
│       ├── Label "VN" (Montserrat 16/24 bold white)
│       └── Chevron Down (w:24, h:24)
│
├── B_Bia (relative, z-5, px:144, py:96, flex-col)
│   └── Frame 487 (flex-col, gap:80, justify-center)
│       ├── B.1_Key Visual (w:451, h:200)
│       │   └── Image: root-further-logo.png
│       └── Frame 550 (pl:16, flex-col, gap:24)
│           ├── B.2_Content (w:480)
│           │   └── Text: Montserrat 20/40 bold white
│           ├── B.3_Login (w:305, h:60, bg:#FFEA9E, radius:8, px:24, py:16)
│           │   ├── Text: "LOGIN With Google" (Montserrat 22/28 bold #00101A)
│           │   └── Google Icon (w:24, h:24) - google-icon.svg
│           └── AuthError (conditional, mt:16, max-w:480, bg:red-500/10, text:red-300)
│
└── D_Footer (absolute bottom, border-top:1px #2E3940, px:90, py:40)
    │  flex, items-center, justify-center
    └── Text: "Bản quyền thuộc về Sun* © 2025"
        (Montserrat Alternates 16/24 bold white)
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
| A_Header | padding: 12px 16px; height: auto |
| A.1_Logo | width: 40px; height: auto |
| A.2_Language | keep same size |
| B_Bia | padding: 48px 16px |
| B.1_Key Visual | width: 100%; max-width: 280px; height: auto |
| B.2_Content | width: 100%; font-size: 16px; line-height: 28px |
| B.3_Login | width: 100%; max-width: 305px |
| D_Footer | padding: 24px 16px; text-align: center |

#### Tablet (640px - 1023px)

| Component | Changes |
|-----------|---------|
| A_Header | padding: 12px 48px |
| B_Bia | padding: 64px 48px |
| B.1_Key Visual | width: 350px; height: auto |
| B.2_Content | width: 100%; max-width: 480px |
| D_Footer | padding: 32px 48px |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| All | Use Figma design values as documented above |
| Container | max-width: 1440px; margin: 0 auto |

---

## Icon Specifications

| Icon Name | Node ID | Size | Format | Asset Path |
|-----------|---------|------|--------|------------|
| SAA Logo | I662:14391;178:1033;178:1030 | 52x48 | PNG | assets/logo-saa.png |
| Vietnam Flag | I662:14391;186:1696;186:1821;186:1709 | 24x24 | SVG | assets/flag-vn.svg |
| Chevron Down | I662:14391;186:1696;186:1821;186:1441 | 24x24 | SVG | Icon component |
| Root Further Logo | 2939:9548 | 451x200 | PNG | assets/root-further-logo.png |
| Google Icon | I662:14426;186:1766 | 24x24 | SVG | assets/google-icon.svg |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Login Button | background-color, transform | 150ms | ease-in-out | Hover |
| Login Button | transform (scale) | 100ms | ease-in | Active/Click |
| Language Button | background-color | 150ms | ease-in-out | Hover |
| Language Chevron | transform (rotate) | 200ms | ease-in-out | Dropdown open/close |
| Error Message | opacity | 200ms | ease-out | Appear/dismiss |
| Background Image | opacity | 300ms | ease-out | Page load |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind Classes | React Component |
|----------------|---------------|-----------------|-----------------|
| Screen Container | 662:14387 | `relative min-h-screen bg-[#00101A] overflow-hidden` | `<LoginPage />` |
| Background Image | 662:14388 | `absolute inset-0 object-cover` | `<Image />` (next/image) |
| Left Gradient | 662:14392 | `absolute inset-0` + inline gradient | `<div />` with CSS gradient |
| Bottom Gradient | 662:14390 | `absolute inset-0` + inline gradient | `<div />` with CSS gradient |
| Header | 662:14391 | `fixed top-0 w-full h-20 px-36 py-3 flex items-center justify-between bg-[#0B0F12]/80 z-10` | `<Header />` |
| Logo | I662:14391;186:2166 | `w-[52px] h-[48px]` | `<Image />` |
| Language Selector | I662:14391;186:1601 | `flex items-center gap-0.5 p-4 rounded cursor-pointer` | `<LanguageSelector />` |
| Hero Section | 662:14393 | `relative z-[5] px-36 py-24 flex flex-col` | `<HeroSection />` |
| Key Visual | 662:14395 | `w-[451px] h-[200px]` | `<Image />` |
| Description | 662:14753 | `w-[480px] text-xl font-bold leading-10 text-white font-montserrat` | `<p>` |
| Login Button | 662:14425 | `w-[305px] h-[60px] bg-[#FFEA9E] rounded-lg px-6 py-4 flex items-center gap-2 cursor-pointer` | `<LoginButton />` |
| Button Text | I662:14426;186:1568 | `text-[22px] font-bold leading-7 text-[#00101A] font-montserrat` | `<span>` |
| Google Icon | I662:14426;186:1766 | `w-6 h-6` | `<GoogleIcon />` |
| Error Message | N/A | `mt-4 max-w-[480px] px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-lg text-sm text-red-300` | `<AuthError />` |
| Footer | 662:14447 | `absolute bottom-0 w-full px-[90px] py-10 border-t border-[#2E3940] flex items-center justify-center` | `<Footer />` |
| Footer Text | I662:14447;342:1413 | `text-base font-bold text-white font-montserrat-alternates` | `<span>` |

---

## Notes

- All colors should use CSS variables or Tailwind arbitrary values for consistency
- Font families (Montserrat, Montserrat Alternates) MUST be loaded via Google Fonts or local files
- Background artwork image should be placed in `public/assets/` and served via `next/image`
- The gradient overlays create a fade-to-dark effect on the left and bottom, ensuring text readability over the background image
- All icons MUST be implemented as Icon Components, not raw `<img>` or `<svg>` tags
- Ensure color contrast meets WCAG AA (4.5:1) - white text (#FFFFFF) on dark background (#00101A) passes
- Login button text (#00101A on #FFEA9E) passes WCAG AA contrast requirements
