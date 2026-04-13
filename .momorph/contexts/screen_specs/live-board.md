# Screen: Sun* Kudos - Live Board

## Screen Info

| Property | Value |
|----------|-------|
| **Figma Frame ID** | MaZUn5xHXZ |
| **Figma Link** | [Figma](https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=MaZUn5xHXZ) |
| **Screen Group** | Main Application |
| **Status** | discovered |
| **Discovered At** | 2026-04-13 |
| **Last Updated** | 2026-04-13 |

---

## Description

The Sun* Kudos - Live Board is the main Kudos feature page of the SAA 2025 application. It allows authenticated users to browse, search, and send kudos to colleagues. The page is organized into several sections: a shared header with navigation, a hero banner with "KUDOS" branding and a search bar, a "Highlight Kudos" carousel showcasing featured kudos, a "Spotlight Board" section displaying top kudos recipients, a "Send Kudos" call-to-action, an "All Kudos" section listing all kudos entries with filtering/pagination, and a shared footer. This screen serves as the central hub for the kudos recognition system within the Sun Annual Awards platform.

---

## Navigation Analysis

### Incoming Navigations (From)

| Source Screen | Trigger | Condition |
|---------------|---------|-----------|
| Homepage SAA | Click "Sun* Kudos" nav link | Authenticated user |
| Homepage SAA | Click "ABOUT KUDOS" CTA button | Authenticated user |
| Homepage SAA | Click Kudos section "Chi tiet" button | Authenticated user |
| Awards Information | Click "Sun* Kudos" nav link | Authenticated user |
| Login | Click "Sun* Kudos" nav link (after auth) | Authenticated user |

### Outgoing Navigations (To)

| Target Screen | Trigger Element | Node ID | Confidence | Notes |
|---------------|-----------------|---------|------------|-------|
| Homepage SAA | Header "About SAA 2025" nav link | - | high | Standard header navigation |
| Awards Information | Header "Awards Information" nav link | - | high | Standard header navigation |
| Homepage SAA | Header SAA Logo click | - | high | Logo click returns to homepage |
| Kudos Detail / Send Kudos | "SEND KUDOS" button | - | medium | CTA button in Spotlight Board section |
| User Profile | Profile avatar in kudos card | - | low | Clicking a user avatar may navigate to their profile |
| Notification Panel | Header notification bell | - | high | Opens notification panel overlay |
| Language Dropdown | Header language selector | - | high | Opens language selection dropdown |
| Profile Dropdown | Header user profile icon | - | high | Opens profile dropdown menu |

### Navigation Rules
- **Back behavior**: Returns to previous page (browser history)
- **Deep link support**: Yes - `/kudos` or `/sun-kudos`
- **Auth required**: Yes

---

## Component Schema

### Layout Structure

```
+---------------------------------------------+
|              HEADER (shared)                 |
|  [Logo] [About SAA] [Awards] [Kudos]       |
|                    [Bell] [Lang] [Profile]  |
+---------------------------------------------+
|           HERO / KEY VISUAL                  |
|  [Background artwork with KUDOS branding]   |
|  [Search bar: "Search for a colleague..."]  |
+---------------------------------------------+
|       HIGHLIGHT KUDOS SECTION               |
|  [Caption] [Title: "HIGHLIGHT KUDOS"]       |
|  [Carousel of kudos cards with arrows]      |
|  [Pagination dots]                          |
+---------------------------------------------+
|       SPOTLIGHT BOARD SECTION               |
|  [Caption] [Title: "SPOTLIGHT BOARD"]       |
|  [Top recipients display / leaderboard]     |
+---------------------------------------------+
|           SEND KUDOS CTA                    |
|  [Button: "SEND KUDOS"]                     |
+---------------------------------------------+
|           ALL KUDOS SECTION                 |
|  [Title: "ALL KUDOS"]                       |
|  [Filter tabs / category selector]          |
|  [Kudos entry list]                         |
|    [Sender avatar + name + message]         |
|    [Receiver avatar + name]                 |
|    [Tags / categories]                      |
|    [Timestamp]                              |
|  [Load more / pagination]                   |
+---------------------------------------------+
|              FOOTER (shared)                 |
+---------------------------------------------+
```

### Component Hierarchy

