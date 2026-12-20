import { useMemo, useState } from 'react';
import { ArrowUpRight, Bookmark, Check, ExternalLink, RefreshCw, Search } from 'lucide-react';
import type {
  BrickEngineSnapshot,
  RetailTool,
  RetailToolCategory,
  RetailToolPricing,
  RetailToolScale,
  SavedArticleRecord,
} from '../types';

interface RetailToolsViewProps {
  snapshot: BrickEngineSnapshot;
  refreshing: boolean;
  savedArticles: SavedArticleRecord[];
  onRefreshFeed: () => void;
  onToggleSaveTool: (tool: RetailTool) => Promise<void>;
  onOpenStoreSync: () => void;
  onOpenStoreSyncDocs: (slug?: string) => void;
  onOpenSaved: () => void;
}

const CATEGORIES: ('All' | RetailToolCategory)[] = [
  'All',
  'POS & Billing',
  'Inventory & ERP',
  'Credit & Ledger',
  'UPI & Payments',
  'GST & Compliance',
  'WhatsApp & Local Growth',
  'Accounting & Tax',
  'Hardware & Backup',
];

const SCALES: ('All' | RetailToolScale)[] = [
  'All',
  'All Sizes',
  'Small Shop',
  'Growing Store',
  'Supermarket',
  'Multi-Branch',
];

const PRICINGS: ('All' | RetailToolPricing)[] = [
  'All',
  'Free',
  'Freemium',
  'Paid',
  'Open Source',
];

