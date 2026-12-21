"""Settings read from environment variables (and a local .env file).

Pydantic validates them at startup, so a missing or malformed setting fails
fast with a clear error instead of breaking on the first request.
"""

from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # e.g. postgresql+psycopg://portfolio:portfolio@localhost:5432/portfolio
    database_url: str

    # "development" locally, "production" on Vercel
    environment: str = "development"

    @property
    def is_serverless(self) -> bool:
        """On Vercel each request may run in a fresh instance, so no connection pool."""
        return self.environment == "production"


@lru_cache
def get_settings() -> Settings:
    # Cached: the environment is read once per process, not on every request
    return Settings()
