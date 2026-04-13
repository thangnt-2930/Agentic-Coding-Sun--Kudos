# Feature Specification: Sun* Kudos - Live Board

**Frame ID**: `2940:13431`
**Frame Name**: `Sun* Kudos - Live board`
**File Key**: `9ypp4enmFmdK3YAFJLIu6C`
**Created**: 2026-04-13
**Status**: Draft

---

## Overview

The Sun* Kudos Live Board is the main page of the Kudos feature within the SAA 2025 application. It serves as a real-time, social-feed-style board where authenticated users can send, receive, and browse appreciation messages ("kudos") to fellow Sun* employees. The page features a hero banner with a kudos submission prompt, a Highlight Kudos carousel showcasing the most-loved messages, an interactive Spotlight Board visualizing kudos recipients as a word cloud, and a comprehensive All Kudos feed with a statistics sidebar. The page also integrates a "Secret Box" gifting mechanism and a leaderboard of recent gift recipients.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View Live Board (Priority: P1)

An authenticated user navigates to the Sun* Kudos page and sees the full Live Board with all sections: hero banner, Highlight Kudos carousel, Spotlight Board, All Kudos feed, statistics sidebar, and footer.

**Why this priority**: This is the primary page of the Kudos feature. All authenticated users who click "Sun* Kudos" in the header land here.

**Independent Test**: Navigate to the Kudos page as an authenticated user and verify all major sections render correctly with data.

**Acceptance Scenarios**:

1. **Given** the user is authenticated, **When** they navigate to the Kudos page, **Then** they see the full page with Hero banner, Highlight Kudos carousel, Spotlight Board, All Kudos feed with sidebar, and Footer.
2. **Given** the user is not authenticated, **When** they attempt to access the Kudos page URL, **Then** they are redirected to the Login page.
3. **Given** the page loads, **When** the Hero section renders, **Then** the "Hệ thống ghi nhận và cảm ơn" title, decorative "KUDOS" branding, and the kudos submission input bar are visible.
4. **Given** the page loads, **When** the All Kudos section renders, **Then** kudos cards display with sender info, receiver info, timestamp, message content, attached images, hashtags, heart count, and copy link button.
5. **Given** the page loads, **When** the sidebar renders, **Then** the user sees their personal stats (kudos received, kudos sent, hearts received, secret boxes opened/unopened) and the "Mở quà" button.

---

### User Story 2 - Send a Kudos (Priority: P1)

An authenticated user clicks the input bar in the hero section to open the kudos submission dialog and sends an appreciation message to a colleague.

**Why this priority**: Sending kudos is the core action of this feature. Without it, the board has no new content.

**Independent Test**: Click the input bar, verify the dialog opens, fill in the required fields, and submit. Verify the new kudos appears in the feed.

**Acceptance Scenarios**:

1. **Given** the user is on the Live Board, **When** they click the input bar ("Hôm nay, bạn muốn gửi lời cảm ơn và ghi nhận đến ai?"), **Then** a Send Kudos dialog opens.
2. **Given** the Send Kudos dialog is open, **When** the user fills in the recipient, message, and hashtags, **Then** they can submit the kudos.
3. **Given** the user submits a valid kudos, **When** the submission succeeds, **Then** the kudos appears in the All Kudos feed and the dialog closes.
4. **Given** the user submits a kudos, **When** the submission succeeds, **Then** the sidebar stat "Số Kudos bạn đã gửi" increments by 1.

---

### User Story 3 - Browse Highlight Kudos (Priority: P1)

A user views the top 5 most-loved kudos in the Highlight Kudos carousel and navigates between them.

**Why this priority**: Highlighting the most-loved kudos drives engagement and showcases the best appreciation messages.

**Independent Test**: Scroll to the Highlight Kudos section, verify 5 cards exist, navigate using arrows and pagination, and verify content displays correctly.

**Acceptance Scenarios**:

