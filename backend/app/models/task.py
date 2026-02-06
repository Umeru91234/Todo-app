"""SQLModel Task entity definition."""

from datetime import datetime
from typing import Optional
from uuid import UUID, uuid4

from sqlmodel import Field, SQLModel

from app.models import TaskStatus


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
        description="Unique task identifier",
    )
    user_id: UUID = Field(
        index=True,
        nullable=False,
        description="Owner user ID",
    )
    title: str = Field(
        max_length=255,
        nullable=False,
        description="Task title",
    )
    description: Optional[str] = Field(
        default=None,
        description="Optional task description",
    )
    status: TaskStatus = Field(
        default=TaskStatus.PENDING,
        description="Task status",
    )
    created_at: datetime = Field(
        default_factory=datetime.utcnow,
        nullable=False,
        description="Creation timestamp",
    )
    completed_at: Optional[datetime] = Field(
        default=None,
        description="Completion timestamp",
    )