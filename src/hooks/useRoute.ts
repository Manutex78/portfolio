import { useSyncExternalStore } from "react";

export type Route = { kind: "home" } | { kind: "project"; slug: string };

const PROJECT_HASH = /^#\/projects\/([\w-]+)\/?$/;

const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

// The page is either the home page or a project's page, chosen by the URL hash.
// Anything else (#about, #projects, no hash) is the home page.
export function useRoute(): Route {
  const slug = useSyncExternalStore(subscribe, () => PROJECT_HASH.exec(location.hash)?.[1] ?? "");
  return slug ? { kind: "project", slug } : { kind: "home" };
}
