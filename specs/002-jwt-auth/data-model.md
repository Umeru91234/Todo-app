# Data Model: Authentication & Secure API Access

**Feature**: 002-jwt-auth
**Date**: 2026-02-05
**Status**: Complete

## Entity Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         User                                 │
│                   (Managed by Better Auth)                   │
├─────────────────────────────────────────────────────────────┤
│ id: UUID (PK)                                               │
│ email: VARCHAR(255) (unique, required)                      │
│ emailVerified: BOOLEAN (default: false)                     │
│ name: VARCHAR(255) (optional)                               │
│ image: TEXT (optional)                                      │
│ createdAt: TIMESTAMP WITH TIME ZONE (auto)                  │
│ updatedAt: TIMESTAMP WITH TIME ZONE (auto)                  │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ 1:N
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                        Session                               │
│                   (Managed by Better Auth)                   │
├─────────────────────────────────────────────────────────────┤
│ id: UUID (PK)                                               │
│ userId: UUID (FK -> User.id)                                │
│ token: TEXT (session token)                                 │
│ expiresAt: TIMESTAMP WITH TIME ZONE                         │
│ createdAt: TIMESTAMP WITH TIME ZONE (auto)                  │
│ updatedAt: TIMESTAMP WITH TIME ZONE (auto)                  │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ 1:N
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                        Account                               │
│                   (Managed by Better Auth)                   │
├─────────────────────────────────────────────────────────────┤
│ id: UUID (PK)                                               │
│ userId: UUID (FK -> User.id)                                │
│ providerId: VARCHAR(255) (e.g., "credential")               │
│ accountId: VARCHAR(255)                                     │
│ password: TEXT (hashed, for credential provider)            │
│ createdAt: TIMESTAMP WITH TIME ZONE (auto)                  │
│ updatedAt: TIMESTAMP WITH TIME ZONE (auto)                  │
└─────────────────────────────────────────────────────────────┘

Existing Entity (from 001-core-backend):

