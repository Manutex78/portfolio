"""Database engine, session factory and the base class for models."""

from collections.abc import Iterator

from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker
from sqlalchemy.pool import NullPool

from app.config import get_settings

settings = get_settings()

engine = create_engine(
    settings.database_url,
    # Serverless: open a connection per request and let Supabase's pooler do the pooling.
    # Locally: a normal connection pool.
    poolclass=NullPool if settings.is_serverless else None,
    # Supabase's transaction pooler doesn't support prepared statements
    connect_args={"prepare_threshold": None} if settings.is_serverless else {},
    pool_pre_ping=not settings.is_serverless,
)

SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)


class Base(DeclarativeBase):
    """Every model inherits from this; Alembic reads Base.metadata to build migrations."""


def get_db() -> Iterator[Session]:
    """FastAPI dependency: one session per request, always closed afterwards."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
