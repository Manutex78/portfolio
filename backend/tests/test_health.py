from sqlalchemy.exc import OperationalError

from app.db import get_db
from app.main import app


def test_health_ok(client):
    res = client.get("/api/health")

    assert res.status_code == 200
    assert res.json() == {"status": "ok", "database": "ok"}


def test_health_reports_unreachable_database(client):
    class BrokenSession:
        def execute(self, *_args, **_kwargs):
            raise OperationalError("SELECT 1", {}, Exception("connection refused"))

    app.dependency_overrides[get_db] = lambda: BrokenSession()

    res = client.get("/api/health")

    assert res.status_code == 503
    assert res.json() == {"status": "degraded", "database": "unreachable"}
