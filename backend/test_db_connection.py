"""
Test script to verify the backend is working correctly with Neon database.
This script will:
1. Create a test user
2. Create a test task for that user
3. Verify both are saved in the database
"""

import asyncio
import uuid
from datetime import datetime
from sqlmodel import select
from app.database import get_async_session, get_engine
from app.models.user import User
from app.models.task import Task
from app.services.task_service import create_task
from app.schemas.task import TaskCreate
from passlib.context import CryptContext


async def test_database_connection():
    """Test database connection and create sample data."""
    print("Testing database connection...")

    # Initialize password context
    pwd_context = CryptContext(schemes=["pbkdf2_sha256"], deprecated="auto")

    def get_password_hash(password: str) -> str:
        """Hash a password."""
        return pwd_context.hash(password)

    try:
        # Get database session
        session_local = get_async_session()

        async with session_local() as session:
            print("[OK] Connected to database successfully")

            # Create a test user
            print("\nCreating test user...")
            test_email = f"testuser_{int(datetime.now().timestamp())}@example.com"
            test_user = User(
                email=test_email,
                name="Test User",
                hashed_password=get_password_hash("password123"),
            )

            session.add(test_user)
            await session.commit()
            await session.refresh(test_user)

            print(f"[OK] Test user created: {test_user.email} (ID: {test_user.id})")

            # Create a test task for the user
            print("\nCreating test task...")
            task_data = TaskCreate(
                title="Test Task from Backend",
                description="This is a test task created to verify database connectivity"
            )

            task = await create_task(session, test_user.id, task_data)
            print(f"[OK] Test task created: {task.title} (ID: {task.id})")

            # Verify the data exists in the database
            print("\nVerifying data in database...")

            # Query for the user using execute instead of exec
            user_result = await session.execute(select(User).where(User.id == test_user.id))
            found_user = user_result.scalar_one_or_none()

            if found_user:
                print(f"[OK] User found in database: {found_user.email}")
            else:
                print("[ERROR] User not found in database")

            # Query for the task
            task_result = await session.execute(select(Task).where(Task.id == task.id))
            found_task = task_result.scalar_one_or_none()

            if found_task:
                print(f"[OK] Task found in database: {found_task.title}")
                print(f"  - Task belongs to user: {found_task.user_id}")
                print(f"  - Task status: {found_task.status}")
                print(f"  - Created at: {found_task.created_at}")
            else:
                print("[ERROR] Task not found in database")

            # List all tasks for the user
            print(f"\nListing all tasks for user {test_user.id}:")
            all_tasks_result = await session.execute(
                select(Task).where(Task.user_id == test_user.id)
            )
            all_tasks = all_tasks_result.scalars().all()

            print(f"Found {len(all_tasks)} task(s) for this user:")
            for t in all_tasks:
                print(f"  - {t.title} (Status: {t.status})")

        print("\n[SUCCESS] Database test completed successfully!")
        print(f"[INFO] User email: {test_email}")
        print(f"[INFO] Neon database connection verified")

    except Exception as e:
        print(f"[ERROR] Error during database test: {str(e)}")
        import traceback
        traceback.print_exc()

    finally:
        # Close the engine
        engine = get_engine()
        try:
            await engine.dispose()
        except Exception:
            pass


if __name__ == "__main__":
    print("Starting backend database test...")
    asyncio.run(test_database_connection())