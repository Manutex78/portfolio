# Portfolio API (back-office)

FastAPI + SQLAlchemy 2 + PostgreSQL. It is built to run on Vercel as a Python function next to the React site, but it is offline there until it has a production database: see `.vercelignore`.

## Layout

```
api/index.py         Vercel entry point (thin: imports app.main:app)
backend/
  app/
    main.py          FastAPI app; every route lives under /api
    config.py        settings from env vars / .env (pydantic-settings)
    db.py            engine, session, Base, get_db dependency
    models/          SQLAlchemy models (import each one in models/__init__.py)
    routers/         one file per resource (health.py so far)
  alembic/           migrations (alembic/versions/)
  tests/             pytest; uses a separate test database
docker-compose.yml   local Postgres 17 on port 5433
vercel.json          serves the React site; needs the /api route back when the API goes online
```

## First-time setup (Windows, PowerShell, from `backend/`)

```powershell
py -3.13 -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements-dev.txt
Copy-Item .env.example .env
docker compose up -d          # run from the repo root; needs Docker Desktop running
```

The local DB listens on **5433**, not 5432, so it doesn't clash with a native PostgreSQL install.

## Everyday commands (from `backend/`, venv active)

| What | Command |
|---|---|
| Run the API | `uvicorn app.main:app --reload` → http://localhost:8000/api/docs |
| Run the site + API | API as above, plus `npm run dev` in the root (Vite proxies `/api` to :8000) |
| Tests | `pytest` |
| Lint / format | `ruff check .` / `ruff format .` |
| New migration | `alembic revision --autogenerate -m "create projects table"` |
| Apply migrations | `alembic upgrade head` |
| Stop the DB | `docker compose down` (data is kept in a volume) |

## Rules of thumb

- **Every schema change is a migration.** Edit the model, autogenerate, *read the generated file*, then upgrade.
- **Tests never touch dev data.** They use `TEST_DATABASE_URL` and drop their tables at the end.
- **No secrets in git.** `.env` is gitignored; production values live in Vercel environment variables.
- Production (`ENVIRONMENT=production`) uses no connection pool, because serverless instances come and go. Supabase's transaction pooler does the pooling.
