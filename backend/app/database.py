"""Async database engine and session management."""

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import sessionmaker
from sqlmodel import SQLModel

from app.config import get_settings

settings = get_settings()

# Global engine instance (lazy initialization)
_engine_instance = None

def get_engine():
    global _engine_instance
    if _engine_instance is None:
        from sqlalchemy.ext.asyncio import create_async_engine
        import urllib.parse

        # Check if it's SQLite by examining the URL scheme
        if settings.database_url.startswith('sqlite'):
            # For SQLite, use aiosqlite
            _engine_instance = create_async_engine(
                settings.database_url,
                echo=settings.debug,
                pool_size=5,
                max_overflow=10,
                pool_pre_ping=True,
                pool_recycle=300,
                connect_args={"check_same_thread": False}  # Required for SQLite
            )
        else:
            # For PostgreSQL, handle URL parameters properly
            # Remove problematic parameters and reconstruct
            parsed_url = urllib.parse.urlparse(settings.database_url)

            # Handle both postgresql:// and postgresql+asyncpg:// schemes
            if parsed_url.scheme.startswith('postgresql'):
                # Extract query parameters
                query_params = urllib.parse.parse_qs(parsed_url.query)

                # Remove problematic parameters for asyncpg
                safe_params = {k: v[0] for k, v in query_params.items()
                              if k not in ['sslmode', 'channel_binding']}

                # Reconstruct URL without problematic parameters
                if safe_params:
                    new_query = urllib.parse.urlencode(safe_params)
                    corrected_url = parsed_url._replace(query=new_query).geturl()
                else:
                    corrected_url = parsed_url._replace(query='').geturl()

                # Ensure we use the asyncpg driver
                if not corrected_url.startswith('postgresql+asyncpg://'):
                    corrected_url = corrected_url.replace('postgresql://', 'postgresql+asyncpg://')
                    corrected_url = corrected_url.replace('postgres://', 'postgresql+asyncpg://')

                _engine_instance = create_async_engine(
                    corrected_url,
                    echo=settings.debug,
                    pool_size=5,
                    max_overflow=10,
                    pool_pre_ping=True,
                    pool_recycle=300,
                )
            else:
                # For other database types
                _engine_instance = create_async_engine(
                    settings.database_url,
                    echo=settings.debug,
                    pool_size=5,
                    max_overflow=10,
                    pool_pre_ping=True,
                    pool_recycle=300,
                )
    return _engine_instance

# Lazy session factory that gets the engine when needed
def get_async_session():
    engine = get_engine()
    session_local = sessionmaker(
        engine,
        class_=AsyncSession,
        expire_on_commit=False,
    )
    return session_local


async def init_db() -> None:
    """Initialize database - create all tables."""
    engine = get_engine()
    async with engine.begin() as conn:
        await conn.run_sync(SQLModel.metadata.create_all)


async def get_session() -> AsyncSession:
    """Get database session for dependency injection."""
    session_local = get_async_session()
    async with session_local() as session:
        yield session