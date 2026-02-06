"""Initialize database tables."""

import asyncio
import sys
sys.path.insert(0, '.')

from app.database import init_db, get_engine
from app.models.task import Task  # Import to register the model


async def main():
    print("Initializing database tables...")
    try:
        await init_db()
        print("Database tables created successfully!")
        print("Tables created: tasks")
    except Exception as e:
        print(f"Error: {e}")
        raise
    finally:
        engine = get_engine()
        try:
            await engine.dispose()
        except Exception:
            # best-effort dispose
            pass


if __name__ == "__main__":
    asyncio.run(main())