# Research: Core Backend & Persistent Data Layer

**Feature**: 001-core-backend
**Date**: 2026-02-05
**Status**: Complete

## Research Questions

### RQ-001: SQLModel with Async PostgreSQL

**Question**: How to configure SQLModel with async PostgreSQL (Neon)?

**Decision**: Use SQLModel with `asyncpg` driver via SQLAlchemy async engine

**Rationale**:
- SQLModel is built on SQLAlchemy and Pydantic, providing ORM with automatic validation
- `asyncpg` is the fastest PostgreSQL driver for Python async
- Neon supports standard PostgreSQL wire protocol, fully compatible with asyncpg

**Alternatives Considered**:
1. Synchronous `psycopg2` - Rejected: Blocks event loop, poor performance with FastAPI
2. `databases` library - Rejected: Additional abstraction layer not needed with SQLModel
3. Raw `asyncpg` - Rejected: Loses ORM benefits of SQLModel

**Implementation Pattern**:
```python
from sqlmodel import SQLModel, create_engine
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession

DATABASE_URL = "postgresql+asyncpg://user:pass@host/db"
engine = create_async_engine(DATABASE_URL, echo=False, pool_pre_ping=True)
```

---

### RQ-002: Neon Connection Pooling

**Question**: How to handle connection pooling with Neon Serverless?

**Decision**: Use Neon's built-in connection pooling endpoint; configure modest pool size in SQLAlchemy

**Rationale**:
- Neon provides connection pooling via pooler endpoint (port 5432 for pooled, 5433 for direct)
- Serverless cold starts benefit from pooled connections
- SQLAlchemy pool_size should be conservative (5-10) to avoid exhausting Neon limits

**Alternatives Considered**:
1. PgBouncer sidecar - Rejected: Unnecessary complexity, Neon handles this
2. No pooling - Rejected: Connection overhead too high for serverless

**Implementation Pattern**:
```python
engine = create_async_engine(
    DATABASE_URL,
    pool_size=5,
    max_overflow=10,
    pool_pre_ping=True,  # Verify connections before use
    pool_recycle=300,    # Recycle connections every 5 minutes
)
```

---

### RQ-003: Primary Key Strategy

**Question**: Auto-increment integer vs UUID for task IDs?

**Decision**: UUID v4 for task IDs

**Rationale**:
- UUIDs are globally unique without database coordination
- Better for future distribution/sharding scenarios
- No information leakage about record count or creation order
- SQLModel/SQLAlchemy have excellent UUID support

**Alternatives Considered**:
1. Auto-increment SERIAL - Rejected: Leaks information, problematic for distribution
2. ULID - Rejected: Additional dependency, UUID sufficient for this use case
3. Snowflake IDs - Rejected: Overkill for single-service architecture

**Implementation Pattern**:
```python
from uuid import uuid4
from sqlmodel import Field

class Task(SQLModel, table=True):
    id: uuid.UUID = Field(default_factory=uuid4, primary_key=True)
```

---

### RQ-004: Timestamp Handling

**Question**: How to handle created_at and completed_at timestamps?

**Decision**: Server-generated UTC timestamps using Python `datetime`

**Rationale**:
- Server-side generation ensures consistency regardless of client timezone
- UTC storage is standard practice for international applications
- SQLModel supports `datetime` fields with automatic serialization

**Alternatives Considered**:
1. Database DEFAULT NOW() - Rejected: Less control, timezone complications
2. Client-provided timestamps - Rejected: Security/consistency concerns
3. Unix timestamps - Rejected: Less readable, datetime preferred

**Implementation Pattern**:
```python
from datetime import datetime

class Task(SQLModel, table=True):
    created_at: datetime = Field(default_factory=datetime.utcnow)
    completed_at: Optional[datetime] = None
```

---

### RQ-005: Status Field Design

**Question**: Boolean `completed` vs String enum for status?

**Decision**: String enum with values "pending" and "completed"

**Rationale**:
- Extensible for future statuses (e.g., "in_progress", "archived")
- More readable in API responses and database queries
- Aligns with spec requirement FR-013

**Alternatives Considered**:
1. Boolean `completed` - Rejected: Not extensible, limits future states
2. Integer enum - Rejected: Less readable than string
3. Separate status table - Rejected: Overengineered for 2 statuses

**Implementation Pattern**:
```python
from enum import Enum

class TaskStatus(str, Enum):
    PENDING = "pending"
    COMPLETED = "completed"

class Task(SQLModel, table=True):
    status: TaskStatus = Field(default=TaskStatus.PENDING)
```

---

### RQ-006: Error Response Format

**Question**: What format for API error responses?

**Decision**: Consistent JSON format with `detail`, `status_code`, and optional `errors` array

**Rationale**:
- FastAPI's default HTTPException uses `detail` field
- Consistent format aids frontend error handling
- Array format supports multiple validation errors

**Implementation Pattern**:
```json
{
  "detail": "Task not found",
  "status_code": 404
}

{
  "detail": "Validation error",
  "status_code": 422,
  "errors": [
    {"field": "title", "message": "Title is required"}
  ]
}
```

---

### RQ-007: User Ownership Validation

**Question**: How to enforce user_id ownership on all operations?

**Decision**: Service layer validation that compares URL user_id with task.user_id

**Rationale**:
- Centralized in service layer, not scattered across endpoints
- Returns 404 (not 403) to avoid revealing task existence to other users
- Consistent with spec FR-012

**Alternatives Considered**:
1. Database row-level security - Rejected: Adds PostgreSQL complexity, overkill for MVP
2. Middleware filter - Rejected: Can't access request body for writes
3. Per-endpoint validation - Rejected: Code duplication, easy to forget

**Implementation Pattern**:
```python
async def get_task(user_id: UUID, task_id: UUID, session: AsyncSession) -> Task:
    task = await session.get(Task, task_id)
    if not task or task.user_id != user_id:
        raise HTTPException(status_code=404, detail="Task not found")
    return task
```

---

## Dependencies Finalized

| Package | Version | Purpose |
|---------|---------|---------|
| fastapi | >=0.109.0 | Web framework |
| sqlmodel | >=0.0.14 | ORM with Pydantic |
| asyncpg | >=0.29.0 | Async PostgreSQL driver |
| uvicorn | >=0.27.0 | ASGI server |
| python-dotenv | >=1.0.0 | Environment variables |
| pydantic-settings | >=2.0.0 | Settings management |

### Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| pytest | >=8.0.0 | Testing framework |
| pytest-asyncio | >=0.23.0 | Async test support |
| httpx | >=0.26.0 | Async HTTP client for tests |

---

## Resolved Clarifications

All technical unknowns from plan.md have been resolved. No items marked NEEDS CLARIFICATION remain.
