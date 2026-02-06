# Implementation Plan: Authentication & Secure API Access

**Branch**: `002-jwt-auth` | **Date**: 2026-02-05 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-jwt-auth/spec.md`

## Summary

Implement JWT-based authentication across the full stack: Better Auth on Next.js frontend for user registration/login and JWT issuance, FastAPI backend middleware for token verification, and authorization enforcement ensuring users can only access their own tasks. This feature secures the existing Task CRUD API from 001-core-backend.

## Technical Context

**Language/Version**: TypeScript (Next.js 16+), Python 3.11+ (FastAPI)
**Primary Dependencies**:
- Frontend: Next.js, Better Auth, better-auth/client
- Backend: FastAPI, PyJWT, python-jose
**Storage**: Neon PostgreSQL (user table via Better Auth, tasks table existing)
**Testing**: Jest (frontend), pytest (backend)
**Target Platform**: Web (browser + API server)
**Project Type**: Web application (frontend + backend)
**Performance Goals**: <5s login, <2s token verification
**Constraints**: Stateless JWT, shared secret, no session storage
**Scale/Scope**: 50 concurrent authenticated users

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Correctness Over Assumptions | ✅ PASS | All auth behavior defined in spec.md |
| II. Spec-Driven Development | ✅ PASS | Following /sp.specify → /sp.plan → /sp.tasks workflow |
| III. Security-First Architecture | ✅ ENFORCING | This feature implements security requirements |
| IV. Separation of Concerns | ✅ PASS | Auth layer isolated from business logic |
| V. Reproducibility | ✅ PASS | Environment variables, no hardcoded secrets |

| Security Requirement | Status | Notes |
|---------------------|--------|-------|
| SR-001: JWT required | ✅ IMPLEMENTING | Core feature goal |
| SR-002: JWT in middleware | ✅ IMPLEMENTING | FastAPI dependency |
| SR-003: Shared secret | ✅ IMPLEMENTING | BETTER_AUTH_SECRET/JWT_SECRET |
| SR-004: User data isolation | ✅ IMPLEMENTING | Token user_id vs route user_id |
| SR-005: 401 for no auth | ✅ IMPLEMENTING | Middleware rejection |
| SR-006: Prevent ID spoofing | ✅ IMPLEMENTING | Compare JWT user_id with URL |
| SR-007: No plaintext passwords | ✅ IMPLEMENTING | Better Auth handles hashing |
| SR-008: No secrets in code | ✅ ENFORCED | Environment variables only |

| Constraint | Status | Notes |
|------------|--------|-------|
| C-001: CRUD + auth | ✅ IMPLEMENTING | This feature completes auth |
| C-002: Multiple users | ✅ IMPLEMENTING | User registration + isolation |
| C-004: No shared sessions | ✅ ENFORCED | Stateless JWT |

**Gate Result**: PASS - This feature implements core security requirements

## Project Structure

### Documentation (this feature)

```text
specs/002-jwt-auth/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   └── auth-api.yaml
└── tasks.md             # Phase 2 output (/sp.tasks command)
```

### Source Code (repository root)

```text
frontend/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx         # Login page
│   │   └── signup/
│   │       └── page.tsx         # Registration page
│   ├── dashboard/
│   │   ├── layout.tsx           # Protected layout
│   │   └── page.tsx             # Task dashboard
│   └── api/
│       └── auth/
│           └── [...all]/
│               └── route.ts     # Better Auth API routes
├── lib/
│   ├── auth.ts                  # Better Auth client config
│   ├── auth-client.ts           # Client-side auth helpers
│   └── api-client.ts            # API client with auth headers
├── components/
│   ├── auth/
│   │   ├── login-form.tsx
│   │   ├── signup-form.tsx
│   │   └── logout-button.tsx
│   └── ui/                      # Shared UI components
├── middleware.ts                # Route protection
├── package.json
└── .env.local

