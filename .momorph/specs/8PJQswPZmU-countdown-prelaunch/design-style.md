# Design Style: Countdown - Prelaunch Page

**Frame ID**: `2268:35127`
**Frame Name**: `Countdown - Prelaunch page`
**Figma Link**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C
**Extracted At**: 2026-04-09

---

## Design Tokens

### Colors

| Token Name | Hex Value | Opacity | Usage |
|------------|-----------|---------|-------|
| --color-bg-primary | #00101A | 100% | Page background |
| --color-text-white | #FFFFFF | 100% | Title text, digit numbers, labels |
| --color-accent-gold | #FFEA9E | 100% | Digit box border |
| --color-gradient-start | #00101A | 100% | Bottom gradient (18deg) |
| --color-gradient-mid | rgba(0,18,29,0.46) | 46% | Mid gradient |
| --color-gradient-end | rgba(0,19,32,0) | 0% | Top gradient (transparent) |

### Typography

| Token Name | Font Family | Size | Weight | Line Height | Letter Spacing |
|------------|-------------|------|--------|-------------|----------------|
| --text-countdown-title | Montserrat | 36px | 700 (italic) | 48px | 0px |
| --text-countdown-digit | Digital Numbers | 73.73px | 400 | auto | 0% |
| --text-countdown-label | Montserrat | 36px | 700 | 48px | 0px |

### Spacing

| Token Name | Value | Usage |
|------------|-------|-------|
| --spacing-page-x | 144px | Main content horizontal padding |
| --spacing-page-y | 96px | Main content vertical padding |
| --spacing-section-gap | 120px | Gap between content sections |
| --spacing-title-to-timer | 24px | Gap between title and countdown timer |
| --spacing-unit-gap | 60px | Gap between countdown units (days/hours/min) |
| --spacing-digit-gap | 21px | Gap between two digit boxes in a unit |
| --spacing-digit-to-label | 21px | Gap between digit boxes and label text |

### Border & Radius

| Token Name | Value | Usage |
|------------|-------|-------|
| --radius-digit-box | 12px | Countdown digit box corners |
| --border-digit-box | 0.75px solid #FFEA9E | Digit box border (gold accent) |

### Shadows / Effects

| Token Name | Value | Usage |
|------------|-------|-------|
| --blur-digit-box | blur(24.96px) | Digit box backdrop blur (glassmorphism) |

---

## Layout Specifications

### Container

| Property | Value | Notes |
|----------|-------|-------|
| width | 1512px | Desktop design width |
| height | 1077px | Desktop design height |
| background | #00101A | Dark blue-black |
| overflow | hidden | Clip background image |

### Layout Structure (ASCII)

```
┌──────────────────────────────────────────────────────────────────────┐
│  Screen (1512x1077, bg: #00101A)                                     │
│                                                                      │
│  ┌─ BG Image (1512x1077, absolute, full-bleed) ─────────────────┐   │
│  │  Background artwork with colorful flowing shapes              │   │
│  └───────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  ┌─ Cover Gradient (absolute, full-cover) ───────────────────────┐   │
│  │  linear-gradient(18deg, #00101A 15.48%,                       │   │
│  │    rgba(0,18,29,0.46) 52.13%, rgba(0,19,32,0) 63.41%)        │   │
│  └───────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  ┌─ Bìa (px:144, py:96, flex-col center) ───────────────────────┐   │
│  │                                                               │   │
│  │  ┌─ Countdown time (flex-col center, gap:24) ────────────┐   │   │
│  │  │                                                        │   │   │
│  │  │  "Sự kiện sẽ bắt đầu sau"                             │   │   │
│  │  │  Montserrat 36px/48px bold italic, white, center         │   │   │
│  │  │                                                        │   │   │
│  │  │  ┌─ Time (flex-row, gap:60) ──────────────────────┐   │   │   │
│  │  │  │                                                 │   │   │   │
│  │  │  │  ┌─ Days ──┐   ┌─ Hours ─┐   ┌─ Minutes ─┐    │   │   │   │
│  │  │  │  │ [0][0]  │   │ [0][5]  │   │ [2][0]    │    │   │   │   │
│  │  │  │  │  DAYS   │   │  HOURS  │   │  MINUTES  │    │   │   │   │
│  │  │  │  └─────────┘   └─────────┘   └───────────┘    │   │   │   │
│  │  │  │                                                 │   │   │   │
│  │  │  └─────────────────────────────────────────────────┘   │   │   │
│  │  └────────────────────────────────────────────────────────┘   │   │
│  └───────────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────────┘
```

---

## Component Style Details

### BG Image - Background Artwork

| Property | Value |
|----------|-------|
| **Node ID** | 2268:35129 |
| width | 1512px |
| height | 1077px |
| position | absolute, full-bleed |
| content | Colorful flowing abstract artwork |

