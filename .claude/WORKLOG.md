# Work log

What each session changed, newest first. One entry per meaningful change: date, what, files, why.

## 2026-12-07
- **Deployed to Vercel.** Project `manuel-teixeira` linked to the GitHub repo: production = `main`, preview per PR. Live: https://manuel-teixeira.vercel.app. Fixed the static `<title>`/description in `index.html` (still said back-end; that's what link previews show). Added the URL to `cv/cv-*.html` (PDFs re-rendered, 1 page) and the Figma Tecnologia CVs (main + purple).
- **CI + repo cleanup (branch `ci/github-actions`).** Added `.github/workflows/ci.yml` (npm ci, typecheck, build on PRs and pushes to main, Node 24). Removed `Claude outputs/` (old logo drafts + a built site copy), the empty conversation txt, `teachme.png`, unused Vercel/Flutter/Dart logos and the dead `LANGUAGE_COLOR` export; untracked `tsconfig.tsbuildinfo` and fixed `.gitignore`. Why: a clean repo for reviewers, and a stale build cache can make `tsc -b` skip checks in CI.
- **Synced Figma + added missing work.** Figma file `XH7517qIE57414XAsSFpCx`: updated the Tecnologia CVs (EN/PT) and the Portfolio desktop + Modo pages, plus the purple copies. Changes: full-stack positioning, B1 English, PAP/Portfolio rows, filled the Modo "TO FILL IN" cards, removed Instagram/Vitest/Vercel/learning. Code: `src/i18n/ui.ts` hero/about/contact copy (removed the false "I write Python data scripts" claim), PAP added to `content.ts`, PAP + Legacy + confirmed skills (MongoDB, JWT, bcrypt, PHP, Pinia, jQuery, Apache) added to `cv/cv-*.html`, PDFs re-rendered (1 page each). Why: the Figma CV held real projects the first rewrite missed.
- **Retargeted portfolio + CV at Natixis Porto (IT CIB Python & React/Angular, IT Trainee WE WANT YOU, Junior Python/Angular).** Files: `src/data/content.ts`, new `cv/` (HTML source + CSS), new `public/cv/*.pdf`.
  - Portfolio: removed Instagram, padding skills (Vitest, Vercel, Flutter, Dart, "currently learning"), TeachMe; availability now "full-stack internships & trainee roles (Python · React)"; Modo gets problem/role/learned (Manuel built the schema, API, front-end wiring; the Python seeder was a teammate's); GameON gets a role section; the portfolio itself added as a featured project; shorter Pingo Doce; degree shows "expected 2027".
  - CV: new single-column, ATS-safe CV in EN + PT, one page each, with projects, links, and English B1. Dropped street address, soft-skills list, Office/hardware, driving licence. Copies also in `Documentos Pessoais/Candidatura e Currículo/`.
  - Why: apply the transcript advice (synopsis per project, no empty lists, designed + ATS versions) and the gaps found against the job posting.

## 2026-12-05
- **Added session handoff files.** Created `.claude/HANDOFF.md` (starting point and next steps) and `.claude/WORKLOG.md` (this file) on branch `chore/session-handoff-files`, so every new session has a starting point. No app code changed.

## Before 2026-12-05
Earlier work is in `git log` and the "Recent history" table in `CONTEXT.md`. The latest commit is `e6b70f6` feat: add ProjectPage component for detailed project view (2026-11-25).
