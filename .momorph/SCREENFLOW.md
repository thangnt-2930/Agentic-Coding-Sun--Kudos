# Screen Flow Overview

## Project Info
- **Project Name**: Agentic Coding Hands-on (SAA 2025)
- **Figma File Key**: 9ypp4enmFmdK3YAFJLIu6C
- **Figma URL**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C
- **Created**: 2026-04-09
- **Last Updated**: 2026-04-21

---

## Discovery Progress

| Metric | Count |
|--------|-------|
| Total Screens | 7 |
| Discovered | 7 |
| Remaining | 0 |
| Completion | 100% |

**Last Updated**: 2026-04-22 — added Kudo Detail Modal (`kudo-detail-modal`).

---

## Screens

| # | Screen Name | Screen ID | Figma Link | Status | Detail File | Predicted APIs | Navigations To |
|---|-------------|-----------|------------|--------|-------------|----------------|----------------|
| 1 | Login | GzbNeVGJHz | [Figma](https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=662:14387) | discovered | [spec.md](specs/GzbNeVGJHz-login/spec.md) | /auth/callback, Supabase signInWithOAuth | Homepage SAA, Countdown, Language Dropdown |
| 2 | Countdown - Prelaunch | 8PJQswPZmU | [Figma](https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=2268:35127) | discovered | [spec.md](specs/8PJQswPZmU-countdown-prelaunch/spec.md) | (none - client-side only) | Homepage SAA |
| 3 | Homepage SAA | i87tDx10uM | [Figma](https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=2167:9026) | discovered | [spec.md](specs/i87tDx10uM-homepage-saa/spec.md) | (none predicted) | Awards Information, Sun* Kudos, Profile Dropdown, Notifications |
| 4 | Hệ thống giải (Awards Information) | zFYDgyj_pD | [Figma](https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=313:8436) | discovered | [spec.md](specs/zFYDgyj_pD-he-thong-giai/spec.md) | (none - static content) | Homepage, Sun* Kudos |
| 5 | Sun* Kudos - Live Board | MaZUn5xHXZ | [Figma](https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=2940:13431) | discovered | [spec.md](specs/MaZUn5xHXZ-live-board/spec.md) | GET /api/kudos, GET /api/kudos/highlights, GET /api/kudos/spotlight, POST /api/kudos, POST /api/kudos/:id/heart, GET /api/users/me/stats | Homepage SAA, Awards Information, Viết Kudo (Send Kudos Dialog), Secret Box Dialog, User Profile |
| 6 | Viết Kudo (Send Kudos Dialog) | ihQ26W78P2 | [Figma](https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=520:11602) | discovered | [spec.md](specs/ihQ26W78P2-viet-kudo/spec.md) | GET /api/users?search=, GET /api/awards, GET /api/hashtags, POST /api/uploads, POST /api/kudos | Sun* Kudos - Live Board, Homepage SAA, Awards Information |
| 7 | Kudo Detail Modal | kudo-detail-modal (no Figma frame — mockup screenshot only) | — | discovered | [spec.md](specs/kudo-detail-modal/spec.md) | GET /api/kudos/{id} (server-side via `getKudoById`), POST/DELETE /api/kudos/{id}/heart | Sun* Kudos - Live Board (close → /kudos, hashtag click → /kudos?hashtag=) |

---

## Navigation Graph

```mermaid
flowchart TD
    subgraph Auth["Authentication Flow"]
        Login[Login]
    end

    subgraph Prelaunch["Pre-Event"]
        Countdown[Countdown - Prelaunch]
    end

    subgraph Main["Main Application"]
        HomepageSAA[Homepage SAA]
        AwardsInfo[Awards Information]
        LiveBoard[Sun* Kudos - Live Board]
    end

    subgraph Overlays["Overlays"]
        LangDropdown[Language Dropdown]
        VietKudo[Viết Kudo - Send Kudos Dialog]
    end

    Login -->|Google OAuth Success + Event Not Started| Countdown
    Login -->|Google OAuth Success + Event Started| HomepageSAA
    Countdown -->|Countdown Reaches Zero| HomepageSAA
    Login -->|Click Language Selector| LangDropdown
    LangDropdown -->|Select Language| Login
    HomepageSAA -->|Logout| Login
    HomepageSAA -->|Click "Sun* Kudos" nav / CTA| LiveBoard
    HomepageSAA -->|Click "Awards Information" nav / award card| AwardsInfo
    AwardsInfo -->|Click "Sun* Kudos" nav| LiveBoard
    AwardsInfo -->|Click "About SAA 2025" nav| HomepageSAA
    LiveBoard -->|Click "About SAA 2025" nav| HomepageSAA
    LiveBoard -->|Click "Awards Information" nav| AwardsInfo
    LiveBoard -->|Click input bar / "SEND KUDOS" button| VietKudo
    VietKudo -->|Click "Hủy" / close| LiveBoard
    VietKudo -->|Submit "Gửi" success| LiveBoard
    VietKudo -->|Header "About SAA 2025"| HomepageSAA
    VietKudo -->|Header "Awards Information"| AwardsInfo
```

---

## Screen Groups

### Group: Authentication
| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| Login | Google OAuth authentication | App launch, Logout redirect |