**Asset**: `assets/bg-image.png`

---

### Cover - Gradient Overlay

| Property | Value |
|----------|-------|
| **Node ID** | 2268:35130 |
| width | 1512px |
| height | 1077px |
| position | absolute, full-cover |
| background | `linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%)` |

> Note: This gradient is angled at 18deg (not 0deg or 90deg like the Login screen). It darkens the bottom-left and fades to transparent toward the top-right, ensuring the background artwork is visible in the upper-right while text remains readable.

---

### Title Text - "Sự kiện sẽ bắt đầu sau"

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2268:35137 | - |
| width | 1512px (full-width) | `width: 100%` |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 36px | `font-size: 36px` |
| font-weight | 700 | `font-weight: 700` |
| font-style | italic | `font-style: italic` |
| line-height | 48px | `line-height: 48px` |
| letter-spacing | 0px | `letter-spacing: 0` |
| color | #FFFFFF | `color: white` |
| text-align | center | `text-align: center` |

> **Note**: The title text uses Montserrat Bold Italic based on the visual reference. Ensure `next/font/google` loads the italic variant for weight 700.

---

### Countdown Timer Container

| Property | Value | CSS |
|----------|-------|-----|
| **Node ID** | 2268:35138 | - |
| width | 644px | `width: 644px` |
| height | 192px | `height: 192px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| gap | 60px | `gap: 60px` |
| align-items | center | `align-items: center` |

---

### Countdown Unit (Days / Hours / Minutes)

Each unit (1_Days, 2_Hours, 3_Minutes) has identical structure:

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | Days: 2268:35139, Hours: 2268:35144, Minutes: 2268:35149 | - |
| width | 175px | `width: 175px` |
| height | 192px | `height: 192px` |
| display | flex | `display: flex` |
| flex-direction | column | `flex-direction: column` |
| gap | 21px | `gap: 21px` |
| justify-content | center | `justify-content: center` |

**Digit Row** (two boxes side by side):
| Property | Value | CSS |
|----------|-------|-----|
| width | 175px | `width: 175px` |
| height | 123px | `height: 123px` |
| display | flex | `display: flex` |
| flex-direction | row | `flex-direction: row` |
| gap | 21px | `gap: 21px` |

---

### Digit Box (Glassmorphism Card)

| Property | Value | CSS |
|----------|-------|-----|
| **Component ID** | 186:2619 (reusable instance) | - |
| **Example Node IDs** | 2268:35141, 2268:35142, 2268:35146, 2268:35147, 2268:35151, 2268:35152 | - |
| width | 77px (76.8px actual) | `width: 77px` |
| height | 123px (122.88px actual) | `height: 123px` |
| position | relative | `position: relative` |

**Background layer** (pseudo-element or inner div — NOT on the container to avoid dimming the digit text):
| Property | Value | CSS |
|----------|-------|-----|
| border | 0.75px solid #FFEA9E | `border: 0.75px solid #FFEA9E` |
| border-radius | 12px | `border-radius: 12px` |
| opacity | 0.5 | `opacity: 0.5` (on background layer ONLY) |
| background | linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.1) 100%) | `background: linear-gradient(180deg, #FFF 0%, rgba(255,255,255,0.1) 100%)` |
| backdrop-filter | blur(24.96px) | `backdrop-filter: blur(24.96px)` |

> **CRITICAL**: The `opacity: 0.5` applies to the background rectangle ONLY, not the entire digit box container. The digit text inside MUST remain at full opacity (1.0). Implement using either: (a) an absolute-positioned inner `<div>` for the glassmorphism background with `opacity: 0.5`, or (b) use `bg-white/50` style approach where the gradient and border are on a pseudo-element.

**Digit Text** (inside box):
| Property | Value | CSS |
|----------|-------|-----|
| font-family | Digital Numbers | `font-family: 'Digital Numbers', monospace` |
| font-size | 73.73px | `font-size: 73.73px` |
| font-weight | 400 | `font-weight: 400` |
| color | #FFFFFF | `color: white` |
| text-align | left | `text-align: center` (override for centering in box) |

> **Note**: "Digital Numbers" is a specialty font that mimics LED/7-segment displays. It must be loaded as a custom font (Google Fonts or local file).

---

### Unit Label (DAYS / HOURS / MINUTES)

| Property | Value | CSS |
|----------|-------|-----|
| **Node IDs** | DAYS: 2268:35143, HOURS: 2268:35148, MINUTES: 2268:35153 | - |
| font-family | Montserrat | `font-family: 'Montserrat', sans-serif` |
| font-size | 36px | `font-size: 36px` |
| font-weight | 700 | `font-weight: 700` |
| line-height | 48px | `line-height: 48px` |
| letter-spacing | 0px | `letter-spacing: 0` |
| color | #FFFFFF | `color: white` |
| text-align | left | `text-align: left` |

