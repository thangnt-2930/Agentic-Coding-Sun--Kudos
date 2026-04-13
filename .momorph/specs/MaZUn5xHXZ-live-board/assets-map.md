# Assets Map: Sun* Kudos - Live Board

| Asset File | Figma Node ID | Media Name | Format | Usage |
|-----------|---------------|------------|--------|-------|
| frame.png | 2940:13431 | Frame Screenshot | PNG | Design reference |
| kv-background.png | I2940:13432;2167:5141 | MM_MEDIA_KV Background | PNG | Hero section background artwork |
| kudos-logo.svg | 2940:13440 | MM_MEDIA_Kudos logo | SVG | Decorative KUDOS logo in hero section |

## Icons (Implement as Icon Components)

| Icon | Figma Node ID | Media Name | Format | Usage |
|------|---------------|------------|--------|-------|
| pen | I2940:13449;186:2759 | MM_MEDIA_Pen | SVG | Input bar prefix icon |
| search | I2940:13450;186:2759 | MM_MEDIA_Search | SVG | Spotlight search icon |
| chevron-left | I2940:13470;186:1420 | MM_MEDIA_Left | SVG | Carousel back arrow |
| chevron-right | I2940:13468;186:1420 | MM_MEDIA_Right | SVG | Carousel forward arrow |
| heart | I3127:21871;256:5171 | MM_MEDIA_Heart | SVG | Like/heart button |
| send | I3127:21871;256:5147 | MM_MEDIA_Send | SVG | Sent indicator (sender→receiver) |
| link | I3127:21871;256:5216;186:1441 | MM_MEDIA_Link | SVG | Copy link button |
| open-gift | I2940:13497;186:1766 | MM_MEDIA_Open Gift | SVG | "Mở quà" button icon |

## Hero Badges (User Gamification)

| Badge | Figma Node ID | Media Name | Format | Usage |
|-------|---------------|------------|--------|-------|
| new-hero | I3127:21871;256:4858;3106:17694 | MM_MEDIA_New Hero | PNG | "New Hero" badge on avatar |
| legend-hero | I3127:21871;256:4860;3106:17694 | MM_MEDIA_Legend Hero | PNG | "Legend Hero" badge on avatar |
| rising-hero | I3127:22053;256:4858;3106:17694 | MM_MEDIA_Rising Hero | PNG | "Rising Hero" badge on avatar |
| super-hero | I3127:22375;256:4858;3106:17694 | MM_MEDIA_Super Hero | PNG | "Super Hero" badge on avatar |

## Shared Assets (from other screens)

| Asset | Source | Usage |
|-------|--------|-------|
| logo-saa.png | Login screen (`public/assets/`) | Header logo |
| Footer logo | I2940:13522;342:1408;178:1030 | Footer SAA logo |

## Notes

- Header logo and footer logo already exist from Login/Homepage SAA implementation
- All SVG icons should be implemented as Icon Components, not `<img>` tags
- Hero badges are small PNG images that overlay on user avatars to indicate gamification level
- Sample images (MM_MEDIA_Sample Image) and avatars (MM_MEDIA_Avatar) are placeholder/demo content and should not be included as static assets — they represent user-uploaded content loaded from the database
- Chevron down icons for dropdown filters (MM_MEDIA_Down) should be implemented as Icon Components
