"""Pydantic request/response schemas for Authentication endpoints."""

from pydantic import Field
from sqlmodel import SQLModel


class UserLogin(SQLModel):
    """Schema for user login."""

    email: str = Field(..., description="User email")
    password: str = Field(..., min_length=8, max_length=128, description="User password")


class UserRegister(SQLModel):
    """Schema for user registration."""

    email: str = Field(..., description="User email")
    name: str = Field(..., max_length=255, description="User name")
    password: str = Field(..., min_length=8, max_length=128, description="User password")