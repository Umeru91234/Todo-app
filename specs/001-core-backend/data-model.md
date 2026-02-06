# Data Model: Core Backend & Persistent Data Layer

**Feature**: 001-core-backend
**Date**: 2026-02-05
**Status**: Complete

## Entity Overview

```
┌─────────────────────────────────────────────────────────────┐
│                          Task                                │
├─────────────────────────────────────────────────────────────┤
│ id: UUID (PK)                                               │
│ user_id: UUID (indexed, required)                           │
│ title: VARCHAR(255) (required)                              │
│ description: TEXT (optional)                                │
│ status: VARCHAR(20) (enum: pending, completed)              │
│ created_at: TIMESTAMP WITH TIME ZONE (auto)                 │
│ completed_at: TIMESTAMP WITH TIME ZONE (nullable)           │
└─────────────────────────────────────────────────────────────┘
```

## Entity: Task

### Description

Represents a single todo item owned by a user. Tasks are the core entity of the application, supporting full CRUD operations with user-scoped access control.

### Fields

| Field | Type | Constraints | Default | Description |
|-------|------|-------------|---------|-------------|
| `id` | UUID | PRIMARY KEY | uuid4() | Unique identifier for the task |
| `user_id` | UUID | NOT NULL, INDEX | - | Owner of the task (references future User entity) |
| `title` | VARCHAR(255) | NOT NULL | - | Task title, required, max 255 characters |
| `description` | TEXT | NULLABLE | NULL | Optional detailed description |
| `status` | VARCHAR(20) | NOT NULL, CHECK | "pending" | Task status: "pending" or "completed" |
| `created_at` | TIMESTAMPTZ | NOT NULL | NOW() | When the task was created |
| `completed_at` | TIMESTAMPTZ | NULLABLE | NULL | When the task was marked completed |

### Indexes

| Name | Columns | Type | Purpose |
|------|---------|------|---------|
| `pk_task` | id | PRIMARY KEY | Unique task lookup |
| `ix_task_user_id` | user_id | BTREE | Filter tasks by user |
| `ix_task_user_created` | user_id, created_at DESC | BTREE | List tasks sorted by creation |

### Constraints

| Name | Type | Definition | Purpose |
|------|------|------------|---------|
| `pk_task` | PRIMARY KEY | id | Uniqueness |
| `ck_task_status` | CHECK | status IN ('pending', 'completed') | Valid status values |
| `ck_task_title_length` | CHECK | LENGTH(title) <= 255 | Title length limit (FR-014) |

### State Transitions

```
┌─────────┐     mark complete      ┌───────────┐
│ pending │ ──────────────────────▶│ completed │
└─────────┘                        └───────────┘
     ▲                                   │
     │         reopen (optional)         │
     └───────────────────────────────────┘
```

**Transition Rules**:
1. New tasks are created with status = "pending"
2. When status changes to "completed", set completed_at = NOW()
3. When status changes from "completed" to "pending", set completed_at = NULL
4. Deletion is permanent (no soft delete)

### Validation Rules

| Field | Rule | Error Message |
|-------|------|---------------|
| title | Required, non-empty | "Title is required" |
| title | Max 255 characters | "Title must be 255 characters or less" |
| status | Must be "pending" or "completed" | "Status must be 'pending' or 'completed'" |
| user_id | Required, valid UUID format | "Valid user ID is required" |

---

## SQLModel Definition

```python
from datetime import datetime
from enum import Enum
from typing import Optional
from uuid import UUID, uuid4

from sqlmodel import Field, SQLModel


class TaskStatus(str, Enum):
    """Valid task status values."""
    PENDING = "pending"
    COMPLETED = "completed"


class Task(SQLModel, table=True):
    """
    Task entity representing a user's todo item.

    Attributes:
        id: Unique identifier (UUID v4)
        user_id: Owner's identifier (scopes all queries)
        title: Task title (required, max 255 chars)
        description: Optional detailed description
        status: Current status (pending/completed)
        created_at: Creation timestamp (UTC)
        completed_at: Completion timestamp (UTC, nullable)
    """
    __tablename__ = "tasks"

    id: UUID = Field(
        default_factory=uuid4,
        primary_key=True,
        description="Unique task identifier"
    )
    user_id: UUID = Field(
        index=True,
        nullable=False,
        description="Owner user ID"
    )
    title: str = Field(
        max_length=255,
        nullable=False,
        description="Task title"
    )
    description: Optional[str] = Field(
        default=None,
        description="Optional task description"
    )
    status: TaskStatus = Field(
        default=TaskStatus.PENDING,
        description="Task status"
    )
    created_at: datetime = Field(
        default_factory=datetime.utcnow,
        nullable=False,
        description="Creation timestamp"
    )
    completed_at: Optional[datetime] = Field(
        default=None,
        description="Completion timestamp"
    )
```

---

## Request/Response Schemas

### TaskCreate (Request)

```python
class TaskCreate(SQLModel):
    """Schema for creating a new task."""
    title: str = Field(min_length=1, max_length=255)
    description: Optional[str] = None
```

### TaskUpdate (Request)

```python
class TaskUpdate(SQLModel):
    """Schema for updating an existing task."""
    title: Optional[str] = Field(default=None, min_length=1, max_length=255)
    description: Optional[str] = None
    status: Optional[TaskStatus] = None
```

### TaskResponse (Response)

```python
class TaskResponse(SQLModel):
    """Schema for task API responses."""
    id: UUID
    user_id: UUID
    title: str
    description: Optional[str]
    status: TaskStatus
    created_at: datetime
    completed_at: Optional[datetime]
```

### TaskListResponse (Response)

```python
class TaskListResponse(SQLModel):
    """Schema for list of tasks response."""
    tasks: list[TaskResponse]
    count: int
```

---

## Database Migration (SQL)

```sql
-- Migration: 001_create_tasks_table
-- Created: 2026-02-05

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    completed_at TIMESTAMPTZ,

    CONSTRAINT ck_task_status CHECK (status IN ('pending', 'completed')),
    CONSTRAINT ck_task_title_length CHECK (LENGTH(title) <= 255)
);

CREATE INDEX ix_task_user_id ON tasks(user_id);
CREATE INDEX ix_task_user_created ON tasks(user_id, created_at DESC);

COMMENT ON TABLE tasks IS 'User todo tasks with status tracking';
COMMENT ON COLUMN tasks.user_id IS 'Owner user ID - all queries must filter by this';
COMMENT ON COLUMN tasks.status IS 'Task status: pending or completed';
```

---

## Relationships

### Current Feature (001-core-backend)

- **Task → User**: Many-to-one relationship via `user_id` foreign key
  - Note: User table not created in this feature (URL parameter for now)
  - Foreign key constraint will be added when User entity is created

### Future Features

- **User → Tasks**: One-to-many (user owns multiple tasks)
- Authentication feature will create User entity and add FK constraint

---

## Data Access Patterns

### Common Queries

| Operation | Query Pattern | Index Used |
|-----------|--------------|------------|
| List user tasks | `WHERE user_id = ? ORDER BY created_at DESC` | ix_task_user_created |
| Get single task | `WHERE id = ? AND user_id = ?` | pk_task |
| Count user tasks | `SELECT COUNT(*) WHERE user_id = ?` | ix_task_user_id |

### Performance Considerations

1. **user_id index**: All queries filter by user_id for data isolation
2. **Composite index**: Optimizes the most common query (list + sort)
3. **UUID primary key**: Slightly larger than integer, but acceptable trade-off
4. **No pagination**: List returns all tasks; acceptable for <100 tasks per user
