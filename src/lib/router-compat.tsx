/**
 * Compatibility layer that maps the react-router-dom API used by the original
 * app onto TanStack Router, so page and component code stays unchanged.
 */
import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import {
  useNavigate as useTanstackNavigate,
  useParams as useTanstackParams,
  useRouterState,
  Link as TanstackLink,
} from "@tanstack/react-router";

export type NavigateOptions = { replace?: boolean; state?: unknown };

export function useNavigate() {
  const navigate = useTanstackNavigate();
  return (to: string | number, options?: NavigateOptions) => {
    if (typeof to === "number") {
      if (typeof window !== "undefined") window.history.go(to);
      return;
    }
    navigate({ href: to, replace: options?.replace });
  };
}

export function useParams<T extends Record<string, string | undefined> = Record<string, string | undefined>>() {
  const params = (useTanstackParams as unknown as (opts: { strict: boolean }) => unknown)({
    strict: false,
  });
  return params as T;
}

export function useLocation() {
  return useRouterState({ select: (s) => s.location });
}

export function useSearchParams(): [URLSearchParams, (next: URLSearchParams) => void] {
  const search = useRouterState({ select: (s) => s.location.searchStr });
  const navigate = useTanstackNavigate();
  const params = new URLSearchParams(search);
  const setParams = (next: URLSearchParams) => {
    const qs = next.toString();
    navigate({ href: `${window.location.pathname}${qs ? `?${qs}` : ""}` });
  };
  return [params, setParams];
}

type BaseLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className"> & {
  to: string;
  replace?: boolean;
  children?: ReactNode;
  className?: string;
};

export const Link = forwardRef<HTMLAnchorElement, BaseLinkProps>(({ to, replace, ...props }, ref) => {
  const Any = TanstackLink as unknown as React.ComponentType<Record<string, unknown>>;
  return <Any ref={ref} to={to} replace={replace} {...props} />;
});
Link.displayName = "Link";

export type NavLinkRenderProps = { isActive: boolean; isPending: boolean; isTransitioning: boolean };

export type NavLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "style"> & {
  to: string;
  replace?: boolean;
  end?: boolean;
  children?: ReactNode;
  className?: string | ((props: NavLinkRenderProps) => string | undefined);
  style?: React.CSSProperties | ((props: NavLinkRenderProps) => React.CSSProperties | undefined);
};

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ to, end, className, style, ...props }, ref) => {
    const pathname = useRouterState({ select: (s) => s.location.pathname });
    const isActive = end ? pathname === to : pathname === to || pathname.startsWith(to.endsWith("/") ? to : `${to}/`);
    const render: NavLinkRenderProps = { isActive, isPending: false, isTransitioning: false };
    return (
      <Link
        ref={ref}
        to={to}
        className={typeof className === "function" ? className(render) : className}
        style={typeof style === "function" ? style(render) : style}
        {...props}
      />
    );
  },
);
NavLink.displayName = "NavLink";
