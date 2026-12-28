import type { CSSProperties } from "react";
import type { Project } from "../data/content";

/** The name shown on the page; the title is only its address when a project has both */
export const projectName = (p: Project) => p.name ?? p.title;

// "3D Snowman" -> "3d-snowman": the project's address on the site
export const projectSlug = (p: Pick<Project, "title">) =>
  p.title
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const projectHref = (p: Pick<Project, "title">) => `/work/${projectSlug(p)}`;

/** Marks a project's name, so the browser can animate it from one page to the next */
export const projectTransition = (p: Pick<Project, "title">): CSSProperties => ({
  viewTransitionName: `project-${projectSlug(p)}`,
});
