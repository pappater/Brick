import { useMemo, useState } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';
import type {
  BrickEngineSnapshot,
  NewsRegionScope,
  RetailArticle,
  SavedArticleRecord,
} from '../types';

interface RetailNewsViewProps {
  snapshot: BrickEngineSnapshot;
  loading: boolean;
  refreshing: boolean;
  evolving: boolean;
  savedArticles: SavedArticleRecord[];
  isSignedIn: boolean;
  onRefreshFeed: () => void;
  onEvolveChapters: () => void;
  onToggleSaveArticle: (article: RetailArticle) => Promise<void>;
  onOpenSaved: () => void;
}

const REGION_FILTERS: ('All' | NewsRegionScope)[] = [
  'All',
  'Tamil Nadu',
  'South India',
  'India Business',
  'Global',
  'Evergreen Classics',
];

export function RetailNewsView({
  snapshot,
  loading,
  refreshing,
  evolving,
  savedArticles,
  isSignedIn,
  onRefreshFeed,
  onEvolveChapters,
  onToggleSaveArticle,
  onOpenSaved,
}: RetailNewsViewProps) {
  const [regionFilter, setRegionFilter] = useState<'All' | NewsRegionScope>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showEngineNotes, setShowEngineNotes] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(12);

  const savedIds = useMemo(
    () => new Set(savedArticles.map((item) => item.itemId || item.id)),
    [savedArticles]
  );

  const regionCounts = useMemo(() => {
    const counts: Record<string, number> = { All: snapshot.articles.length };
    for (const art of snapshot.articles) {
      counts[art.region] = (counts[art.region] || 0) + 1;
    }
    return counts;
  }, [snapshot.articles]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return snapshot.articles.filter((art) => {
      if (regionFilter !== 'All' && art.region !== regionFilter) return false;
      if (!q) return true;
      return `${art.title} ${art.summary} ${art.source} ${art.region} ${art.tags.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [snapshot.articles, regionFilter, searchQuery]);

  const visibleArticles = filteredArticles.slice(0, visibleLimit);
  const hasMore = filteredArticles.length > visibleLimit;

  const updatedDate = snapshot.lastUpdatedAt
    ? new Date(snapshot.lastUpdatedAt).toLocaleString('en-IN', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Today';

  return (
    <div className="space-y-12 max-w-[920px]">
      {/* HN-Inspired Clean Masthead on Warm Paper */}
      <header className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171717]/25 pb-5">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#171717]">
              Retail Wire
            </h1>
            <p className="text-base sm:text-lg text-zinc-700 mt-2">
              Fresh retail news & timeless reading from Tamil Nadu, South India, India Business & Global grocery markets—deduplicated for shop owners.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <button
              type="button"
              disabled={refreshing}
              onClick={onRefreshFeed}
              className="inline-flex items-center gap-1.5 text-[#1E40AF] hover:underline cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Refreshing...' : 'Refresh Feed'}
            </button>

            <button
              type="button"
              disabled={evolving}
              onClick={onEvolveChapters}
              className="text-[#171717] hover:underline cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              {evolving ? 'Syncing Chapters...' : 'Sync Chapters Now'}
            </button>

            <button
              type="button"
              onClick={() => setShowEngineNotes((v) => !v)}
              className="text-zinc-600 hover:underline cursor-pointer whitespace-nowrap"
            >
              {showEngineNotes ? '− Hide Engine Log' : '+ Brick Engine Log'}
            </button>
          </div>
        </div>

        {/* Hidden Until Clicked: Brick Engine Architecture & Chapter Growth Log */}
        {showEngineNotes && (
          <section className="border-b border-[#171717]/20 pb-6 space-y-4 text-sm sm:text-base text-zinc-700">
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              How Brick Engine Works · Zero Clutter + Daily Growth
            </div>
            <p className="leading-relaxed">
              Brick combines <strong>real-time visit refresh</strong> (live India/TN/Global RSS feeds deduplicated by canonical URL & headline similarity) with a <strong>daily scheduled workflow</strong> that updates the stored snapshot (and optional archival GitHub Gist), pruning stale clutter while keeping evergreen classics and distilling weekly insights directly into your chapters and Store Setup choices.
            </p>
            <div className="flex flex-wrap gap-6 text-xs font-mono text-zinc-600 tabular-nums">
              <span>Last Feed Refresh: {updatedDate}</span>
              <span>Articles Kept: {snapshot.articles.length}</span>
              <span>Evergreen Classics: {regionCounts['Evergreen Classics'] || 0}</span>
              <span>Chapter Updates Added: {snapshot.chapterUpdates.length}</span>
              <span>Setup Growth Options: {snapshot.setupGrowth.length}</span>
              <span>Archive: {snapshot.gistConfigured ? 'GitHub Gist + Daily JSON' : 'Daily Snapshot JSON'}</span>
            </div>
            {snapshot.evolutionLog.length > 0 && (
              <div className="pt-2 space-y-1 text-xs font-mono text-zinc-600">
                {snapshot.evolutionLog.slice(0, 3).map((entry, idx) => (
                  <div key={idx}>
                    {entry.date} · {entry.summary}
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Single-Row HN Filter Strip & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#171717]/15 pb-4">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {REGION_FILTERS.map((scope) => (
              <button
                key={scope}
                type="button"
                onClick={() => {
                  setRegionFilter(scope);
                  setVisibleLimit(12);
                }}
                className={`cursor-pointer pb-0.5 border-b whitespace-nowrap ${
                  regionFilter === scope
                    ? 'border-[#171717] text-[#171717] font-semibold'
                    : 'border-transparent text-zinc-600 hover:text-[#171717]'
                }`}
              >
                {scope}
                <span className="font-mono text-xs text-zinc-500 ml-1 tabular-nums">
                  ({regionCounts[scope] || 0})
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleLimit(12);
              }}
              placeholder="Filter stories (GST, DMart, UPI, rice)..."
              className="w-full sm:w-64 py-1 text-sm bg-transparent border-b border-[#171717]/25 focus:outline-none focus:border-[#171717]"
            />
            <button
              type="button"
              onClick={onOpenSaved}
              className="font-mono text-xs text-[#1E40AF] hover:underline cursor-pointer whitespace-nowrap"
            >
              Saved ({savedArticles.length})
            </button>
          </div>
        </div>
      </header>

      {/* HN Numbered Editorial Article Stream */}
      {loading && snapshot.articles.length === 0 ? (
        <p className="text-lg text-zinc-600 py-8">Loading retail wire...</p>
      ) : filteredArticles.length === 0 ? (
        <p className="text-lg text-zinc-600 py-8">
          No stories match that filter. Switch back to All or clear search.
        </p>
      ) : (
        <div className="space-y-6">
          <ol className="divide-y divide-[#171717]/15 border-b border-[#171717]/20">
            {visibleArticles.map((art, index) => {
              const isSaved = savedIds.has(art.id);
              const isExpanded = expandedId === art.id;
              const rank = String(index + 1).padStart(2, '0');

              return (
                <li key={art.id} className="py-5 space-y-2">
                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <span className="font-mono text-sm text-zinc-500 tabular-nums shrink-0">
                      {rank}.
                    </span>
                    <div className="min-w-0 space-y-1.5 flex-1">
                      <div className="text-lg sm:text-[21px] leading-snug text-[#171717]">
                        <a
                          href={art.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline font-medium inline"
                        >
                          {art.title}
                        </a>
                        <span className="font-mono text-xs text-zinc-500 ml-2">
                          ({art.domain})
                        </span>
                      </div>

                      {/* Clean Unboxed HN Metadata Line */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-zinc-600">
                        <span className="tabular-nums">{art.points} pts</span>
                        <span aria-hidden="true">·</span>
                        <span>{art.region}</span>
                        <span aria-hidden="true">·</span>
                        <span>{art.source}</span>
                        <span aria-hidden="true">·</span>
                        <span>{art.ageLabel}</span>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => onToggleSaveArticle(art)}
                          className={`cursor-pointer hover:underline ${
                            isSaved ? 'text-[#171717] font-semibold' : 'text-[#1E40AF]'
                          }`}
                        >
                          {isSaved ? 'saved ✓' : 'save'}
                        </button>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : art.id)}
                          className="text-zinc-700 hover:underline cursor-pointer"
                        >
                          {isExpanded ? 'hide takeaway' : 'shop takeaway'}
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="pt-3 pb-1 space-y-2.5 text-base sm:text-lg text-zinc-800 leading-relaxed max-w-2xl">
                          <p>{art.summary}</p>
                          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-600">
                            <span>Topics: {art.tags.join(', ')}</span>
                            <a
                              href={art.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#1E40AF] hover:underline"
                            >
                              Read / search full story <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            {!isSignedIn && (
                              <span>Sign in via MENU to sync saved reading across devices.</span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-zinc-600">
            <span className="tabular-nums">
              Showing {visibleArticles.length} of {filteredArticles.length}{' '}
              {regionFilter === 'All' ? 'articles' : `${regionFilter} items`}
            </span>
            {hasMore && (
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 12)}
                className="px-4 py-2 border border-[#171717]/30 text-[#171717] hover:border-[#171717] cursor-pointer"
              >
                Load more ({filteredArticles.length - visibleLimit} remaining)
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
