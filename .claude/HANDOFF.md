# Handoff

Starting point for the next session. Keep this current while working, not only at the end.

_Last updated: 2026-12-05_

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
- Deploy target? `vite.config.ts` uses `base: "./"`, which suits GitHub Pages. Vercel would also work.
