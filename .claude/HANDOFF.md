# Handoff

Starting point for the next session. Keep this current while working, not only at the end.

_Last updated: 2026-12-07_

## Job target (2026-12-07)
Natixis Porto: [Python & React/Angular Developer | IT CIB](https://jobs.smartrecruiters.com/NatixisInPortugal/744000161279590-python-react-angular-developer-it-cib) as the stack to aim at; apply also to IT Trainee WE WANT YOU 2026 and Junior Full-stack Python w/ Angular. English is B1 (meets the trainee requirement, not IT CIB's "professional fluency").

Gaps still open, in priority order:
1. **Build the portfolio back-office (in progress, see below):** FastAPI + PostgreSQL + pytest + Docker + GitHub Actions, later a small AI feature. Covers Python API, tests, CI/CD. Then add it to `content.ts`, the CV and Figma.
2. Put the live URL on LinkedIn (CV + site already have it).
3. Add tests to this repo (Vitest on `mergeProjects`), then Vitest can go back on the skills list.
4. Raise English toward B2/C1 (a certificate helps).

## CV
Source: `cv/cv-en.html`, `cv/cv-pt.html`, `cv/cv.css`. Re-render to `public/cv/` with headless Chrome:
`chrome --headless=new --no-pdf-header-footer --print-to-pdf=public/cv/manuel-teixeira-cv-en.pdf file:///…/cv/cv-en.html`
Copy the PDFs to `Documentos Pessoais/Candidatura e Currículo/` after re-rendering.

## Goal
Portfolio site (React, EN/PT) plus a Python back-office to manage its content. Live at https://manuel-teixeira.vercel.app (Vercel project `manuel-teixeira`, deploys from `main`, previews per PR).

## How to run
Site: `npm install`, `npm run dev`, `npm run typecheck`, `npm run build`.
API: see [backend/README.md](../backend/README.md). Short version, from `backend/`:
`docker compose up -d` (repo root, Docker Desktop running) → `.venv\Scripts\Activate.ps1` → `pytest` / `uvicorn app.main:app --reload`.
Local Postgres is on **port 5433**: a native PostgreSQL 18 service already uses 5432.

## Back-office plan (deadline ~2026-12-21, pair mode: Claude scaffolds, Manuel builds features)
Decisions: FastAPI, SQLAlchemy 2 + psycopg3, Alembic, Supabase used as plain Postgres, JWT + bcrypt for one admin, API on Vercel under `/api` (same project), translations as JSONB `{en, pt}`, GitHub data via an "import" button (DB is the source of truth).
1. ✅ Scaffold (branch `feat/api-scaffold`, not committed yet): health endpoint, config, DB, Alembic, Docker Compose, pytest (2 passing), ruff, CI `api` job, `vercel.json`, Vite `/api` proxy.
2. **Next, Manuel:** `Project` model in `backend/app/models/project.py` → first Alembic migration → CRUD router `/api/projects` → tests.
3. Auth: admin user, login → JWT, protect write routes (Manuel).
4. Seed `content.ts` projects into the DB; the site reads from the API (pair).
5. Messages: contact form → inbox (Manuel).
6. React admin pages, designed in Figma first (pair).
7. Production: create the Supabase project (needs Manuel's OK), set `DATABASE_URL` (transaction pooler) + `ENVIRONMENT=production` in Vercel, run migrations (Claude).
After v1: experience, skills, site text, GitHub import, AI feature.

## Open
- PR #3 (`chore/live-url-and-meta`) waiting for merge.
- Custom domain: not decided (options: rename the .vercel.app, or buy manuelteixeira.dev ~$10/yr; check the GitHub Student Pack).
- `.claude/` and `CLAUDE.md` are gitignored but still tracked: keep tracking or `git rm --cached`?
- Branch protection on `main` (require CI) not set.