---

## Component Hierarchy with Styles

```
Screen (bg: #00101A, 1512x1077, relative, overflow: hidden)
├── BG Image (absolute, full-bleed, object-cover)
├── Cover Gradient (absolute, full-cover, linear-gradient 18deg)
└── Bìa (relative, z-5, px:144, py:96, flex-col center center, gap:120, h:full)
    └── Countdown time (flex-col center, gap:24)
        ├── Title "Sự kiện sẽ bắt đầu sau" (Montserrat 36/48 bold italic white center)
        └── Time (flex-row, gap:60, w:644)
            ├── 1_Days (flex-col, gap:21, w:175, h:192)
            │   ├── Digit Row (flex-row, gap:21)
            │   │   ├── Digit Box (77x123, glassmorphism, border:#FFEA9E)
            │   │   │   └── "0" (Digital Numbers 73.73px white)
            │   │   └── Digit Box
            │   │       └── "0"
            │   └── "DAYS" (Montserrat 36/48 bold white)
            ├── 2_Hours (same structure)
            │   ├── Digit Row → "0" "5"
            │   └── "HOURS"
            └── 3_Minutes (same structure)
                ├── Digit Row → "2" "0"
                └── "MINUTES"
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
| Container | padding: 48px 16px |
| Title | font-size: 20px; line-height: 28px |
| Timer | flex-direction: row; gap: 16px |
| Digit Box | width: 48px; height: 77px; border-radius: 8px |
| Digit Text | font-size: 40px |
| Unit Label | font-size: 14px; line-height: 20px |

#### Tablet (640px - 1023px)

| Component | Changes |
|-----------|---------|
| Container | padding: 64px 48px |
| Title | font-size: 28px; line-height: 36px |
| Timer | gap: 32px |
| Digit Box | width: 60px; height: 96px |
| Digit Text | font-size: 56px |
| Unit Label | font-size: 24px; line-height: 32px |

#### Desktop (>= 1024px)

| Component | Changes |
|-----------|---------|
| All | Use Figma design values as documented above |

---

## Icon Specifications

| Icon Name | Node ID | Size | Format | Asset Path |
|-----------|---------|------|--------|------------|
| BG Image | 2268:35129 | 1512x1077 | PNG | assets/bg-image.png |

---

## Animation & Transitions

| Element | Property | Duration | Easing | Trigger |
|---------|----------|----------|--------|---------|
| Digit change | transform (flip/fade) | 300ms | ease-out | Every second/minute tick |
| Background | opacity | 300ms | ease-out | Page load |
| Digit box | backdrop-filter | - | - | Static (always active) |

---

## Implementation Mapping

| Design Element | Figma Node ID | Tailwind Classes | React Component |
|----------------|---------------|-----------------|-----------------|
| Screen Container | 2268:35127 | `relative h-screen bg-[#00101A] overflow-hidden` | `<CountdownPage />` |
| Background Image | 2268:35129 | `absolute inset-0 object-cover` | `<Image />` (next/image) |
| Gradient Overlay | 2268:35130 | `absolute inset-0` + inline gradient | `<div />` |
| Content Area | 2268:35131 | `relative z-[5] flex flex-col items-center justify-center h-full px-36 py-24` | `<main>` |
| Title | 2268:35137 | `text-4xl font-bold italic leading-[48px] text-white text-center font-montserrat` | `<h1>` |
| Timer Container | 2268:35138 | `flex gap-[60px] items-center` | `<CountdownTimer />` |
| Countdown Unit | 2268:35139 etc. | `flex flex-col gap-[21px] items-start justify-center` | `<CountdownUnit />` |
| Digit Box | 186:2619 | `relative w-[77px] h-[123px] flex items-center justify-center` (container) + inner bg div with `absolute inset-0 rounded-xl border-[0.75px] border-[#FFEA9E] opacity-50 backdrop-blur-[25px]` + gradient bg | `<DigitBox />` |
| Digit Text | - | `font-digital text-[73.73px] text-white` | `<span>` |
| Unit Label | 2268:35143 etc. | `text-4xl font-bold leading-[48px] text-white font-montserrat` | `<span>` |

---

## Notes

- "Digital Numbers" font must be loaded via Google Fonts or a local font file (not available in standard system fonts)
- The digit boxes use glassmorphism: semi-transparent gradient background with backdrop blur and a gold accent border
- The gradient overlay angle (18deg) differs from the Login screen's gradients — this creates a diagonal darkening effect from bottom-left to upper-right
- The countdown displays Days, Hours, and Minutes — no Seconds unit is shown in the design
- Each digit is displayed in its own glassmorphism box (2 boxes per unit = 6 boxes total)
- Background artwork should be the same colorful flowing abstract art used across the SAA 2025 application
