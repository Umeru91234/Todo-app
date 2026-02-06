"""API package - routers and dependencies."""

from fastapi import APIRouter

from app.api.routes import tasks
from app.api.auth import routes as auth_routes

api_router = APIRouter(prefix="/api")
api_router.include_router(auth_routes.router, tags=["Authentication"])
api_router.include_router(tasks.router, prefix="/tasks", tags=["Tasks"])