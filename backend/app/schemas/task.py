"""Pydantic request/response schemas for Task endpoints."""

from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import Field
from sqlmodel import SQLModel

from app.models import TaskStatus


class TaskCreate(SQLModel):
    """Schema for creating a new task."""

    title: str = Field(min_length=1, max_length=255, description="Task title")
    description: Optional[str] = Field(default=None, description="Optional description")


class TaskUpdate(SQLModel):
    """Schema for updating an existing task."""

    title: Optional[str] = Field(
        default=None, min_length=1, max_length=255, description="Updated task title"
    )
    description: Optional[str] = Field(
        default=None, description="Updated task description"
    )
    status: Optional[TaskStatus] = Field(default=None, description="Updated status")


class TaskResponse(SQLModel):
    """Schema for task API responses."""

    id: UUID
    user_id: UUID
    title: str
    description: Optional[str]
    status: TaskStatus
    created_at: datetime
    completed_at: Optional[datetime]


class TaskListResponse(SQLModel):
    """Schema for list of tasks response."""

    tasks: list[TaskResponse]
    count: int