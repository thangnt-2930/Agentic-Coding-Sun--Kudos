# Screen Flow Overview

## Project Info
- **Project Name**: Agentic Coding Hands-on (SAA 2025)
- **Figma File Key**: 9ypp4enmFmdK3YAFJLIu6C
- **Figma URL**: https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C
- **Created**: 2026-04-09
- **Last Updated**: 2026-04-09

---

## Discovery Progress

| Metric | Count |
|--------|-------|
| Total Screens | 4 |
| Discovered | 4 |
| Remaining | 0 |
| Completion | 100% |

---

## Screens

| # | Screen Name | Screen ID | Figma Link | Status | Detail File | Predicted APIs | Navigations To |
|---|-------------|-----------|------------|--------|-------------|----------------|----------------|
| 1 | Login | GzbNeVGJHz | [Figma](https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=662:14387) | discovered | [spec.md](specs/GzbNeVGJHz-login/spec.md) | /auth/callback, Supabase signInWithOAuth | Homepage SAA, Countdown, Language Dropdown |
| 2 | Countdown - Prelaunch | 8PJQswPZmU | [Figma](https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=2268:35127) | discovered | [spec.md](specs/8PJQswPZmU-countdown-prelaunch/spec.md) | (none - client-side only) | Homepage SAA |
| 3 | Homepage SAA | i87tDx10uM | [Figma](https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=2167:9026) | discovered | [spec.md](specs/i87tDx10uM-homepage-saa/spec.md) | (none predicted) | Awards Information, Sun* Kudos, Profile Dropdown, Notifications |
| 4 | Hệ thống giải (Awards Information) | zFYDgyj_pD | [Figma](https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=313:8436) | discovered | [spec.md](specs/zFYDgyj_pD-he-thong-giai/spec.md) | (none - static content) | Homepage, Sun* Kudos |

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
    end

    subgraph Overlays["Overlays"]
        LangDropdown[Language Dropdown]
    end

    Login -->|Google OAuth Success + Event Not Started| Countdown
    Login -->|Google OAuth Success + Event Started| HomepageSAA
    Countdown -->|Countdown Reaches Zero| HomepageSAA
    Login -->|Click Language Selector| LangDropdown
    LangDropdown -->|Select Language| Login
    HomepageSAA -->|Logout| Login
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

---

## API Endpoints Summary

| Endpoint | Method | Screens Using | Purpose |
|----------|--------|---------------|---------|
| /auth/callback | GET | Login | Handle Google OAuth callback |
| Supabase signInWithOAuth | - | Login | Initiate Google OAuth flow |

---

## Data Flow

```mermaid
flowchart LR
    subgraph Client["Frontend"]
        Login[Login Screen]
        Countdown[Countdown Page]
        Homepage[Homepage SAA]
    end

    subgraph Auth["Supabase Auth"]
        GoogleOAuth[Google OAuth Provider]
        Session[Session Management]
    end

    subgraph Config["Configuration"]
        EventDate[NEXT_PUBLIC_EVENT_START_DATE]
    end

    Login -->|signInWithOAuth| GoogleOAuth
    GoogleOAuth -->|callback /auth/callback| Session
    Session -->|Set session cookie| Countdown
    Countdown -->|reads| EventDate
    Countdown -->|countdown = 0| Homepage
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

---

## Next Steps

- [ ] Discover Homepage SAA screen
- [ ] Discover Sun*Kudos - Live board screen
- [ ] Map complete navigation paths
- [ ] Review with design team