┌─────────────────────────────────────────────────────────────┐
│                          Task                                │
├─────────────────────────────────────────────────────────────┤
│ id: UUID (PK)                                               │
│ user_id: UUID (FK -> User.id, indexed)                      │
│ title: VARCHAR(255) (required)                              │
│ description: TEXT (optional)                                │
│ status: VARCHAR(20) (enum: pending, completed)              │
│ created_at: TIMESTAMP WITH TIME ZONE (auto)                 │
│ completed_at: TIMESTAMP WITH TIME ZONE (nullable)           │
└─────────────────────────────────────────────────────────────┘
```

## Entity: User

### Description

Represents a registered user in the system. Managed entirely by Better Auth. The `id` field is used as the `user_id` foreign key in the Task table.

### Fields

| Field | Type | Constraints | Default | Description |
|-------|------|-------------|---------|-------------|
| `id` | UUID | PRIMARY KEY | auto | Unique user identifier |
| `email` | VARCHAR(255) | UNIQUE, NOT NULL | - | User's email address |
| `emailVerified` | BOOLEAN | NOT NULL | false | Email verification status |
| `name` | VARCHAR(255) | NULLABLE | NULL | Display name |
| `image` | TEXT | NULLABLE | NULL | Profile image URL |
| `createdAt` | TIMESTAMPTZ | NOT NULL | NOW() | Registration timestamp |
| `updatedAt` | TIMESTAMPTZ | NOT NULL | NOW() | Last update timestamp |

---

## Entity: Session

### Description

Represents an active user session. Managed by Better Auth. Used for session-based authentication alongside JWT.

### Fields

| Field | Type | Constraints | Default | Description |
|-------|------|-------------|---------|-------------|
| `id` | UUID | PRIMARY KEY | auto | Unique session identifier |
| `userId` | UUID | FK, NOT NULL | - | Reference to User |
| `token` | TEXT | NOT NULL | - | Session token value |
| `expiresAt` | TIMESTAMPTZ | NOT NULL | - | Session expiration |
| `createdAt` | TIMESTAMPTZ | NOT NULL | NOW() | Creation timestamp |
| `updatedAt` | TIMESTAMPTZ | NOT NULL | NOW() | Last update timestamp |

---

## Entity: Account

### Description

Represents authentication credentials for a user. For email/password auth, stores the hashed password.

### Fields

| Field | Type | Constraints | Default | Description |
|-------|------|-------------|---------|-------------|
| `id` | UUID | PRIMARY KEY | auto | Unique account identifier |
| `userId` | UUID | FK, NOT NULL | - | Reference to User |
| `providerId` | VARCHAR(255) | NOT NULL | - | Auth provider (e.g., "credential") |
| `accountId` | VARCHAR(255) | NOT NULL | - | Provider-specific ID |
| `password` | TEXT | NULLABLE | NULL | Hashed password (bcrypt) |
| `createdAt` | TIMESTAMPTZ | NOT NULL | NOW() | Creation timestamp |
| `updatedAt` | TIMESTAMPTZ | NOT NULL | NOW() | Last update timestamp |

---

## JWT Token Structure

### Payload Claims

| Claim | Type | Description |
|-------|------|-------------|
| `sub` | String | Subject - User ID (UUID) |
| `email` | String | User's email address |
| `iat` | Number | Issued At - Unix timestamp |
| `exp` | Number | Expiration - Unix timestamp |

### Example Token Payload

```json
{
  "sub": "550e8400-e29b-41d4-a716-446655440000",
  "email": "user@example.com",
  "iat": 1738713600,
  "exp": 1739318400
}
```

### Token Characteristics

- **Algorithm**: HS256 (HMAC with SHA-256)
- **Secret**: Shared between frontend and backend via environment variable
- **Expiration**: 7 days from issuance
- **Signature**: HMAC-SHA256 of header + payload

---

## Relationships

### User → Session (1:N)
- One user can have multiple active sessions (multiple devices)
- Sessions are invalidated on logout or expiration
- Managed automatically by Better Auth

### User → Account (1:N)
- One user has one account per auth provider
- For email/password, one account with providerId="credential"
- Password stored as bcrypt hash

### User → Task (1:N)
- One user owns multiple tasks
- Tasks are filtered by `user_id` in all queries
- `user_id` from JWT must match `user_id` in URL for access

---

## Database Migration (SQL)

Better Auth creates these tables automatically. Manual migration only needed if customizing:

```sql
-- Better Auth creates these tables on first run
-- Tables: user, session, account

-- Optional: Add foreign key from tasks to user
-- (Not strictly required as user_id is validated at application layer)
ALTER TABLE tasks
ADD CONSTRAINT fk_tasks_user
FOREIGN KEY (user_id) REFERENCES "user"(id)
ON DELETE CASCADE;
```

---

## Validation Rules

### User Registration

| Field | Rule | Error Message |
|-------|------|---------------|
| email | Required, valid format | "Valid email is required" |
| email | Unique | "Email already registered" |
| password | Required, min 8 chars | "Password must be at least 8 characters" |

### Authentication

| Scenario | Validation | Error |
|----------|------------|-------|
| Login | Email exists | "Invalid credentials" |
| Login | Password matches hash | "Invalid credentials" |
| Token | Valid signature | 401 "Invalid token" |
| Token | Not expired | 401 "Token expired" |
| Authorization | JWT user_id == URL user_id | 404 "Not found" |

---

## Data Access Patterns

### Common Queries

| Operation | Query Pattern | Auth Required |
|-----------|--------------|---------------|
| Register | INSERT INTO user, account | No |
| Login | SELECT user, account WHERE email | No |
| Get tasks | SELECT tasks WHERE user_id | Yes (JWT) |
| Create task | INSERT task with JWT user_id | Yes (JWT) |

### Security Invariants

1. **Password never exposed**: Only hash stored, never returned in responses
2. **Token-based access**: All task operations require valid JWT
3. **User isolation**: user_id from JWT must match URL parameter
4. **Consistent errors**: Auth failures return 401, authorization failures return 404
