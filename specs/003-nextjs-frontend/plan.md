# Implementation Plan: Frontend Web Application

**Branch**: `003-nextjs-frontend` | **Date**: 2026-02-05 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/003-nextjs-frontend/spec.md`

## Summary

Build a Next.js 16+ frontend application using App Router that provides a complete, secure UI for the Todo application. Integrates Better Auth for user authentication, communicates with the FastAPI backend via authenticated API calls, and provides full CRUD functionality for tasks with proper loading states, error handling, and mobile responsiveness.

## Technical Context

**Language/Version**: TypeScript 5.x, Next.js 16+
**Primary Dependencies**: Next.js, React 19+, Better Auth, Tailwind CSS
**Storage**: None (frontend is stateless, data from backend API)
**Testing**: Jest, React Testing Library (optional)
**Target Platform**: Web browsers (Chrome, Firefox, Safari, Edge)
**Project Type**: Web frontend (single-page application via App Router)
**Performance Goals**: <300ms page transitions, <5s initial load, <2s API operations
**Constraints**: Stateless frontend, all data from backend API, JWT authentication required
**Scale/Scope**: Single frontend app, 8 user stories, ~15 components

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Correctness Over Assumptions | ✅ PASS | All UI behavior defined in spec.md |
| II. Spec-Driven Development | ✅ PASS | Following /sp.specify → /sp.plan → /sp.tasks workflow |
| III. Security-First Architecture | ✅ PASS | Auth-aware routing, no sensitive data storage |
| IV. Separation of Concerns | ✅ PASS | UI layer separate from backend logic |
| V. Reproducibility | ✅ PASS | Environment variables, versioned deps |

| Security Requirement | Status | Notes |
|---------------------|--------|-------|
| SR-001: JWT required | ✅ ENFORCED | All API calls include token |
| SR-008: No secrets in code | ✅ ENFORCED | API URLs from environment |

| Constraint | Status | Notes |
|------------|--------|-------|
| C-001: CRUD + auth | ✅ IMPLEMENTING | Complete UI for all operations |
| C-002: Multiple users | ✅ IMPLEMENTING | Auth flow + user isolation |

**Gate Result**: PASS

## Project Structure

### Documentation (this feature)

```text
specs/003-nextjs-frontend/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output (UI state models)
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (component interfaces)
│   └── components.md
└── tasks.md             # Phase 2 output (/sp.tasks command)
```

### Source Code (repository root)

```text
frontend/
├── app/
│   ├── (auth)/
│   │   ├── layout.tsx           # Auth layout wrapper
│   │   ├── login/
│   │   │   └── page.tsx         # Login page
│   │   └── signup/
│   │       └── page.tsx         # Signup page
│   ├── (dashboard)/
│   │   ├── layout.tsx           # Protected layout
│   │   └── dashboard/
│   │       └── page.tsx         # Main task dashboard
│   ├── api/
│   │   └── auth/
│   │       └── [...all]/
│   │           └── route.ts     # Better Auth API routes
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Landing/redirect page
├── components/
│   ├── auth/
│   │   ├── signup-form.tsx
│   │   ├── login-form.tsx
│   │   └── logout-button.tsx
│   ├── tasks/
│   │   ├── task-list.tsx
│   │   ├── task-item.tsx
│   │   ├── task-form.tsx
│   │   └── empty-state.tsx
│   └── ui/
│       ├── button.tsx
│       ├── input.tsx
│       ├── card.tsx
│       └── loading-spinner.tsx
├── lib/
│   ├── auth.ts                  # Better Auth server config
│   ├── auth-client.ts           # Better Auth client instance
│   └── api-client.ts            # Authenticated API client
├── types/
│   └── task.ts                  # Task TypeScript types
├── middleware.ts                # Route protection
├── tailwind.config.ts
├── next.config.ts
├── package.json
├── tsconfig.json
└── .env.local
```

**Structure Decision**: Next.js App Router with route groups for auth and dashboard. Component-based architecture with clear separation between auth, task management, and UI primitives.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |

No constitution violations. Design follows standard Next.js App Router patterns.

---

## Phase 0: Research Summary

See [research.md](./research.md) for detailed findings.

### Key Decisions

1. **Better Auth Setup**: Use database adapter with Neon PostgreSQL for session storage
2. **API Client Pattern**: Centralized fetch wrapper with automatic token injection
3. **State Management**: React hooks (useState, useEffect) - no external state library needed
4. **Form Handling**: Controlled components with client-side validation
5. **Error Handling**: Toast notifications or inline error messages
6. **Routing Protection**: Next.js middleware for auth checks

---

## Phase 1: Design Artifacts

### Data Model

See [data-model.md](./data-model.md) for complete TypeScript type definitions.

**Task Type**:
```typescript
interface Task {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: "pending" | "completed";
  created_at: string;
  completed_at: string | null;
}
```

**UI State**:
```typescript
interface TaskListState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}
```

### Component Contracts

See [contracts/components.md](./contracts/components.md) for component prop interfaces.

### Quickstart

See [quickstart.md](./quickstart.md) for setup instructions.

---

## Implementation Phases

### Phase 1: Project Setup
1. Initialize Next.js project with TypeScript and Tailwind
2. Configure environment variables
3. Set up basic folder structure

### Phase 2: Better Auth Integration
1. Install Better Auth packages
2. Create auth server configuration
3. Create auth API routes
4. Set up auth client helpers

### Phase 3: Authentication UI
1. Create signup page and form
2. Create login page and form
3. Create logout functionality
4. Add auth state management

### Phase 4: Route Protection
1. Create middleware for protected routes
2. Create protected layout
3. Handle unauthenticated access

### Phase 5: API Client
1. Create authenticated API client
2. Implement error handling (401 redirect)
3. Add loading state utilities

### Phase 6: Task Management UI
1. Create task list component
2. Create task item component
3. Create task creation form
4. Add task editing functionality
5. Add task deletion with confirmation
6. Add task completion toggle

### Phase 7: Integration & Polish
1. Connect UI to API client
2. Add loading indicators
3. Add error handling
4. Test full user flow
5. Verify mobile responsiveness

---

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| CORS issues | Medium | High | Backend CORS configured for frontend origin |
| Token expiration UX | Medium | Medium | Handle 401, prompt re-login |
| State synchronization | Low | Medium | Refetch after mutations |
| Better Auth configuration | Medium | High | Follow official documentation carefully |

## Next Steps

Run `/sp.tasks` to generate the detailed task breakdown for implementation.
