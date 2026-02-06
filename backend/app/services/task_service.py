"""Task service - business logic for task operations."""

from datetime import datetime
from typing import Optional
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import TaskStatus
from app.models.task import Task
from app.schemas.task import TaskCreate, TaskUpdate


async def create_task(
    session: AsyncSession,
    user_id: UUID,
    task_data: TaskCreate,
) -> Task:
    """
    Create a new task for a user.

    Args:
        session: Database session
        user_id: Owner's user ID
        task_data: Task creation data

    Returns:
        Created task with generated ID and timestamps
    """
    task = Task(
        user_id=user_id,
        title=task_data.title,
        description=task_data.description,
    )
    session.add(task)
    await session.flush()
    await session.refresh(task)
    return task


async def list_tasks(
    session: AsyncSession,
    user_id: UUID,
) -> list[Task]:
    """
    List all tasks for a user.

    Args:
        session: Database session
        user_id: Owner's user ID

    Returns:
        List of tasks ordered by created_at descending
    """
    result = await session.execute(
        select(Task)
        .where(Task.user_id == user_id)
        .order_by(Task.created_at.desc())
    )
    return list(result.scalars().all())


async def get_task_by_id(
    session: AsyncSession,
    user_id: UUID,
    task_id: UUID,
) -> Task:
    """
    Get a single task by ID, ensuring user ownership.

    Args:
        session: Database session
        user_id: Owner's user ID
        task_id: Task ID to retrieve

    Returns:
        Task if found and owned by user

    Raises:
        HTTPException: 404 if task not found or not owned by user
    """
    result = await session.execute(
        select(Task).where(Task.id == task_id, Task.user_id == user_id)
    )
    task = result.scalar_one_or_none()

    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Task not found",
        )
    return task


async def update_task(
    session: AsyncSession,
    user_id: UUID,
    task_id: UUID,
    task_data: TaskUpdate,
) -> Task:
    """
    Update an existing task.

    Args:
        session: Database session
        user_id: Owner's user ID
        task_id: Task ID to update
        task_data: Fields to update

    Returns:
        Updated task

    Raises:
        HTTPException: 404 if task not found or not owned by user
    """
    task = await get_task_by_id(session, user_id, task_id)

    # Update only provided fields
    update_data = task_data.model_dump(exclude_unset=True)

    # Handle status change - set/clear completed_at
    if "status" in update_data:
        new_status = update_data["status"]
        if new_status == TaskStatus.COMPLETED and task.status != TaskStatus.COMPLETED:
            task.completed_at = datetime.utcnow()
        elif new_status == TaskStatus.PENDING and task.status == TaskStatus.COMPLETED:
            task.completed_at = None

    for field, value in update_data.items():
        setattr(task, field, value)

    session.add(task)
    await session.flush()
    await session.refresh(task)
    return task


async def delete_task(
    session: AsyncSession,
    user_id: UUID,
    task_id: UUID,
) -> None:
    """
    Delete a task permanently.

    Args:
        session: Database session
        user_id: Owner's user ID
        task_id: Task ID to delete

    Raises:
        HTTPException: 404 if task not found or not owned by user
    """
    task = await get_task_by_id(session, user_id, task_id)
    await session.delete(task)
    await session.flush()