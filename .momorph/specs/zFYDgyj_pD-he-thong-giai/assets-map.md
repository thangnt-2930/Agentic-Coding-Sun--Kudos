# Assets Map: Hệ thống giải (Awards Information)

| Asset File | Figma Node ID | Media Name | Format | Usage |
|-----------|---------------|------------|--------|-------|
| frame.png | 313:8436 | Frame Screenshot | PNG | Design reference |

## Reused Assets (from Homepage)

The following assets already exist in `public/assets/` from the Homepage implementation:
- `hero-bg.png` — Hero background artwork (same keyvisual)
- `logo-saa.png` — Header/Footer logo
- `award-top-talent.png` through `award-mvp.png` — Award category icons (reused in detail cards)
- `award-bg.png` — Award card glow background
- `kudos-bg.png` — Sun* Kudos section background
- `kudos-logo.svg` — Kudos logo
- `root-further-logo.png` — ROOT FURTHER branding

## Icon Components (inline SVG)

The following icons are referenced in award detail cards:
- Target icon (MM_MEDIA_Target, componentId: 214:1808) — used for "Số lượng giải thưởng" label
- Diamond icon (MM_MEDIA_Diamond, componentId: 214:1817) — used for "Giá trị giải thưởng" label
- License icon (MM_MEDIA_License, componentId: 214:1830) — used for award description detail

These should be implemented as inline SVG React components in `src/components/icons/`.

## Notes

- This page reuses the same hero artwork and award images as the Homepage — no new image assets needed.
- The sidebar navigation target icons reuse the same Target icon component.
- Three new icon components needed: TargetIcon, DiamondIcon, LicenseIcon.
