import { BRICK_ENGINE_SEED } from '../data/brickEngineSeed';
import type { BrickEngineSnapshot } from '../types';

const BRICK_CACHE_KEY = 'brick_engine_snapshot_v1';

function normalizeSnapshot(parsed: BrickEngineSnapshot): BrickEngineSnapshot {
  const seedTools = BRICK_ENGINE_SEED.tools || [];
  const incomingTools = Array.isArray(parsed.tools) ? parsed.tools : [];
  const mergedById = new Map<string, (typeof seedTools)[number]>();
  for (const t of seedTools) mergedById.set(t.id, t);
  for (const t of incomingTools) mergedById.set(t.id, t);
  const tools = Array.from(mergedById.values()).sort((a, b) => {
    if (Boolean(a.isBrickNative) !== Boolean(b.isBrickNative)) {
      return a.isBrickNative ? -1 : 1;
    }
    return 0;
  });

  return {
    ...BRICK_ENGINE_SEED,
    ...parsed,
    tools,
    storesync: parsed.storesync || BRICK_ENGINE_SEED.storesync,
  };
}

export function loadCachedBrickSnapshot(): BrickEngineSnapshot {
  try {
    const raw = localStorage.getItem(BRICK_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as BrickEngineSnapshot;
      if (Array.isArray(parsed.articles) && Array.isArray(parsed.jobs)) {
        return normalizeSnapshot(parsed);
      }
    }
  } catch {
    // ignore storage errors
  }
  return BRICK_ENGINE_SEED;
}

function saveCachedBrickSnapshot(snapshot: BrickEngineSnapshot): void {
  try {
    localStorage.setItem(BRICK_CACHE_KEY, JSON.stringify(snapshot));
  } catch {
    // ignore storage quota errors
  }
}

async function fetchStaticSnapshot(): Promise<BrickEngineSnapshot | null> {
  try {
    const baseUrl = import.meta.env.BASE_URL || '/';
    const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    const res = await fetch(`${cleanBase}data/brick-engine.json?t=${Date.now()}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as BrickEngineSnapshot;
    if (!Array.isArray(data.articles) || !Array.isArray(data.jobs)) return null;
    return normalizeSnapshot(data);
  } catch {
    return null;
  }
}

export async function fetchBrickFeed(): Promise<BrickEngineSnapshot> {
  // 1. Try live Express server API (returns auto-refreshed RSS + Gist/disk snapshot)
  try {
    const res = await fetch('/api/brick/feed', { cache: 'no-store' });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = (await res.json()) as BrickEngineSnapshot;
      if (Array.isArray(data.articles)) {
        saveCachedBrickSnapshot(data);
        return data;
      }
    }
  } catch {
    // Static deploy (GitHub Pages) has no /api server; fall back cleanly below
  }

  // 2. Try static daily-updated snapshot committed by GitHub Actions
  const staticSnap = await fetchStaticSnapshot();
  if (staticSnap) {
    saveCachedBrickSnapshot(staticSnap);
    return staticSnap;
  }

  // 3. Fallback to cached or bundled seed
  return loadCachedBrickSnapshot();
}

export async function refreshBrickFeed(): Promise<{
  snapshot: BrickEngineSnapshot;
  liveServerUsed: boolean;
}> {
  try {
    const res = await fetch('/api/brick/refresh', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = (await res.json()) as BrickEngineSnapshot;
      if (Array.isArray(data.articles)) {
        saveCachedBrickSnapshot(data);
        return { snapshot: data, liveServerUsed: true };
      }
    }
  } catch {
    // static hosting fallback
  }

  const staticSnap = await fetchStaticSnapshot();
  if (staticSnap) {
    saveCachedBrickSnapshot(staticSnap);
    return { snapshot: staticSnap, liveServerUsed: false };
  }

  return { snapshot: loadCachedBrickSnapshot(), liveServerUsed: false };
}

export async function evolveBrickChaptersNow(): Promise<{
  snapshot: BrickEngineSnapshot;
  liveServerUsed: boolean;
}> {
  try {
    const res = await fetch('/api/brick/evolve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    const contentType = res.headers.get('content-type') || '';
    if (res.ok && contentType.includes('application/json')) {
      const data = (await res.json()) as BrickEngineSnapshot;
      if (Array.isArray(data.articles)) {
        saveCachedBrickSnapshot(data);
        return { snapshot: data, liveServerUsed: true };
      }
    }
  } catch {
    // static hosting fallback
  }

  const staticSnap = await fetchStaticSnapshot();
  if (staticSnap) {
    saveCachedBrickSnapshot(staticSnap);
    return { snapshot: staticSnap, liveServerUsed: false };
  }

  return { snapshot: loadCachedBrickSnapshot(), liveServerUsed: false };
}
