"""Shared test setup.

Tests run against a separate database (TEST_DATABASE_URL), never your dev data.
DATABASE_URL is swapped *before* the app is imported, because the engine is
created at import time.
"""

import os

from dotenv import dotenv_values

_test_url = os.environ.get("TEST_DATABASE_URL") or dotenv_values(".env").get("TEST_DATABASE_URL")
if not _test_url:
    raise RuntimeError("Set TEST_DATABASE_URL (see backend/.env.example)")
os.environ["DATABASE_URL"] = _test_url

import pytest  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402

import app.models  # noqa: E402, F401  (registers models on Base.metadata)
from app.db import Base, engine  # noqa: E402
from app.main import app  # noqa: E402


@pytest.fixture(scope="session", autouse=True)
def _schema():
    """Create every table once per test run, drop them at the end."""
    Base.metadata.create_all(engine)
    yield
    Base.metadata.drop_all(engine)


@pytest.fixture
def client():
    with TestClient(app) as c:
        yield c
    app.dependency_overrides.clear()
