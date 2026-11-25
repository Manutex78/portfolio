import type { Project } from "../data/content";

// "3D Snowman" -> "3d-snowman": the project's address on the site
export const projectSlug = (p: Project) =>
  p.title
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// A project's page lives in the URL hash, so it works on any static host without server rules
export const projectHref = (p: Project) => `#/projects/${projectSlug(p)}`;
