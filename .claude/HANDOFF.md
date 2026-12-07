# Handoff

Starting point for the next session. Keep this current while working, not only at the end.

_Last updated: 2026-12-07_

## Job target (2026-12-07)
Natixis Porto: [Python & React/Angular Developer | IT CIB](https://jobs.smartrecruiters.com/NatixisInPortugal/744000161279590-python-react-angular-developer-it-cib) as the stack to aim at; apply also to IT Trainee WE WANT YOU 2026 and Junior Full-stack Python w/ Angular. English is B1 (meets the trainee requirement, not IT CIB's "professional fluency").

Gaps still open, in priority order:
1. **Build one project:** FastAPI + PostgreSQL/pgvector + React/TS + pytest + Docker + GitHub Actions + a small RAG feature. Covers Python API, tests/TDD, CI/CD, AI ("Major Asset"). Then add it to `content.ts` and the CV.
2. ~~Deploy~~ Done 2026-12-07: live at https://manuel-teixeira.vercel.app (Vercel project `manuel-teixeira`, team `manuels-projects-87e24362`, auto-deploys `main`, previews per PR). URL is on the CV + Figma CVs. Still to do: add it to LinkedIn.
3. Add tests to this repo (Vitest on `mergeProjects`), then Vitest can go back on the skills list.
4. Raise English toward B2/C1 (a certificate helps).

## CV
Source: `cv/cv-en.html`, `cv/cv-pt.html`, `cv/cv.css`. Re-render to `public/cv/` with headless Chrome:
`chrome --headless=new --no-pdf-header-footer --print-to-pdf=public/cv/manuel-teixeira-cv-en.pdf file:///…/cv/cv-en.html`
Copy the PDFs to `Documentos Pessoais/Candidatura e Currículo/` after re-rendering.

## Goal
A personal portfolio site (single page, English and Portuguese) that shows employers my back-end-focused web dev work. Full project context is in [CONTEXT.md](../CONTEXT.md).

## How to run
```sh
npm install
npm run dev        # dev server (Vite)
npm run typecheck  # the only automated check; passes as of 2026-12-05
npm run build      # tsc -b && vite build -> dist/
```

## Current state
- Stack: React 19 + TypeScript + Vite 6, plain CSS. **Not Next.js.**
- Branch `main` is **1 commit ahead of `origin/main`** and not pushed. That commit is `e6b70f6` feat: add ProjectPage component.
- Project detail pages exist: `src/components/ProjectPage.tsx`, routed by the URL hash (`#/projects/<slug>`) in `src/hooks/useRoute.ts`.
- `public/photo.jpg` now exists.

## In progress
- Nothing mid-change.

## Next steps
1. Review `ProjectPage` and the hash routing (try the `code-reviewer` agent), then push `main`.
2. Update `CONTEXT.md`: it's dated 2026-11-12, so it misses ProjectPage, `useRoute`, `useClock` and `SideNav`, and still says there's no photo.
3. Add `tsconfig.tsbuildinfo` to `.gitignore` and remove it from git (`git rm --cached`). It's a build artefact.
4. Delete the empty `conversation-2026-10-23-203119.txt` at the root.
5. Decide whether to commit the project `CLAUDE.md` (currently untracked) and the `Claude outputs/` folder.
6. Consider adding Vitest for a few tests (for example `mergeProjects` in `src/lib/github.ts`). Tests stand out to reviewers.

## Open questions / blockers
- Deploy: Vercel (decided 2026-12-07). CI = GitHub Actions (`.github/workflows/ci.yml`); next: protect `main` so the CI check is required.
