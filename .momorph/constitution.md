<!-- Sync Impact Report
Version change: N/A → 1.0.0 (initial creation)
Added sections:
  - Core Principles (8 principles: Clean Architecture, Next.js & Supabase,
    Responsive UI, OWASP Security, TDD, Performance, Error Handling, Code Review)
  - Technology Constraints
  - Development Workflow
  - Governance
Templates requiring updates:
  - .momorph/templates/plan-template.md ✅ (already has Constitution Compliance Check)
  - .momorph/templates/spec-template.md ✅ (already lists constitution as dependency)
  - .momorph/templates/tasks-template.md ✅ (inherits compliance from plan)
Follow-up TODOs: none
-->

# Agentic Coding Hands-on Constitution

## Core Principles

### I. Clean Architecture

- Every file MUST have a single responsibility. Maximum 200 lines per file; extract when exceeded.
- Source code MUST follow this structure: `src/app/` for routes and pages, `src/components/` for reusable UI components, `src/libs/` for shared utilities, `src/services/` for business logic, `src/types/` for TypeScript type definitions.
- Imports MUST use the `@/*` path alias defined in `tsconfig.json`. Circular imports are forbidden.
- File naming: kebab-case for modules (`user-service.ts`), PascalCase for React components (`UserCard.tsx`).
- Components MUST be organized by feature or domain, not by technical role.

### II. Next.js & Supabase Best Practices

- Pages MUST use React Server Components by default; add `'use client'` directive only when client-side interactivity is required.
- Data fetching MUST happen in Server Components or Route Handlers. NEVER call Supabase directly from Client Components.
- Supabase clients MUST be created via `src/libs/supabase/` helpers: `server.ts` for RSC and Route Handlers, `client.ts` for Client Components, `middleware.ts` for middleware.
- Route Handlers MUST be thin controllers delegating to service modules for business logic.
- Environment variables MUST use the `NEXT_PUBLIC_` prefix only for values that are safe to expose in the browser.

### III. Responsive & Accessible UI

- All pages MUST be responsive across mobile (< 640px), tablet (640px-1024px), and desktop (> 1024px) breakpoints.
- Styling MUST use TailwindCSS v4 utility classes and CSS custom properties defined in `globals.css`. Hard-coded color, spacing, or font values in components are forbidden.
- Images MUST use the `next/image` component with explicit `width`, `height`, and `alt` attributes.
- Interactive elements MUST be keyboard-navigable. All UI SHOULD meet WCAG 2.1 AA contrast ratios.
- Form inputs MUST have associated labels. Error states MUST be communicated to assistive technologies.

### IV. Secure Coding (OWASP)

- All user input MUST be validated on the server side before processing. Use Zod or equivalent schema validation.
- Secrets (API keys, service role keys) MUST NEVER be exposed to the client. Only `NEXT_PUBLIC_*` variables reach the browser.
- Authentication state MUST be verified via Supabase middleware on every protected route.
- Database queries MUST use parameterized queries via the Supabase client. Raw string concatenation for queries is forbidden.
- API responses MUST exclude sensitive fields using DTOs or explicit field selection.

### V. Test-Driven Development (TDD)

- Every new feature MUST have tests written before implementation code (Red-Green-Refactor cycle).
- Service modules MUST have unit tests covering success paths, failure paths, and edge cases.
- UI components SHOULD have integration tests for user interactions using React Testing Library or equivalent.
- All tests MUST pass in CI before any merge to `main`. Broken tests block deployment.

### VI. Performance & Optimization

- Pages MUST target Core Web Vitals thresholds: LCP < 2.5s, FID < 100ms, CLS < 0.1.
- Components MUST use lazy loading (`next/dynamic`) and code splitting for non-critical UI sections.
- Static assets and API responses SHOULD leverage Cloudflare edge caching where applicable.
- Client-side JavaScript bundle size MUST be minimized. Avoid importing entire libraries when only specific modules are needed.
- Images MUST be optimized with appropriate formats (WebP/AVIF) and responsive `sizes` attributes.

### VII. Error Handling & Observability

- All service functions MUST return structured error types rather than throwing untyped exceptions.
- User-facing errors MUST provide clear, actionable messages. Internal error details MUST NOT be exposed to clients.
- API Route Handlers MUST return consistent error response shapes with appropriate HTTP status codes.
- The application MUST degrade gracefully when external services (Supabase, third-party APIs) are unavailable.
- Structured logging SHOULD be used for server-side operations to enable debugging and monitoring.

### VIII. Code Review & Documentation

- All code changes MUST go through pull request review before merging to `main`.
- PR descriptions MUST reference the relevant spec or task ID and summarize the changes made.
- Complex business logic MUST include inline comments explaining the "why," not the "what."
- Public API endpoints and shared utility functions SHOULD have JSDoc documentation.
- Self-documenting code is preferred. Avoid redundant comments that merely restate the code.

## Technology Constraints

- **Runtime**: Cloudflare Workers via OpenNext. All server-side code MUST be compatible with the Workers runtime. Node.js-only APIs (`fs`, `child_process`, `net`, etc.) are forbidden.
- **Package manager**: Yarn 1.22.22 exclusively. Do not use npm or pnpm.
- **TypeScript**: Strict mode is enabled. The `any` type is forbidden; use `unknown` with type guards instead.
- **Linting**: ESLint 9 with `next/core-web-vitals` and `next/typescript` configs. All code MUST pass `yarn lint` with zero warnings.
- **Dependencies**: New dependencies MUST be justified in the implementation plan. Prefer Supabase built-in features and Next.js native capabilities over third-party alternatives.

## Development Workflow

- **Local setup**: Run `make up` to start Supabase containers, then `make dev` for the Next.js dev server with Turbopack.
- **Branch strategy**: Feature branches from `main`. One feature per branch. Branch names SHOULD follow the pattern `feature/<description>` or `fix/<description>`.
- **Code review**: All changes require PR review. PR descriptions MUST reference the spec or task ID.
- **Pre-merge checks**: `yarn lint` and all tests MUST pass. The build (`yarn build`) MUST succeed.
- **Deployment**: Staging via `yarn preview`, production via `yarn deploy`. Only the `main` branch deploys to production.

## Governance

- This constitution supersedes conflicting guidance in all other project documents.
- All implementation plans MUST pass the Constitution Compliance Check before development begins.
- Amendments require: (1) documented justification, (2) team review, (3) updated version number following semver.
- Refer to `.momorph/guidelines/frontend.md` and `.momorph/guidelines/backend.md` for detailed runtime development guidance.

**Version**: 1.0.0 | **Ratified**: 2026-04-09 | **Last Amended**: 2026-04-09
