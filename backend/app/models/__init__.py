"""SQLModel models package."""

from enum import Enum


class TaskStatus(str, Enum):
    """Valid task status values."""

    PENDING = "pending"
    COMPLETED = "completed"


from app.models.task import Task

__all__ = ["Task", "TaskStatus"]