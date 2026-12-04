import { useEffect, useState } from 'react';
import type { AnchorHTMLAttributes, MouseEvent } from 'react';

/** Static hosts (GitHub Pages) build with an absolute Vite base like /thrift-savings-suite/case-study/. */
const BASE = import.meta.env.BASE_URL.startsWith('/') ? import.meta.env.BASE_URL.replace(/\/+$/, '') : '';
const DEEP_LINK_KEY = 'thrift-pages-deep-link';

const stripBase = (pathname: string) => {
  if (!BASE) return pathname;
  if (pathname === BASE) return '/';
  return pathname.startsWith(`${BASE}/`) ? pathname.slice(BASE.length) : pathname;
};

const withBase = (to: string) => (BASE ? `${BASE}${to.startsWith('/') ? to : `/${to}`}` : to);

const normalize = (pathname: string) => {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
};

/** The Pages 404.html redirect parks a deep path here so a reload can reopen it. */
const restoreDeepLink = () => {
  if (!BASE) return;
  const saved = sessionStorage.getItem(DEEP_LINK_KEY);
  if (!saved) return;
  sessionStorage.removeItem(DEEP_LINK_KEY);
  window.history.replaceState({}, '', withBase(saved));
};

export const usePath = () => {
  const [path, setPath] = useState(() => {
    restoreDeepLink();
    return normalize(stripBase(window.location.pathname));
  });

  useEffect(() => {
    const update = () => setPath(normalize(stripBase(window.location.pathname)));
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);

  return path;
};

export function navigate(to: string) {
  const target = withBase(to);
  const url = new URL(target, window.location.origin);
  const samePath = normalize(url.pathname) === normalize(window.location.pathname);

  if (samePath) {
    if (url.hash) document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  window.history.pushState({}, '', target);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

/** An anchor that keeps in-site navigation in the client, new tabs and modifiers intact. */
export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!to.startsWith('/')) return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={withBase(to)} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