### Group: Pre-Event
| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| Countdown - Prelaunch | Show time remaining until event starts | After login (if event not started) |

### Group: Main Application
| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| Homepage SAA | Main landing page and hub | After login/countdown |
| Awards Information | Award categories detail | Homepage nav/CTA, Live Board nav |
| Sun* Kudos - Live Board | Kudos recognition system - browse, search, send kudos | Homepage nav/CTA, Awards Info nav |

### Group: Overlays / Modals
| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| Viết Kudo (Send Kudos Dialog) | Compose and submit a new kudo (recipient, award, message, hashtags, images, anonymous) | Live Board input bar / "SEND KUDOS" button |
| Language Dropdown | Switch UI language | Header language button (any screen) |

---

## API Endpoints Summary

| Endpoint | Method | Screens Using | Purpose |
|----------|--------|---------------|---------|
| /auth/callback | GET | Login | Handle Google OAuth callback |
| Supabase signInWithOAuth | - | Login | Initiate Google OAuth flow |
| /api/kudos | GET | Live Board | Fetch all kudos (paginated, filterable, searchable) |
| /api/kudos/highlights | GET | Live Board | Fetch highlighted/featured kudos for carousel |
| /api/kudos/spotlight | GET | Live Board | Fetch top kudos recipients for spotlight board |
| /api/kudos | POST | Live Board, Viết Kudo | Send a new kudos to a colleague |
| /api/users?search= | GET | Viết Kudo | Autocomplete recipient search |
| /api/awards | GET | Viết Kudo | List awards for Giải field |
| /api/hashtags | GET | Viết Kudo | Suggested hashtags for picker |
| /api/uploads | POST | Viết Kudo | Upload attached images (max 5) |

---

## Data Flow

```mermaid
flowchart LR
    subgraph Client["Frontend"]
        Login[Login Screen]
        Countdown[Countdown Page]
        Homepage[Homepage SAA]
        LiveBoard[Sun* Kudos - Live Board]
        VietKudo[Viết Kudo Modal]
    end

    subgraph Auth["Supabase Auth"]
        GoogleOAuth[Google OAuth Provider]
        Session[Session Management]
    end

    subgraph API["Backend API"]
        KudosAPI[Kudos Service]
    end

    subgraph Config["Configuration"]
        EventDate[NEXT_PUBLIC_EVENT_START_DATE]
    end

    subgraph Storage["Data"]
        DB[(Database)]
    end

    Login -->|signInWithOAuth| GoogleOAuth
    GoogleOAuth -->|callback /auth/callback| Session
    Session -->|Set session cookie| Countdown
    Countdown -->|reads| EventDate
    Countdown -->|countdown = 0| Homepage
    Homepage -->|navigate| LiveBoard
    LiveBoard -->|GET /api/kudos| KudosAPI
    LiveBoard -->|GET /api/kudos/highlights| KudosAPI
    LiveBoard -->|GET /api/kudos/spotlight| KudosAPI
    LiveBoard -->|Open dialog| VietKudo
    VietKudo -->|GET /api/users?search=| KudosAPI
    VietKudo -->|GET /api/awards| KudosAPI
    VietKudo -->|GET /api/hashtags| KudosAPI
    VietKudo -->|POST /api/uploads| KudosAPI
    VietKudo -->|POST /api/kudos| KudosAPI
    KudosAPI --> DB
```

---

## Technical Notes

### Authentication Flow
- Google OAuth via Supabase Auth
- Session managed via Supabase SSR cookies (middleware.ts)
- Protected routes verified in Next.js middleware

### Pre-Event Flow
- Authenticated users see Countdown page if `NEXT_PUBLIC_EVENT_START_DATE` is in the future
- Countdown is fully client-side (no API needed)
- Auto-redirect to Homepage when countdown reaches zero

### State Management
- Server state: Supabase Auth session
- Local state: Language preference (cookie), countdown timer state
- Config: Event start date (environment variable)

### Routing
- Router: Next.js App Router
- Login page: `/login`
- Countdown page: `/countdown` (or `/` when event not started)
- Auth callback: `/auth/callback`
- Protected routes require authentication via middleware

---

## Discovery Log

| Date | Action | Screens | Notes |
|------|--------|---------|-------|
| 2026-04-09 | Initial discovery | Login | Started with authentication flow |
| 2026-04-09 | Continued | Countdown - Prelaunch | Pre-event countdown timer |
| 2026-04-09 | Continued | Homepage SAA | Main landing page with awards grid and kudos CTA |
| 2026-04-09 | Continued | Awards Information | Award categories detail page |
| 2026-04-13 | Continued | Sun* Kudos - Live Board | Kudos recognition system with search, highlights, spotlight, and all kudos |
| 2026-04-21 | Continued | Viết Kudo (Send Kudos Dialog) | Modal on top of Live Board for composing/sending a kudo (recipient, award, rich text, hashtags, images, anonymous) |

---

## Next Steps

- [x] Discover Homepage SAA screen
- [x] Discover Sun* Kudos - Live Board screen
- [x] Discover Viết Kudo (Send Kudos Dialog)
- [ ] Map complete navigation paths
- [ ] Verify all cross-screen navigation links
- [ ] Run API Spec mode to generate OpenAPI from discoveries
- [ ] Run Database mode to design schema
- [ ] Review with design team
