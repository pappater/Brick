import type { PortalTab } from '../types';

export interface AppRoute {
  tab: PortalTab;
  chapterId?: string | null;
  docSlug?: string | null;
}

export const DEFAULT_STORESYNC_DOC_SLUG = 'overview';

function getNormalizedBase(): string {
  const raw = import.meta.env.BASE_URL || '/';
  if (raw === '/' || raw === './') return '/';
  const withLead = raw.startsWith('/') ? raw : `/${raw}`;
  return withLead.endsWith('/') ? withLead : `${withLead}/`;
}

export function stripBasePath(pathname: string): string {
  const base = getNormalizedBase();
  if (base !== '/') {
    const baseNoSlash = base.slice(0, -1);
    if (pathname.toLowerCase() === baseNoSlash.toLowerCase()) {
      return '/';
    }
    if (pathname.toLowerCase().startsWith(base.toLowerCase())) {
      return `/${pathname.slice(base.length)}`;
    }
  }
  return pathname.startsWith('/') ? pathname : `/${pathname}`;
}

export function parseRoute(pathname: string): AppRoute {
  const relative = stripBasePath(pathname).replace(/\/+$/, '') || '/';
  const segments = relative.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { tab: 'profiler' };
  }

  const head = segments[0].toLowerCase();

  if (head === 'setup' || head === 'store-setup' || head === 'profiler') {
    return { tab: 'profiler' };
  }
  if (head === 'training') {
    return {
      tab: 'training',
      chapterId: segments[1] ? decodeURIComponent(segments[1]) : null,
    };
  }
  if (head === 'execution') {
    return { tab: 'execution' };
  }
  if (head === 'news') {
    return { tab: 'news' };
  }
  if (head === 'jobs') {
    return { tab: 'jobs' };
  }
  if (head === 'tools') {
    return { tab: 'tools' };
  }
  if (head === 'saved') {
    return { tab: 'saved' };
  }
  if (head === 'storesync') {
    const sub = segments[1]?.toLowerCase();
    if (sub === 'docs' || sub === 'doc' || sub === 'documentation') {
      return {
        tab: 'storesync-docs',
        docSlug: segments[2] ? decodeURIComponent(segments[2]).toLowerCase() : DEFAULT_STORESYNC_DOC_SLUG,
      };
    }
    return { tab: 'storesync' };
  }

  return { tab: 'profiler' };
}

export function buildRelativePath(route: AppRoute): string {
  switch (route.tab) {
    case 'profiler':
      return '/';
    case 'training':
      return route.chapterId ? `/training/${encodeURIComponent(route.chapterId)}` : '/training';
    case 'execution':
      return '/execution';
    case 'news':
      return '/news';
    case 'jobs':
      return '/jobs';
    case 'tools':
      return '/tools';
    case 'saved':
      return '/saved';
    case 'storesync':
      return '/StoreSync';
    case 'storesync-docs':
      return route.docSlug
        ? `/StoreSync/docs/${encodeURIComponent(route.docSlug)}`
        : `/StoreSync/docs/${DEFAULT_STORESYNC_DOC_SLUG}`;
    default:
      return '/';
  }
}

export function buildPath(route: AppRoute): string {
  const base = getNormalizedBase();
  const rel = buildRelativePath(route);
  if (base === '/') return rel;
  if (rel === '/') return base;
  return `${base.slice(0, -1)}${rel}`;
}

export function getShareUrl(route: AppRoute): string {
  const path = buildPath(route);
  if (typeof window === 'undefined') return path;
  return `${window.location.origin}${path}`;
}

export function navigateTo(route: AppRoute, options?: { replace?: boolean }): void {
  if (typeof window === 'undefined') return;
  const target = buildPath(route);
  const current = window.location.pathname;
  if (current === target) return;
  if (options?.replace) {
    window.history.replaceState(null, '', target);
  } else {
    window.history.pushState(null, '', target);
  }
}

export function getRouteDocumentTitle(route: AppRoute, docTitle?: string): string {
  switch (route.tab) {
    case 'profiler':
      return 'Brick — Store Setup & Retail Playbook';
    case 'training':
      return route.chapterId
        ? `Chapter ${route.chapterId} · Training Manual — Brick`
        : 'Training Manual — Brick';
    case 'execution':
      return 'Live Execution Playbook — Brick';
    case 'news':
      return 'Retail Wire — Brick';
    case 'jobs':
      return 'Retail Jobs — Brick';
    case 'tools':
      return 'Retail Tools Directory — Brick';
    case 'saved':
      return 'Saved Library — Brick';
    case 'storesync':
      return 'StoreSync — Local-First GST POS · Brick';
    case 'storesync-docs':
      return docTitle
        ? `${docTitle} — StoreSync Docs · Brick`
        : 'Documentation — StoreSync · Brick';
    default:
      return 'Brick — Retail Intelligence, Training Manual & Store Playbook';
  }
}
