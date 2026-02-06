# Research: Authentication & Secure API Access

**Feature**: 002-jwt-auth
**Date**: 2026-02-05
**Status**: Complete

## Research Questions

### RQ-001: Better Auth Configuration for Next.js

**Question**: How to configure Better Auth with JWT tokens in Next.js App Router?

**Decision**: Use Better Auth with JWT plugin, database adapter for Neon PostgreSQL

**Rationale**:
- Better Auth provides built-in JWT support via plugin
- Integrates seamlessly with Next.js App Router via catch-all route
- Handles password hashing, session management, and token issuance
- Database adapter stores users and sessions in PostgreSQL

**Alternatives Considered**:
1. NextAuth.js - Rejected: Better Auth is specified in constitution
2. Custom JWT implementation - Rejected: Reinventing the wheel, security risks
3. Auth0/Clerk - Rejected: External service, not self-hosted

**Implementation Pattern**:
```typescript
// lib/auth.ts
import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { Pool } from "pg";

export const auth = betterAuth({
  database: new Pool({ connectionString: process.env.DATABASE_URL }),
  plugins: [jwt()],
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
});
```

---

### RQ-002: JWT Verification in FastAPI

**Question**: Which library to use for JWT verification in Python FastAPI?

**Decision**: Use `python-jose` with cryptography backend

**Rationale**:
- Well-maintained library with good security track record
- Supports HS256 algorithm required for symmetric secret
- FastAPI documentation recommends python-jose
- Explicit algorithm specification prevents confusion attacks

**Alternatives Considered**:
1. PyJWT - Also viable, slightly lower-level API
2. authlib - More complex, includes OAuth which we don't need
3. Manual verification - Rejected: Security risk

**Implementation Pattern**:
```python
from jose import jwt, JWTError
from fastapi import HTTPException, status

def verify_token(token: str, secret: str) -> dict:
    try:
        payload = jwt.decode(token, secret, algorithms=["HS256"])
        return payload
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token"
        )
```

---

### RQ-003: Token Storage Strategy (Frontend)

**Question**: How should the frontend store and transmit JWT tokens?

**Decision**: Better Auth manages httpOnly cookies; extract token for API Authorization header

**Rationale**:
- httpOnly cookies provide XSS protection for session token
- API calls need Authorization header for cross-origin requests
- Better Auth provides `getSession()` to retrieve current token
- Token included in both cookie and header for flexibility

**Alternatives Considered**:
1. localStorage only - Rejected: XSS vulnerable
2. sessionStorage - Rejected: Lost on tab close
3. Cookie only - Rejected: Cross-origin API needs header

**Implementation Pattern**:
```typescript
// lib/api-client.ts
import { authClient } from "./auth-client";

export async function apiClient(endpoint: string, options: RequestInit = {}) {
  const session = await authClient.getSession();

  return fetch(`${process.env.NEXT_PUBLIC_API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
      "Content-Type": "application/json",
      ...(session?.token && { Authorization: `Bearer ${session.token}` }),
    },
  });
}
```

---

### RQ-004: User ID Validation Pattern

**Question**: How to prevent users from accessing other users' tasks via URL manipulation?

**Decision**: Extract user_id from JWT token, compare with URL parameter, reject mismatches

**Rationale**:
- URL parameter alone is not trustworthy (client-controlled)
- JWT `sub` claim contains authenticated user identity
- Backend must compare JWT user_id with route user_id
- Return 404 (not 403) to avoid confirming existence of other users' data

**Alternatives Considered**:
1. Remove user_id from URL, use JWT only - Rejected: Breaks RESTful design
2. Trust URL parameter - Rejected: Security vulnerability
3. 403 Forbidden response - Rejected: Information disclosure

**Implementation Pattern**:
```python
from uuid import UUID

async def get_current_user(token: str = Depends(oauth2_scheme)) -> UUID:
    payload = verify_token(token, settings.jwt_secret)
    return UUID(payload["sub"])

@router.get("/users/{user_id}/tasks")
async def list_tasks(
    user_id: UUID,
    current_user: UUID = Depends(get_current_user),
    session: AsyncSession = Depends(get_db),
):
    if user_id != current_user:
        raise HTTPException(status_code=404, detail="Tasks not found")
    # ... proceed with query
```

---

### RQ-005: Error Response Strategy

**Question**: What HTTP status codes and messages for authentication errors?

**Decision**: 401 for missing/invalid/expired tokens, 404 for authorization failures

**Rationale**:
- 401 Unauthorized: Standard for authentication failures
- 404 Not Found: For authorization failures to prevent enumeration attacks
- Consistent error format with detail message
- Clear distinction between "who are you?" and "can you access this?"

**Error Mapping**:
| Scenario | Status | Message |
|----------|--------|---------|
| Missing token | 401 | "Authentication required" |
| Invalid token signature | 401 | "Invalid token" |
| Expired token | 401 | "Token expired" |
| User accessing other's data | 404 | "Resource not found" |
| Malformed token | 401 | "Invalid token format" |

---

### RQ-006: CORS Configuration for Auth

**Question**: How to configure CORS to allow authentication headers?

**Decision**: Explicitly allow Authorization header, credentials, and frontend origin

**Rationale**:
- Cross-origin requests need explicit header allowance
- credentials: true required for cookies
- Origin must match exactly (no wildcards with credentials)

**Implementation Pattern**:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],  # Includes Authorization
)
```

---

### RQ-007: Password Requirements

**Question**: What password policy to enforce?

**Decision**: Minimum 8 characters, enforced by Better Auth configuration

**Rationale**:
- 8 characters is reasonable minimum per NIST guidelines
- Better Auth handles validation and error messages
- No complexity requirements for initial version (can add later)
- Password hashing handled by Better Auth (bcrypt)

**Assumptions**:
- Users responsible for choosing strong passwords
- Rate limiting recommended but out of scope
- Account lockout recommended but out of scope

---

## Dependencies Finalized

### Frontend (package.json)

| Package | Version | Purpose |
|---------|---------|---------|
| next | >=15.0.0 | React framework |
| better-auth | latest | Authentication library |
| @better-auth/client | latest | Client-side helpers |
| pg | latest | PostgreSQL client (for Better Auth) |

### Backend (requirements.txt additions)

| Package | Version | Purpose |
|---------|---------|---------|
| python-jose[cryptography] | >=3.3.0 | JWT verification |

---

## Resolved Clarifications

All technical unknowns from plan.md have been resolved. No items marked NEEDS CLARIFICATION remain.
