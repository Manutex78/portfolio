import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { navigate } from "../lib/router";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

// A real <a> for pages of this site: a plain click changes page without a reload,
// while Ctrl/Cmd/Shift/middle click still open a new tab as usual
export function Link({ href, onClick, ...rest }: LinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(href);
  };
  return <a href={href} onClick={handleClick} {...rest} />;
}