export function RetailToolsView({
  snapshot,
  refreshing,
  savedArticles,
  onRefreshFeed,
  onToggleSaveTool,
  onOpenStoreSync,
  onOpenStoreSyncDocs,
  onOpenSaved,
}: RetailToolsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | RetailToolCategory>('All');
  const [selectedScale, setSelectedScale] = useState<'All' | RetailToolScale>('All');
  const [selectedPricing, setSelectedPricing] = useState<'All' | RetailToolPricing>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(14);

  const tools = snapshot.tools || [];
  const featuredStoreSync = tools.find((t) => t.id === 'tool-storesync-pos');

  const savedIds = useMemo(
    () => new Set(savedArticles.map((s) => s.itemId || s.id)),
    [savedArticles]
  );

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tools.filter((tool) => {
      if (selectedCategory !== 'All' && tool.category !== selectedCategory) return false;
      if (selectedScale !== 'All' && tool.scale !== selectedScale) return false;
      if (selectedPricing !== 'All' && tool.pricing !== selectedPricing) return false;
      if (q) {
        const hay = `${tool.name} ${tool.tagline} ${tool.category} ${tool.bestFor} ${tool.tags.join(' ')} ${tool.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [tools, selectedCategory, selectedScale, selectedPricing, searchQuery]);

  const visibleTools = filteredTools.slice(0, visibleCount);
  const lastUpdatedDate = snapshot.lastUpdatedAt
    ? snapshot.lastUpdatedAt.slice(0, 10)
    : 'Today';

  return (
    <div className="space-y-12 max-w-[980px]">
      {/* Page Header */}
      <header className="space-y-4 border-b border-[#171717]/25 pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="font-display text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#171717]">
            Retail Tools
          </h1>
          <div className="flex items-center gap-5 text-xs font-mono uppercase tracking-[0.1em]">
            <button
              type="button"
              onClick={onOpenSaved}
              className="text-zinc-700 hover:text-[#171717] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              Saved ({savedArticles.filter((a) => a.kind === 'tool').length})
            </button>
            <button
              type="button"
              onClick={onRefreshFeed}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 text-[#1E40AF] hover:underline cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Refreshing…' : 'Refresh Tools'}
            </button>
          </div>
        </div>
        <p className="text-base sm:text-lg text-zinc-700 max-w-[68ch] leading-relaxed">
          Essential software, compliance portals, payment systems, and backup utilities for Indian shops — from single-counter provision stores to multi-branch supermarkets. Updated daily by Brick Engine ({tools.length} tools · last synced {lastUpdatedDate}).
        </p>
      </header>

      {/* Featured Spotlight: StoreSync POS */}
      {featuredStoreSync && (
        <section
          aria-label="Featured tool: StoreSync POS"
          className="bg-white border border-[#171717]/20 p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#0018FF]">
              Featured in Brick · Open Source POS
            </span>
            {snapshot.storesync && (
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                {snapshot.storesync.repoName} · commit {snapshot.storesync.latestCommitSha}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-end">
            <div className="space-y-2.5">
              <h2 className="font-poster text-4xl sm:text-5xl font-bold uppercase tracking-tight leading-[0.95] text-[#0018FF]">
                StoreSync
              </h2>
              <p className="text-base sm:text-lg text-[#171717] max-w-[60ch] leading-relaxed">
                Local-first GST POS and multi-branch operations console built on SQLite WAL, real-time Wi-Fi LAN sync, loose-weight billing, FEFO expiry batches, Kadan Kanakku (கடன் கணக்கு), Central Hub transfers, and an Online Storefront.
              </p>
            </div>

            <div className="flex flex-wrap md:flex-col items-start md:items-end gap-3 text-sm font-mono">
              <button
                type="button"
                onClick={onOpenStoreSync}
                className="bg-[#0018FF] text-white px-5 py-2.5 hover:bg-[#0012C7] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                Explore StoreSync
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenStoreSyncDocs('overview')}
                className="text-[#1E40AF] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
              >
                ↘ Read Documentation
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Search & Filters */}
      <section aria-label="Filter retail tools" className="space-y-5 border-b border-[#171717]/20 pb-6">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-zinc-500 absolute left-0 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(14);
            }}
            placeholder="Search POS, UPI, GST, backup, kirana…"
            aria-label="Search retail tools"
            className="w-full bg-transparent border-b border-[#171717]/30 pl-6 pr-2 py-2 text-sm text-[#171717] placeholder:text-zinc-500 focus:outline-none focus:border-[#171717]"
          />
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono">
            <span className="text-zinc-500 uppercase tracking-wider shrink-0">Category:</span>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setVisibleCount(14);
                  }}
                  className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[#171717] font-semibold underline underline-offset-4'
                      : 'text-zinc-600 hover:text-[#1E40AF]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono">
            <label className="flex items-center gap-2">
              <span className="text-zinc-500 uppercase tracking-wider">Store Size:</span>
              <select
                value={selectedScale}
                onChange={(e) => {
                  setSelectedScale(e.target.value as 'All' | RetailToolScale);
                  setVisibleCount(14);
                }}
                className="bg-transparent border-b border-[#171717]/30 py-0.5 text-[#171717] focus:outline-none cursor-pointer"
              >
                {SCALES.map((scale) => (
                  <option key={scale} value={scale}>
                    {scale}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2">
              <span className="text-zinc-500 uppercase tracking-wider">Pricing:</span>
              <select
                value={selectedPricing}
                onChange={(e) => {
                  setSelectedPricing(e.target.value as 'All' | RetailToolPricing);
                  setVisibleCount(14);
                }}
                className="bg-transparent border-b border-[#171717]/30 py-0.5 text-[#171717] focus:outline-none cursor-pointer"
              >
                {PRICINGS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>

            <span className="text-zinc-500 tabular-nums">
              Showing {visibleTools.length} of {filteredTools.length}
            </span>
          </div>
        </div>
      </section>

      {/* Editorial Directory List */}
      <section aria-label="Retail tools list">
        {visibleTools.length === 0 ? (
          <div className="py-10 space-y-3 border-b border-[#171717]/20">
            <p className="text-base text-zinc-700">
              No tools match your current filters. Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedScale('All');
                setSelectedPricing('All');
                setSearchQuery('');
              }}
              className="font-mono text-xs text-[#1E40AF] underline underline-offset-4 cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#171717]/15 border-b border-[#171717]/20">
            {visibleTools.map((tool, index) => {
              const isExpanded = expandedId === tool.id;
              const isSaved = savedIds.has(tool.id);
              const isInternal = tool.url.startsWith('/');

              return (
                <article key={tool.id} className="py-5 space-y-2.5">
                  <div className="grid grid-cols-[28px_1fr] sm:grid-cols-[36px_1fr_auto] gap-x-3 gap-y-2 items-baseline">
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      {String(index + 1).padStart(2, '0')}.
                    </span>

                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        {isInternal ? (
                          <button
                            type="button"
                            onClick={onOpenStoreSync}
                            className="text-lg sm:text-xl font-medium text-[#171717] hover:text-[#0018FF] hover:underline text-left cursor-pointer"
                          >
                            {tool.name}
                          </button>
                        ) : (
                          <a
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-lg sm:text-xl font-medium text-[#171717] hover:text-[#1E40AF] hover:underline inline-flex items-baseline gap-1.5"
                          >
                            <span>{tool.name}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-60" />
                          </a>
                        )}
                        <span className="font-mono text-xs text-zinc-500">
                          {tool.category}
                        </span>
                      </div>

                      <p className="text-sm sm:text-base text-zinc-700 leading-relaxed max-w-[66ch]">
                        {tool.tagline}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-zinc-600 pt-0.5">
                        <span>{tool.scale}</span>
                        <span aria-hidden="true">·</span>
                        <span>{tool.pricing}</span>
                        <span aria-hidden="true">·</span>
                        <span>{tool.source}</span>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : tool.id)}
                          className="text-[#1E40AF] hover:underline cursor-pointer"
                        >
                          {isExpanded ? 'hide notes' : 'why it matters'}
                        </button>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => void onToggleSaveTool(tool)}
                          className="inline-flex items-center gap-1 hover:text-[#171717] cursor-pointer"
                        >
                          {isSaved ? (
                            <>
                              <Check className="w-3 h-3 text-[#1E40AF]" /> saved
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-3 h-3" /> save
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="col-start-2 sm:col-start-3 flex sm:flex-col items-start sm:items-end gap-3 sm:gap-1.5 text-xs font-mono pt-1 sm:pt-0">
                      {isInternal ? (
                        <>
                          <button
                            type="button"
                            onClick={onOpenStoreSync}
                            className="text-[#0018FF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Product page ↘
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenStoreSyncDocs('overview')}
                            className="text-[#1E40AF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Docs ↘
                          </button>
                        </>
                      ) : (
                        <a
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
                        >
                          Open tool ↗
                        </a>
                      )}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="ml-8 sm:ml-12 pt-3 pb-1 space-y-2 text-sm text-zinc-700 border-t border-[#171717]/10 max-w-[66ch]">
                      <p className="leading-relaxed">{tool.summary}</p>
                      <p className="font-mono text-xs text-zinc-600">
                        <strong className="text-[#171717] font-medium">Best for:</strong> {tool.bestFor}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {filteredTools.length > visibleCount && (
          <div className="pt-8">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 14)}
              className="font-mono text-xs uppercase tracking-[0.12em] border border-[#171717]/30 px-5 py-2.5 text-[#171717] hover:bg-[#171717] hover:text-[#ECECE6] transition-colors cursor-pointer"
            >
              Load more tools ({filteredTools.length - visibleCount} remaining)
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