```
Screen (Sun* Kudos - Live Board)
+-- Header (Organism) [shared]
|   +-- Logo (Atom)
|   +-- Navigation Links (Molecule)
|   |   +-- "About SAA 2025" (Atom)
|   |   +-- "Awards Information" (Atom)
|   |   +-- "Sun* Kudos" (Atom) [active state]
|   +-- NotificationBell (Atom)
|   +-- LanguageSelector (Molecule)
|   +-- UserProfileIcon (Atom)
+-- HeroSection (Organism)
|   +-- BackgroundImage (Atom) [KV artwork]
|   +-- KudosBranding (Molecule) [KUDOS logo/text]
|   +-- SearchBar (Molecule)
|       +-- SearchIcon (Atom)
|       +-- SearchInput (Atom)
+-- HighlightKudosSection (Organism)
|   +-- SectionCaption (Atom) ["Sun* Annual Awards 2025"]
|   +-- SectionTitle (Atom) ["HIGHLIGHT KUDOS"]
|   +-- KudosCarousel (Organism)
|   |   +-- KudosCard (Molecule) [x3-4 visible]
|   |   |   +-- SenderInfo (Molecule)
|   |   |   +-- ReceiverInfo (Molecule)
|   |   |   +-- KudosMessage (Atom)
|   |   |   +-- KudosTags (Molecule)
|   |   +-- CarouselArrowLeft (Atom)
|   |   +-- CarouselArrowRight (Atom)
|   +-- PaginationDots (Molecule)
+-- SpotlightBoardSection (Organism)
|   +-- SectionCaption (Atom)
|   +-- SectionTitle (Atom) ["SPOTLIGHT BOARD"]
|   +-- SpotlightContent (Organism) [Top recipients display]
+-- SendKudosCTA (Molecule)
|   +-- SendKudosButton (Atom) ["SEND KUDOS"]
+-- AllKudosSection (Organism)
|   +-- SectionTitle (Atom) ["ALL KUDOS"]
|   +-- FilterTabs (Molecule)
|   +-- KudosList (Organism)
|   |   +-- KudosEntry (Molecule) [repeating]
|   |   |   +-- SenderAvatar (Atom)
|   |   |   +-- SenderName (Atom)
|   |   |   +-- KudosMessage (Atom)
|   |   |   +-- ReceiverInfo (Molecule)
|   |   |   +-- KudosTags (Molecule)
|   |   |   +-- Timestamp (Atom)
|   +-- LoadMoreButton (Atom) / Pagination (Molecule)
+-- Footer (Organism) [shared]
    +-- Logo (Atom)
    +-- FooterNavLinks (Molecule)
    +-- Copyright (Atom)
```

### Main Components

| Component | Type | Node ID | Description | Reusable |
|-----------|------|---------|-------------|----------|
| Header | Organism | - | Shared navigation bar with "Sun* Kudos" in active state | Yes (shared) |
| HeroSection | Organism | - | KUDOS branding with background artwork and search bar | No |
| SearchBar | Molecule | - | Search input for finding colleagues/kudos | Yes |
| HighlightKudosSection | Organism | - | Featured kudos carousel with navigation | No |
| KudosCard | Molecule | - | Individual kudos card showing sender, receiver, message, tags | Yes |
| KudosCarousel | Organism | - | Horizontal scrollable carousel of KudosCards | Yes |
| SpotlightBoardSection | Organism | - | Top kudos recipients leaderboard display | No |
| SendKudosButton | Atom | - | CTA button to send a new kudos | Yes |
| AllKudosSection | Organism | - | Full list of all kudos with filtering | No |
| KudosEntry | Molecule | - | Individual kudos entry in the all-kudos list | Yes |
| FilterTabs | Molecule | - | Category/filter tabs for kudos list | Yes |
| Footer | Organism | - | Shared footer with links and copyright | Yes (shared) |

---

## Form Fields (If Applicable)

| Field | Type | Required | Validation | Placeholder |
|-------|------|----------|------------|-------------|
| search | text | No | Min 1 char | "Search for a colleague..." |

### Validation Rules

```typescript
const schema = {
  search: z.string().optional(),
};
```

---

## API Mapping

### On Screen Load

| API | Method | Purpose | Response Usage |
|-----|--------|---------|----------------|
| /api/kudos/highlights | GET | Fetch highlighted/featured kudos | Populate Highlight Kudos carousel |
| /api/kudos/spotlight | GET | Fetch top kudos recipients for spotlight board | Populate Spotlight Board section |
| /api/kudos | GET | Fetch all kudos (paginated) | Populate All Kudos list |

### On User Action

