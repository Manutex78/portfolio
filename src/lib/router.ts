import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

export type Route =
  | { page: "home" | "work" | "about" | "contact" | "notFound" }
  | { page: "project"; slug: string };

export function parseRoute(pathname: string): Route {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return { page: "home" };
  if (path === "/work") return { page: "work" };
  if (path === "/about") return { page: "about" };
  if (path === "/contact") return { page: "contact" };
  const project = /^\/work\/([\w-]+)$/.exec(path);
  return project ? { page: "project", slug: project[1] } : { page: "notFound" };
}

// Links shared before the redesign looked like /#/projects/modo
const oldProject = /^#\/projects\/([\w-]+)\/?$/.exec(location.hash);
if (oldProject) history.replaceState(null, "", `/work/${oldProject[1]}`);

const subscribe = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};

export const useRoute = () => parseRoute(useSyncExternalStore(subscribe, () => location.pathname));

export function navigate(path: string) {
  history.pushState(null, "", path);
  const update = () => {
    // pushState is silent, so tell useRoute ourselves; flushSync has the new page ready before we scroll
    flushSync(() => window.dispatchEvent(new PopStateEvent("popstate")));
    window.scrollTo(0, 0);
    // Keyboard and screen reader users continue from the new page, not from the old link
    document.getElementById("main")?.focus({ preventScroll: true });
  };
  // Back and Forward skip the animation, so the browser can restore the scroll position itself
  const animate = "startViewTransition" in document && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (animate) document.startViewTransition(update);
  else update();
}
