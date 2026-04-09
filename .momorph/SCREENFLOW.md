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
| Total Screens | 1 |
| Discovered | 1 |
| Remaining | 0 |
| Completion | 100% |

---

## Screens

| # | Screen Name | Screen ID | Figma Link | Status | Detail File | Predicted APIs | Navigations To |
|---|-------------|-----------|------------|--------|-------------|----------------|----------------|
| 1 | Login | GzbNeVGJHz | [Figma](https://www.figma.com/design/9ypp4enmFmdK3YAFJLIu6C?node-id=662:14387) | discovered | [spec.md](specs/GzbNeVGJHz-login/spec.md) | /auth/callback, Supabase signInWithOAuth | Homepage SAA, Language Dropdown |

---

## Navigation Graph

```mermaid
flowchart TD
    subgraph Auth["Authentication Flow"]
        Login[Login]
    end

    subgraph Main["Main Application"]
        HomepageSAA[Homepage SAA]
    end

    subgraph Overlays["Overlays"]
        LangDropdown[Language Dropdown]
    end

    Login -->|Google OAuth Success| HomepageSAA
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
        Homepage[Homepage SAA]
    end

    subgraph Auth["Supabase Auth"]
        GoogleOAuth[Google OAuth Provider]
        Session[Session Management]
    end

    Login -->|signInWithOAuth| GoogleOAuth
    GoogleOAuth -->|callback /auth/callback| Session
    Session -->|Set session cookie| Homepage
```

---

## Technical Notes

### Authentication Flow
- Google OAuth via Supabase Auth
- Session managed via Supabase SSR cookies (middleware.ts)
- Protected routes verified in Next.js middleware

### State Management
- Server state: Supabase Auth session
- Local state: Language preference (cookie)

### Routing
- Router: Next.js App Router
- Login page: `/` or `/login`
- Auth callback: `/auth/callback`
- Protected routes require authentication via middleware

---

## Discovery Log

| Date | Action | Screens | Notes |
|------|--------|---------|-------|
| 2026-04-09 | Initial discovery | Login | Started with authentication flow |

---

## Next Steps

- [ ] Discover Homepage SAA screen
- [ ] Discover Sun*Kudos - Live board screen
- [ ] Map complete navigation paths
- [ ] Review with design team