1. **Given** the Highlight section is visible, **When** the carousel loads, **Then** it displays the top 5 kudos cards ranked by heart count.
2. **Given** a highlight card is displayed, **When** the user views it, **Then** they see sender avatar/name/badge, receiver avatar/name/badge, timestamp, message (3-line clamp), hashtags (max 5, 1 line), heart count, and copy link.
3. **Given** the user is viewing card 2 of 5, **When** they click the forward arrow (B.2.2), **Then** the carousel slides to card 3 and the pagination updates to "3/5".
4. **Given** the user is viewing card 1, **When** they see the back arrow (B.2.1), **Then** it is disabled.
5. **Given** the user is viewing card 5, **When** they see the forward arrow (B.2.2), **Then** it is disabled.
6. **Given** the user selects "Hashtag" filter (B.1.1), **When** they choose a hashtag from the dropdown, **Then** the carousel refreshes to show only highlighted kudos with that hashtag.
7. **Given** the user selects "Phòng ban" filter (B.1.2), **When** they choose a department, **Then** the carousel refreshes to show only highlighted kudos from/to that department.

---

### User Story 4 - Interact with Kudos (Priority: P2)

A user interacts with kudos cards by liking (heart), copying the link, viewing attached images, and clicking hashtags.

**Why this priority**: Social interactions (likes, sharing) are key engagement features but secondary to viewing and sending.

**Independent Test**: Find a kudos card, click the heart button, click copy link, click an attached image, click a hashtag.

**Acceptance Scenarios**:

