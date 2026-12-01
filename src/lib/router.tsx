'use client';
/**
 * Router adapter for Next.js.
 *
 * Components keep the small API they were written against (Link `to`, useLocation, useParams,
 * useSearchParam, useNavigate); underneath it is next/link and next/navigation, so links are
 * client-side, prefetched, and respect the GitHub Pages base path automatically.
 */
import NextLink from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from 'react';

export function normalise(path: string): string {
  if (!path.startsWith('/')) path = `/${path}`;
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return path;
}

/** Current path without the base path or a trailing slash, e.g. '/platform/capsmart'. */
export function useLocation(): { pathname: string } {
  return { pathname: normalise(usePathname() || '/') };
}

const SEARCH_EVENT = 'hc:search';

/**
 * Reads a query parameter on the client. Static export has no request-time query, so it is `null`
 * during prerendering and fills in after hydration (this avoids a Suspense boundary that would blank
 * the page in the static HTML).
 */
export function useSearchParam(key: string): string | null {
  const [value, setValue] = useState<string | null>(null);
  useEffect(() => {
    const read = () => setValue(new URLSearchParams(window.location.search).get(key));
    read();
    window.addEventListener(SEARCH_EVENT, read);
    window.addEventListener('popstate', read);
    return () => {
      window.removeEventListener(SEARCH_EVENT, read);
      window.removeEventListener('popstate', read);
    };
  }, [key]);
  return value;
}

export function useNavigate() {
  const router = useRouter();
  const current = useLocation().pathname;
  return useCallback(
    (to: string, opts?: { replace?: boolean; keepScroll?: boolean }) => {
      const [path, search = ''] = to.split('?');
      // Query-only change on the same page (e.g. compare selection): update the URL in place.
      if (normalise(path) === current) {
        const url = `${window.location.pathname}${search ? `?${search}` : ''}`;
        try {
          if (opts?.replace) window.history.replaceState(window.history.state, '', url);
          else window.history.pushState(window.history.state, '', url);
        } catch {
          /* sandboxed viewers can refuse history updates */
        }
        window.dispatchEvent(new Event(SEARCH_EVENT));
        if (!opts?.keepScroll) window.scrollTo({ top: 0 });
        return;
      }
      if (opts?.replace) router.replace(to, { scroll: !opts?.keepScroll });
      else router.push(to, { scroll: !opts?.keepScroll });
    },
    [router, current],
  );
}

const ParamsContext = createContext<Record<string, string>>({});
export const ParamsProvider = ParamsContext.Provider;
export const useParams = () => useContext(ParamsContext);

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string;
  /** Mark as current page (adds aria-current) when the path matches. */
  matchCurrent?: 'exact' | 'prefix';
  children?: ReactNode;
};

export function Link({ to, matchCurrent, children, ...rest }: LinkProps) {
  const { pathname } = useLocation();
  const isExternal = /^(https?:|mailto:|tel:)/.test(to);
  if (isExternal) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  const target = normalise(to.split(/[?#]/)[0]);
  const current =
    matchCurrent === 'exact' ? pathname === target : matchCurrent === 'prefix' ? pathname.startsWith(target) : false;
  return (
    <NextLink href={to} aria-current={current ? 'page' : undefined} {...rest}>
      {children}
    </NextLink>
  );
}
