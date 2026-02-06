"""Task CRUD endpoints with JWT authentication."""

from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.deps import get_db
from app.api.auth.dependencies import get_current_user_id
from app.schemas.task import (
    TaskCreate,
    TaskListResponse,
    TaskResponse,
    TaskUpdate,
)
from app.services import task_service

router = APIRouter()


@router.post(
    "",
    response_model=TaskResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new task",
    description="Creates a new task for the authenticated user with status 'pending'. Requires authentication.",
)
async def create_task(
    task_data: TaskCreate,
    current_user_id: UUID = Depends(get_current_user_id),
    session: AsyncSession = Depends(get_db),
) -> TaskResponse:
    """Create a new task for the authenticated user."""
    task = await task_service.create_task(session, current_user_id, task_data)
    return TaskResponse.model_validate(task)


@router.get(
    "",
    response_model=TaskListResponse,
    summary="List all tasks",
    description="Returns all tasks belonging to the authenticated user. Requires authentication.",
)
async def list_tasks(
    current_user_id: UUID = Depends(get_current_user_id),
    session: AsyncSession = Depends(get_db),
) -> TaskListResponse:
    """List all tasks for the authenticated user."""
    tasks = await task_service.list_tasks(session, current_user_id)
    return TaskListResponse(
        tasks=[TaskResponse.model_validate(t) for t in tasks],
        count=len(tasks),
    )


@router.get(
    "/{task_id}",
    response_model=TaskResponse,
    summary="Get a single task",
    description="Returns a single task by ID. Requires authentication. Returns 404 if not found or owned by another user.",
)
async def get_task(
    task_id: UUID,
    current_user_id: UUID = Depends(get_current_user_id),
    session: AsyncSession = Depends(get_db),
) -> TaskResponse:
    """Get a single task by ID."""
    task = await task_service.get_task_by_id(session, current_user_id, task_id)
    return TaskResponse.model_validate(task)


@router.put(
    "/{task_id}",
    response_model=TaskResponse,
    summary="Update a task",
    description="Updates an existing task. Requires authentication. Only provided fields are updated.",
)
async def update_task(
    task_id: UUID,
    task_data: TaskUpdate,
    current_user_id: UUID = Depends(get_current_user_id),
    session: AsyncSession = Depends(get_db),
) -> TaskResponse:
    """Update an existing task."""
    task = await task_service.update_task(session, current_user_id, task_id, task_data)
    return TaskResponse.model_validate(task)


@router.delete(
    "/{task_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete a task",
    description="Permanently deletes a task. Requires authentication. Returns 404 if not found or owned by another user.",
)
async def delete_task(
    task_id: UUID,
    current_user_id: UUID = Depends(get_current_user_id),
    session: AsyncSession = Depends(get_db),
) -> None:
    """Delete a task permanently."""
    await task_service.delete_task(session, current_user_id, task_id)