1. **Given** a kudos card with a heart button showing "10", **When** the user clicks the heart, **Then** the count increments to "11", the heart icon turns red (#F17676), and the like is persisted.
2. **Given** the user has already liked a kudos, **When** they click the heart again, **Then** the count decrements, the heart returns to grey, and the unlike is persisted.
3. **Given** a kudos card with a "Copy Link" button, **When** the user clicks it, **Then** the kudos URL (`/kudos/{id}`) is copied to clipboard and a toast "Link copied — ready to share!" appears. The URL MUST resolve even if the Kudos detail page is not yet built (redirect to Live Board with the kudos scrolled into view or highlighted).
4. **Given** a kudos card with attached images, **When** the user clicks a thumbnail, **Then** a fullscreen image viewer opens.
5. **Given** a kudos card with hashtags (e.g., "#Dedicated"), **When** the user clicks a hashtag, **Then** the All Kudos list filters to show only kudos with that hashtag.
6. **Given** a kudos card with a message longer than 5 lines, **When** it renders, **Then** the text is truncated with "..." and clicking the card opens the full detail view.
7. **Given** a kudos card with sender/receiver avatars, **When** the user hovers on an avatar, **Then** a profile preview popup appears. **When** they click the avatar or name, **Then** they navigate to that user's profile page.

---

### User Story 5 - Explore Spotlight Board (Priority: P2)

A user explores the interactive Spotlight Board which visualizes kudos recipients as a word cloud / interactive diagram.

**Why this priority**: The Spotlight Board provides a unique visualization but is supplementary to the core feed experience.

**Independent Test**: Scroll to the Spotlight Board, verify the word cloud renders with user names, search for a user, and test pan/zoom.

**Acceptance Scenarios**:

1. **Given** the Spotlight section loads, **When** it renders, **Then** a word cloud/diagram displays user names with varying sizes based on kudos count, and the total "388 KUDOS" (dynamic count) is shown.
2. **Given** the Spotlight Board is visible, **When** the user types a name in the search bar (B.7.3), **Then** the matching user is highlighted in the word cloud.
3. **Given** the Spotlight Board is visible, **When** the user clicks the Pan/Zoom toggle (B.7.2), **Then** the interaction mode switches between panning and zooming.
4. **Given** the word cloud shows names, **When** the user clicks a name, **Then** they navigate to that user's kudos or profile.

---

### User Story 6 - View Personal Stats and Open Secret Box (Priority: P2)

A user views their personal kudos statistics in the sidebar and opens a Secret Box gift.

**Why this priority**: Gamification features (stats, gifts) drive retention but are secondary to the core kudos flow.

**Independent Test**: View the sidebar stats, verify all 5 metrics display, click "Mở quà", and verify the dialog opens.

**Acceptance Scenarios**:

1. **Given** the sidebar loads, **When** the user views it, **Then** they see: "Số Kudos bạn nhận được: {N}", "Số Kudos bạn đã gửi: {N}", "Số tim bạn nhận được: {N}", a divider, "Số Secret Box bạn đã mở: {N}", "Số Secret Box chưa mở: {N}".
2. **Given** the user has unopened Secret Boxes (N > 0), **When** they click "Mở quà" (D.1.8), **Then** the Secret Box opening dialog appears.
3. **Given** the user has 0 unopened Secret Boxes, **When** they view the "Mở quà" button, **Then** the button is disabled or shows a message that no boxes are available.
4. **Given** the sidebar shows "10 SUNNER NHẬN QUÀ MỚI NHẤT" (D.3), **When** it renders, **Then** a list of 10 users with their avatar, name, and gift description is shown.
5. **Given** a user in the gift recipients list, **When** the user clicks their name or avatar, **Then** they navigate to that user's profile.

---

### User Story 7 - Filter and Browse All Kudos (Priority: P2)

A user browses the All Kudos feed, which shows a paginated list of all kudos posts.

**Why this priority**: Browsing all kudos is important for discovery but the feed initially loads with default sorting.

**Independent Test**: Scroll to the All Kudos section, verify cards render, and test pagination.

**Acceptance Scenarios**:

1. **Given** the All Kudos section loads, **When** it renders, **Then** kudos cards are displayed in reverse chronological order (newest first).
2. **Given** the All Kudos section has more than one page of results, **When** the user scrolls near the bottom of the feed, **Then** the next batch of kudos loads automatically via infinite scroll (cursor-based pagination to avoid duplicates when new kudos are added at the top).
3. **Given** a kudos card in the All Kudos feed, **When** it renders, **Then** it shows sender info (avatar, name, star count, hero badge), receiver info (same structure), "sent" arrow icon, timestamp ("HH:mm - MM/DD/YYYY"), message content (5-line clamp), up to 5 attached image thumbnails, hashtags (max 5, 1 line), heart count with like button, and copy link button.

---

### User Story 8 - Navigate via Header (Priority: P3)

An authenticated user uses the header navigation bar to switch between SAA application pages.

**Why this priority**: Navigation is shared across pages and should already be implemented from the Homepage SAA.

**Independent Test**: Click each navigation link in the header and verify the correct page loads.

**Acceptance Scenarios**:

1. **Given** the user is on the Kudos Live Board, **When** they see the header, **Then** the "Sun* Kudos" link is in the selected/active state (gold color, underline).
2. **Given** the user clicks "About SAA 2025" or "Awards Information", **When** the navigation completes, **Then** they are taken to the respective page.
3. **Given** the user clicks the SAA logo, **When** the navigation completes, **Then** they are returned to the homepage.

---

### Edge Cases

- What happens when the user has no kudos (empty feed)? Display an empty state with a prompt to send the first kudos.
- What happens when the Highlight Kudos section has fewer than 5 items? Show only the available items and adjust pagination (e.g., "1/3").
- What happens when a user tries to send kudos to themselves? Validate and show an error message.
- What happens when the Spotlight Board has too many names to display? Limit the word cloud to the top N recipients and allow search for others.
- What happens when attached images fail to load? Show a placeholder/broken image icon.
- What happens when the user clicks "Copy Link" but clipboard access is denied? Show a fallback toast with the URL text for manual copying.
- What happens when the session expires while on the Live Board? Redirect to Login on the next API call.
- What happens when the Secret Box dialog fails to load? Show an error message with retry option.
- What happens when hashtag/department dropdown data fails to load? Show the dropdown with an error state and retry button.
- What happens when kudos message content contains special characters or emojis (e.g., ":D", "<3")? Render them as-is (text, not markdown).
- What happens when the user sends a new kudos while browsing? The new kudos should appear at the top of the All Kudos feed without requiring a full page refresh.
- What happens if two users like the same kudos simultaneously? Each user sees their own optimistic update; the server reconciles. If the server count differs from the optimistic count, update to the server value after the API response.
- What happens if the user rapidly clicks the heart button? Debounce the API call (300ms); only send one request for the final state. Do not allow the button to enter an inconsistent visual state during debounce.

---

## UI/UX Requirements *(from Figma)*

### Screen Components

| Component | Node ID | Description | Interactions |
|-----------|---------|-------------|--------------|
| Header | 2940:13433 | Fixed navigation bar (shared, "Sun* Kudos" active) | Sticky on scroll |
| A_KV Kudos | 2940:13437 | Hero banner with title + KUDOS branding | Decorative with interactive child |
| A.1_Button ghi nhận | 2940:13449 | Pill-shaped input bar with pen icon (left) and search icon (right), placeholder text | Click opens Send Kudos dialog |
| B_Highlight | 2940:13451 | Highlight Kudos section | Contains carousel + filters |
| B.1.1_Hashtag Filter | 2940:13459 | Dropdown to filter by hashtag | Click opens dropdown (linked frame: 1002:13013) |
| B.1.2_Phòng ban Filter | 2940:13460 | Dropdown to filter by department | Click opens dropdown (linked frame: 721:5684) |
| B.2_Carousel | 2940:13461 | Horizontal carousel of 5 highlight kudos | Arrow navigation |
| B.3_KUDO Highlight | 2940:13465 | Highlight kudos card (dark bg, white text) | Avatar hover/click, hashtag click |
| B.5_Pagination | 2940:13471 | Carousel page indicator ("2/5") + nav arrows | Click arrows to navigate |
| B.6_Spotlight Header | 2940:13476 | "SPOTLIGHT BOARD" section header | Static display |
| B.7_Spotlight | 2940:14174 | Interactive word cloud / name diagram | Pan, zoom, search, click names |
| B.7.3_Search | 2940:14833 | Search input for Spotlight board | Type to search users |
| C_All Kudos | 2940:13475 | All kudos section with feed + sidebar | Scrollable feed |
| C.3_KUDO Post | 3127:21871 | Kudos card (cream bg, dark text) | Heart, copy link, image click, hashtag click, avatar hover/click |
| C.4.1_Hearts | (inside C.3) | Heart/like button with count | Toggle like on click |
| C.4.2_Copy Link | (inside C.3) | Copy URL button | Copies to clipboard |
| D_Sidebar | 2940:13488 | Right sidebar with stats + gift recipients | Display + button |
| D.1_Stats | 2940:13489 | Personal kudos/hearts/secret box stats | Display only |
| D.1.8_Mở quà | 2940:13497 | Gold CTA button to open Secret Box | Click opens dialog (linked frame: 1466:7676) |
| D.2_Rank Upgrades | (within D) | "10 SUNNER CÓ SỰ THĂNG HẠNG MỚI NHẤT" — recent rank-up users | Avatar/name clickable |
| D.3_Gift Recipients | 2940:13510 | "10 SUNNER NHẬN QUÀ MỚI NHẤT" — recent gift recipients | Avatar/name clickable |
| Footer | 2940:13522 | Shared footer component | Nav link clicks |

### Navigation Flow

- **From**: Homepage SAA (via header "Sun* Kudos" link or Kudos CTA button) / Awards Information page (via header "Sun* Kudos" link)
- **To**: User Profile (via avatar/name click) / Send Kudos Dialog (via input bar click) / Secret Box Dialog (via "Mở quà" button) / Homepage SAA (via header "About SAA 2025") / Awards Information (via header link) / Kudos Detail (via card click) / Hashtag filter dropdown / Department filter dropdown
- **Triggers**: Input bar click, carousel arrow clicks, heart button click, copy link click, hashtag click, avatar/name hover+click (profile preview popup linked frame: 721:5827), "Mở quà" click (linked frame: 1466:7676), search input typing, pan/zoom toggle

### Visual Requirements

- **Background**: Dark (#00101A) with colorful artwork overlay in hero
- **Responsive breakpoints**: Mobile (< 640px), Tablet (640-1024px), Desktop (>= 1024px)
- **All Kudos layout**: 2 columns on desktop (feed + sidebar), single column on mobile/tablet
- **Highlight cards**: Dark background with white text (contrast with All Kudos cream cards)
- **All Kudos cards**: Cream background (#FFF8E1) with dark text
- **Animations/Transitions**:
  - Carousel slide transition (300ms ease-out)
  - Heart button toggle animation (200ms)
  - Input bar hover state (150ms ease-in-out)
  - Avatar hover ring effect (150ms)
- **Accessibility**:
  - WCAG 2.1 AA compliant contrast ratios for all text
  - Carousel: `role="region"`, `aria-label="Highlight Kudos"`, `aria-roledescription="carousel"`
  - Carousel items: `role="group"`, `aria-label="Kudo {N} of 5"`
  - Heart button: `aria-label="Like"`, `aria-pressed="true/false"`
  - Copy link button: `aria-label="Copy link"`
  - Spotlight Board: `aria-label="Kudos Spotlight Board"`, keyboard navigable
  - All interactive elements MUST have visible focus indicators
  - Image thumbnails: `alt` text describing the image content
  - Hashtag badges: `role="button"`, `aria-label="Filter by #{tag}"`
- **Detailed visual specs**: See `design-style.md` for complete color tokens, typography, spacing, and component styles

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display the Kudos Live Board with all sections (Hero, Highlight, Spotlight, All Kudos, Sidebar, Footer) to authenticated users.
- **FR-002**: System MUST protect the Kudos page route with authentication middleware, redirecting unauthenticated users to Login.
- **FR-003**: System MUST provide a pill-shaped input bar (A.1) that opens a Send Kudos dialog on click.
- **FR-004**: System MUST display the top 5 highlighted kudos (by heart count) in a carousel with left/right navigation and pagination ("N/5").
- **FR-005**: System MUST provide Hashtag and Department dropdown filters for the Highlight Kudos section. Filter options MUST be fetched from the database.
- **FR-006**: Carousel navigation arrows MUST disable at boundaries (first card: back disabled; last card: forward disabled).
- **FR-007**: System MUST display an interactive Spotlight Board showing kudos recipient names as a word cloud/diagram, with a dynamic total count ("N KUDOS").
- **FR-008**: Spotlight Board MUST support search by user name, pan/zoom interaction.
- **FR-009**: System MUST display All Kudos as a feed of cards with: sender info (avatar, name, star count, hero badge), receiver info, "sent" icon, timestamp, message content (5-line clamp), attached images (max 5), hashtags (max 5, 1-line), heart count + like button, and copy link button.
- **FR-010**: Each kudos card's heart button MUST toggle between liked (red) and unliked (grey) states, updating the count in real-time.
- **FR-011**: Each kudos card's "Copy Link" button MUST copy the kudos URL to clipboard and show a confirmation toast.
- **FR-012**: Clicking an avatar or user name MUST show a profile preview on hover and navigate to the user's profile on click.
- **FR-013**: Clicking a hashtag MUST filter the kudos list to show only kudos with that hashtag.
- **FR-014**: System MUST display a right sidebar with personal stats: kudos received, kudos sent, hearts received, secret boxes opened, secret boxes unopened.
- **FR-015**: Sidebar MUST include a "Mở quà" (Open Gift) button that opens the Secret Box dialog.
- **FR-016**: Sidebar MUST display "10 SUNNER NHẬN QUÀ MỚI NHẤT" — a list of the 10 most recent gift recipients with avatar, name, and gift description.
- **FR-016b**: Sidebar MUST display "10 SUNNER CÓ SỰ THĂNG HẠNG MỚI NHẤT" — a list of the 10 users who most recently achieved a rank/hero upgrade, with avatar, name, and new rank badge.
- **FR-017**: Highlight kudos card content MUST be clamped to 3 lines with "..." overflow. All Kudos card content MUST be clamped to 5 lines.
- **FR-018**: Attached images MUST display as square thumbnails (max 5), with click-to-open fullscreen viewer.
- **FR-019**: Header MUST show "Sun* Kudos" in the active/selected state (gold color, underline).

### Technical Requirements

- **TR-001**: Page MUST be a protected route, using Next.js middleware to verify Supabase Auth session.
- **TR-002**: Header and Footer MUST be reused as shared components (already implemented from Homepage SAA).
- **TR-003**: Kudos data MUST be fetched server-side with pagination support. Use React Server Components for initial data, with client-side fetching for pagination/filtering.
- **TR-004**: The Spotlight Board MUST use either HTML Canvas or SVG for the word cloud rendering. Consider a library like `d3-cloud` or a custom implementation.
- **TR-005**: Heart/like actions MUST use optimistic UI updates: update the count immediately, then sync with the server. Revert on failure.
- **TR-006**: Clipboard API for "Copy Link" MUST have a fallback for browsers that don't support `navigator.clipboard`.
- **TR-007**: All images (hero background, avatars, attached images) MUST use `next/image` for optimization.
- **TR-008**: All server-side code MUST be compatible with Cloudflare Workers runtime (no Node.js-only APIs).
- **TR-009**: The carousel MUST support touch swipe on mobile devices.
- **TR-010**: Dropdown filter data (hashtags, departments) MUST be fetched from the API and cached client-side.
- **TR-011**: Kudos cards in the feed SHOULD implement lazy loading (e.g., intersection observer) for images below the fold.
- **TR-012**: The stats sidebar data MUST be fetched for the authenticated user and refreshed when kudos are sent or Secret Boxes are opened.
- **TR-013**: Profile hover preview MUST be debounced to avoid excessive API calls.
- **TR-014**: Kudos submission data (recipient, message, hashtags) MUST be validated server-side using Zod schemas, per constitution requirements (Section IV).
- **TR-015**: User info blocks in kudos cards MUST display: avatar, full name, star count (hoa thị), department, and hero badge (New Hero / Rising Hero / Super Hero / Legend Hero) when applicable.

### Key Entities *(if feature involves data)*

- **Kudos**: `{ id: string, senderId: string, receiverId: string, sender: UserSummary, receiver: UserSummary, message: string, hashtags: string[], images: string[], heartCount: number, isLikedByCurrentUser: boolean, createdAt: Date }` — A single appreciation message from one user to another. API list responses MUST return populated `sender` and `receiver` objects (not just IDs) to avoid N+1 queries. `isLikedByCurrentUser` is resolved per-request for the authenticated user.
- **UserSummary** (embedded in Kudos): `{ id: string, name: string, avatarUrl: string, department: string, starCount: number, heroTitle: string | null }` — Lightweight user info for display in kudos cards.
- **User / Sunner**: `{ id: string, name: string, email: string, department: string, starCount: number, heroTitle: string, avatarUrl: string }` — Full user profile with gamification attributes.
- **Heart / Like**: `{ id: string, kudosId: string, userId: string, createdAt: Date }` — A like on a kudos.
- **SecretBox**: `{ id: string, userId: string, giftDescription: string, opened: boolean, openedAt: Date | null }` — A gift box earned by receiving kudos.
- **Hashtag**: `{ id: string, name: string }` — A tag that can be applied to kudos.
- **Department**: `{ id: string, name: string }` — An organizational unit.
- **User Session**: Supabase Auth session containing user ID, email, access token.

---

## State Management

### Local Component State
- **carouselIndex**: Number — Current index in the Highlight Kudos carousel (0-4).
- **highlightFilters**: `{ hashtag: string | null, department: string | null }` — Active filters for the Highlight section.
- **heartStates**: `Map<string, boolean>` — Optimistic like state per kudos ID.
- **spotlightSearchQuery**: String — Current search input for the Spotlight Board.
- **spotlightMode**: `'pan' | 'zoom'` — Current Spotlight Board interaction mode.
- **hashtagDropdownOpen**: Boolean — Hashtag dropdown visibility.
- **departmentDropdownOpen**: Boolean — Department dropdown visibility.
- **toastMessage**: String | null — Toast message for copy link confirmation.

### Global/Server State
- **session**: Supabase Auth session — Checked server-side by middleware.
- **kudosList**: Paginated list of Kudos objects — Fetched server-side, with client-side updates.
- **highlightKudos**: Top 5 Kudos by heart count — Fetched server-side.
- **spotlightData**: `{ totalKudos: number, recipients: Array<{ userId: string, name: string, kudosCount: number }> }` — Aggregated data for the word cloud. `kudosCount` determines text size in the visualization. Fetched server-side.
- **userStats**: `{ kudosReceived, kudosSent, heartsReceived, secretBoxOpened, secretBoxUnopened }` — Per-user statistics.
- **giftRecipients**: Latest 10 users who received gifts — Fetched server-side.
- **rankUpgrades**: Latest 10 users who achieved rank/hero upgrades — Fetched server-side.
- **hashtags**: List of all hashtags — Fetched and cached.
- **departments**: List of all departments — Fetched and cached.

### Loading & Error States
- **Page loading**: Server-side session check in middleware. Skeleton loaders for sections that require data.
- **Carousel loading**: Show skeleton cards while highlight kudos data loads.
- **Spotlight loading**: Show a loading indicator within the Spotlight Board container.
- **Kudos feed loading**: Show skeleton cards (4 placeholders matching the card layout).
- **Sidebar loading**: Show skeleton stat rows while user stats load.
- **Image loading**: Blur-up placeholder effect for hero background and attached images.
- **Error states**: Inline error banners with retry buttons for failed API calls. Do not block the entire page for partial failures.

---

## API Dependencies

| Endpoint | Method | Purpose | Status |
|----------|--------|---------|--------|
| (middleware auth check) | - | Verify Supabase session on page load | Exists (reuse from Login) |
| /api/kudos | GET | Fetch paginated kudos feed (supports `?page`, `?hashtag`, `?department`) | New |
| /api/kudos | POST | Create a new kudos (sender, receiver, message, hashtags, images) | New |
| /api/kudos/highlights | GET | Fetch top 5 kudos by heart count (supports `?hashtag`, `?department`) | New |
| /api/kudos/spotlight | GET | Fetch aggregated recipient data for word cloud | New |
| /api/kudos/:id/heart | POST | Like a kudos | New |
| /api/kudos/:id/heart | DELETE | Unlike a kudos | New |
| /api/users/me/stats | GET | Fetch authenticated user's kudos/hearts/secret box stats | New |
| /api/users/me/secret-box | POST | Open a Secret Box | New |
| /api/users/gift-recipients | GET | Fetch latest 10 gift recipients | New |
| /api/hashtags | GET | Fetch all available hashtags | New |
| /api/departments | GET | Fetch all departments | New |
| /api/users/:id/profile | GET | Fetch user profile for hover preview (avatar, name, dept, star count, hero title) | New |
| /api/users/rank-upgrades | GET | Fetch latest 10 users with rank/hero upgrades | New |

> Note: All endpoints return JSON. Pagination for `/api/kudos` uses **cursor-based pagination** (`?cursor={lastKudosId}&limit=10`) to ensure consistent results when new kudos are added at the top of the feed. Filtering by hashtag and department is done via query parameters. Heart actions use optimistic UI with debounce (300ms). The `/api/kudos` GET response shape: `{ data: Kudos[], nextCursor: string | null }` where each `Kudos` includes populated `sender` and `receiver` UserSummary objects.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Authenticated users land on the Live Board and see all sections rendered within 3 seconds.
- **SC-002**: Users can send a kudos via the dialog and see it appear in the feed within 2 seconds.
- **SC-003**: Highlight Kudos carousel displays the top 5 most-liked kudos with correct data and navigation.
- **SC-004**: Spotlight Board renders a word cloud with at least the top 50 kudos recipients.
- **SC-005**: Heart/like toggle works with optimistic UI and persists correctly to the backend.
- **SC-006**: "Copy Link" copies the correct URL and shows a confirmation toast.
- **SC-007**: Personal stats (kudos received/sent, hearts, secret boxes) are accurate and update after actions.
- **SC-008**: "Mở quà" opens the Secret Box dialog and correctly decrements the unopened count on success.
- **SC-009**: Page renders correctly across mobile (< 640px), tablet (640-1024px), and desktop (>= 1024px) viewports.
- **SC-010**: All interactive elements are fully keyboard-navigable with visible focus indicators.

---

## Out of Scope

- Send Kudos dialog contents and form (separate feature, only the trigger is in scope)
- Secret Box dialog contents and animation (separate feature, only the trigger is in scope)
- User Profile page (separate feature, only the navigation trigger is in scope)
- Profile hover preview popup contents (separate feature)
- Admin moderation of kudos content
- Real-time WebSocket/SSE push updates for new kudos (initial version uses polling or manual refresh)
- Kudos detail page (clicking a card to see full view — can be deferred)
- Notification bell contents
- Language selector functionality
- User profile dropdown menu actions

---

## Dependencies

- [x] Constitution document exists (`.momorph/constitution.md`)
- [ ] API specifications available (`.momorph/contexts/api-docs.yaml`)
- [ ] Database design completed (`.momorph/contexts/database-schema.sql`)
- [x] Screen flow documented (`.momorph/SCREENFLOW.md`)
- [x] Login screen implemented (authentication flow)
- [x] Homepage SAA implemented (shared Header/Footer components)
- [x] Awards Information implemented (navigation target)

---

## Notes

- The Header and Footer are shared components from the Homepage SAA. On this page, the "Sun* Kudos" nav link should be in the active/selected state (gold color with underline), replacing "About SAA 2025" as the active link.
- The Hero section uses a different background image (`kv-background.png`) from the Homepage SAA hero. The decorative "KUDOS" text uses the SVN-Gotham font, which is unique to this page.
- The Highlight Kudos carousel and All Kudos feed share the same Kudos data model but have different visual presentations: Highlight cards have a dark background with white text, while All Kudos cards use a cream (#FFF8E1) background with dark text.
- The Spotlight Board is the most technically complex component. It renders user names in a word cloud/scatter diagram format where size correlates to kudos count. Consider using SVG or Canvas for performance with large datasets.
- Hero badges (New Hero, Rising Hero, Super Hero, Legend Hero) are visual indicators of a user's gamification level. These are PNG images that overlay on the user avatar area.
- The "Secret Box" is a gamification feature: users earn secret boxes by receiving kudos, and they can open them to reveal gifts (physical or virtual). The "Mở quà" button in the sidebar triggers the opening dialog.
- The "10 SUNNER NHẬN QUÀ MỚI NHẤT" section provides social proof and excitement around the gifting feature.
- Vietnamese text content MUST use proper Unicode diacritics and should be managed via the i18n system for language switching support.
- The Kudos card displays up to 5 attached images as square thumbnails. Clicking opens a fullscreen image viewer (likely a modal/lightbox). The images are user-uploaded and should be optimized via `next/image`.
- Hashtags function as both display elements (showing the tag on a card) and filters (clicking a hashtag filters the feed). The hashtag styling uses a pill shape with red/gold background.
- The stats sidebar is positioned to the right of the feed on desktop. On mobile, it should move above or below the feed in a single-column layout.
- The carousel pagination ("2/5") format indicates current page / total pages. The carousel shows one card at a time with the full width of the content area.