| Action | API | Method | Request Body | Response |
|--------|-----|--------|--------------|----------|
| Search kudos | /api/kudos?search={query} | GET | Query param | Filtered kudos list |
| Load more kudos | /api/kudos?page={n} | GET | Query param | Next page of kudos |
| Filter by category | /api/kudos?category={cat} | GET | Query param | Filtered kudos list |
| Send kudos | /api/kudos | POST | `{receiverId, message, tags}` | Created kudos entry |
| Click carousel arrow | - | - | Client-side navigation | - |

### Error Handling

| Error Code | Message | UI Action |
|------------|---------|-----------|
| 401 | Unauthorized | Redirect to Login |
| 404 | Kudos not found | Show empty state message |
| 500 | Server error | Show error banner with retry |

---

## State Management

### Local State

| State | Type | Initial | Purpose |
|-------|------|---------|---------|
| searchQuery | string | "" | Search input value |
| activeFilter | string | "all" | Active filter tab in All Kudos section |
| currentCarouselPage | number | 0 | Current page in Highlight Kudos carousel |
| kudosList | array | [] | All kudos entries displayed |
| currentPage | number | 1 | Pagination state for All Kudos |
| isLoadingMore | boolean | false | Loading state for pagination |

### Global State (If Applicable)

| State | Store | Read/Write | Purpose |
|-------|-------|------------|---------|
| session | authStore | Read | Verify authentication |
| locale | i18n | Read | Language preference |
| unreadNotifications | notificationStore | Read | Notification bell badge count |

---

## UI States

### Loading State
- Show skeleton cards in Highlight Kudos carousel
- Show skeleton rows in Spotlight Board
- Show skeleton entries in All Kudos list
- Show loading spinner on "Load More" button when fetching next page

### Error State
- Inline error banner with retry button if API calls fail
- Empty search results message when no kudos match search query
- Network error toast notification

### Success State
- Kudos entries populate all sections
- Search results update dynamically
- Carousel navigation works smoothly
- "Send Kudos" confirmation toast after successful submission

### Empty State
- "No kudos found" message with illustration when search yields no results
- "Be the first to send kudos!" prompt if no kudos exist
- Empty spotlight board placeholder

---

## Accessibility

| Requirement | Implementation |
|-------------|----------------|
| Focus management | Auto-focus search bar when navigating to page |
| Keyboard navigation | Tab through search, carousel controls, kudos entries, pagination |
| Screen reader | ARIA labels on search input, carousel navigation, kudos cards |
| Carousel | `role="region"`, `aria-label="Highlight Kudos"`, arrow buttons with `aria-label` |
| Kudos cards | `role="article"`, descriptive content for sender/receiver/message |
| Search | `role="search"`, `aria-label="Search kudos"` |
| Color contrast | WCAG AA compliant for all text on dark background |

---

## Responsive Behavior

| Breakpoint | Layout Changes |
|------------|----------------|
| Mobile (<768px) | Single column layout, carousel shows 1 card at a time, stacked kudos entries |
| Tablet (768-1024px) | 2-column grid for cards, carousel shows 2 cards |
| Desktop (>1024px) | Full-width layout, carousel shows 3-4 cards, multi-column kudos entries |

---

## Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| --color-background | #00101A | Page background (dark) |
| --color-primary-gold | #D4A843 | CTA buttons, active nav, accents |
| --color-card-bg | rgba(255,255,255,0.05) | Kudos card background |
| --color-text-primary | #FFFFFF | Main text color |
| --color-text-secondary | #A0A0A0 | Secondary/muted text |

---

## Implementation Notes

### Dependencies
- Shared Header component (extend with "Sun* Kudos" active state)
- Shared Footer component
- Kudos API endpoints for data fetching
- Search/filter functionality
- Carousel/slider library or custom implementation

### Special Considerations
- The Highlight Kudos carousel needs touch/swipe support for mobile
- Search should be debounced (300ms) to avoid excessive API calls
- All Kudos list should use infinite scroll or "Load More" pagination
- Kudos cards should display sender/receiver avatars with fallback initials
- The "SEND KUDOS" button likely opens a modal or navigates to a kudos creation form
- Background artwork in hero section should be optimized with next/image

---

## Analysis Metadata

| Property | Value |
|----------|-------|
| Analyzed By | Screen Flow Discovery |
| Analysis Date | 2026-04-13 |
| Needs Deep Analysis | Yes |
| Confidence Score | Medium |

### Next Steps
- [ ] Get detailed design items via list_frame_design_items
- [ ] Extract styles via list_frame_styles
- [ ] Define kudos API contract with backend
- [ ] Review carousel interaction patterns with design team
- [ ] Confirm "Send Kudos" button target (modal vs. separate page)