backend/
├── app/
│   ├── auth/
│   │   ├── __init__.py
│   │   ├── jwt.py               # JWT decode/verify
│   │   └── dependencies.py      # Auth dependency injection
│   ├── api/
│   │   └── routes/
│   │       └── tasks.py         # Updated with auth
│   └── main.py                  # Updated with auth middleware
├── .env
└── requirements.txt             # Updated with PyJWT
```

**Structure Decision**: Full-stack web application. Frontend handles user-facing auth UI and token management. Backend verifies tokens and enforces authorization.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |

No constitution violations. Design follows standard JWT authentication patterns.

---

## Phase 0: Research Summary

See [research.md](./research.md) for detailed findings.

### Key Decisions

1. **JWT Library (Backend)**: Use `python-jose` with cryptography backend for HS256 verification
2. **Token Storage (Frontend)**: Better Auth handles cookies; also store in memory for API calls
3. **Token Payload**: Include `sub` (user_id), `email`, `exp` (expiration), `iat` (issued at)
4. **Auth Middleware Pattern**: FastAPI Depends() for route-level injection
5. **User ID Validation**: Compare JWT `sub` claim with URL `user_id` parameter
6. **Error Responses**: 401 for missing/invalid token, 403 for ownership mismatch (return 404 for security)

---

## Phase 1: Design Artifacts

### Data Model

See [data-model.md](./data-model.md) for complete entity definitions.

**User Entity** (managed by Better Auth):
- `id`: UUID (primary key)
- `email`: String (unique)
- `emailVerified`: Boolean
- `name`: String (optional)
- `image`: String (optional)
- `createdAt`: DateTime
- `updatedAt`: DateTime

**Session Entity** (managed by Better Auth):
- `id`: UUID (primary key)
- `userId`: UUID (foreign key)
- `token`: String (session token)
- `expiresAt`: DateTime

**JWT Token Payload**:
- `sub`: String (user_id)
- `email`: String
- `iat`: Number (issued at timestamp)
- `exp`: Number (expiration timestamp)

### API Contracts

See [contracts/auth-api.yaml](./contracts/auth-api.yaml) for Better Auth endpoints.

**Authentication Flow**:
1. User submits credentials → Better Auth `/api/auth/sign-up` or `/api/auth/sign-in`
2. Better Auth validates, creates session, returns JWT in cookie + response
3. Frontend stores JWT, includes in `Authorization: Bearer <token>` header
4. Backend validates JWT signature, extracts user_id
5. Backend compares JWT user_id with URL user_id, allows/denies

### Quickstart

See [quickstart.md](./quickstart.md) for setup instructions.

---

## Implementation Phases

### Phase 1: Backend JWT Verification
1. Add PyJWT dependency
2. Create JWT verification module
3. Create auth dependency for FastAPI
4. Update task routes to require authentication
5. Implement user_id validation (JWT vs URL)

### Phase 2: Frontend Setup
1. Initialize Next.js project
2. Install and configure Better Auth
3. Create auth API routes
4. Configure environment variables

### Phase 3: Authentication UI
1. Create signup page and form
2. Create login page and form
3. Create logout functionality
4. Add auth state management

### Phase 4: Protected Routes & API Client
1. Create middleware for route protection
2. Create API client with auth headers
3. Create protected dashboard layout
4. Integrate task operations with auth

### Phase 5: Integration & Validation
1. Test full authentication flow
2. Verify user isolation
3. Test error scenarios
4. Validate token expiration handling

---

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Secret mismatch between services | Medium | High | Document env vars, verify on startup |
| Token expiration UX issues | Medium | Medium | Implement token refresh, clear error messages |
| CORS issues with auth headers | Medium | Medium | Configure allowed origins/headers |
| JWT algorithm confusion attacks | Low | High | Explicitly specify HS256, reject others |

## Next Steps

Run `/sp.tasks` to generate the detailed task breakdown for implementation.
