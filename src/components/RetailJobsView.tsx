import { useMemo, useState } from 'react';
import { ExternalLink, RefreshCw } from 'lucide-react';
import type {
  BrickEngineSnapshot,
  RetailJob,
  RetailJobRole,
  SavedArticleRecord,
} from '../types';

interface RetailJobsViewProps {
  snapshot: BrickEngineSnapshot;
  refreshing: boolean;
  savedArticles: SavedArticleRecord[];
  onRefreshFeed: () => void;
  onToggleSaveJob: (job: RetailJob) => Promise<void>;
  onOpenSaved: () => void;
}

const ROLE_FILTERS: ('All' | RetailJobRole)[] = [
  'All',
  'Store Manager',
  'Cashier & Billing',
  'Floor & Inventory',
  'Warehouse & Ops',
  'Procurement & Category',
];

const REGION_FILTERS: ('All' | RetailJob['stateFocus'])[] = [
  'All',
  'Tamil Nadu',
  'Kerala',
  'Andhra Pradesh',
  'South India',
  'India',
];

export function RetailJobsView({
  snapshot,
  refreshing,
  savedArticles,
  onRefreshFeed,
  onToggleSaveJob,
  onOpenSaved,
}: RetailJobsViewProps) {
  const [roleFilter, setRoleFilter] = useState<'All' | RetailJobRole>('All');
  const [regionFilter, setRegionFilter] = useState<'All' | RetailJob['stateFocus']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const savedIds = useMemo(
    () => new Set(savedArticles.map((item) => item.itemId || item.id)),
    [savedArticles]
  );

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return snapshot.jobs.filter((job) => {
      if (roleFilter !== 'All' && job.roleType !== roleFilter) return false;
      if (regionFilter !== 'All' && job.stateFocus !== regionFilter) return false;
      if (!q) return true;
      return `${job.title} ${job.company} ${job.location} ${job.roleType} ${job.summary}`
        .toLowerCase()
        .includes(q);
    });
  }, [snapshot.jobs, roleFilter, regionFilter, searchQuery]);

  return (
    <div className="space-y-12 max-w-[920px]">
      <header className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171717]/25 pb-5">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#171717]">
              Retail Jobs
            </h1>
            <p className="text-base sm:text-lg text-zinc-700 mt-2">
              Active openings across DMart, Reliance Digital, Reliance Smart, More Retail, Spencer’s, Blinkit, and Zepto—tracked daily & deduplicated.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <button
              type="button"
              disabled={refreshing}
              onClick={onRefreshFeed}
              className="inline-flex items-center gap-1.5 text-[#1E40AF] hover:underline cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Updating...' : 'Refresh Jobs'}
            </button>

            <button
              type="button"
              onClick={onOpenSaved}
              className="text-zinc-700 hover:underline cursor-pointer whitespace-nowrap"
            >
              Saved ({savedArticles.length})
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="space-y-4 border-b border-[#171717]/15 pb-4">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {ROLE_FILTERS.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setRoleFilter(role)}
                className={`cursor-pointer pb-0.5 border-b whitespace-nowrap ${
                  roleFilter === role
                    ? 'border-[#171717] text-[#171717] font-semibold'
                    : 'border-transparent text-zinc-600 hover:text-[#171717]'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <span className="text-zinc-500 uppercase">Region:</span>
              {REGION_FILTERS.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegionFilter(reg)}
                  className={`cursor-pointer hover:underline whitespace-nowrap ${
                    regionFilter === reg ? 'text-[#171717] font-semibold underline' : 'text-zinc-600'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search company or city (DMart, Reliance, Chennai)..."
              className="w-full sm:w-72 py-1 text-sm bg-transparent border-b border-[#171717]/25 focus:outline-none focus:border-[#171717]"
            />
          </div>
        </div>
      </header>

      {filteredJobs.length === 0 ? (
        <p className="text-lg text-zinc-600 py-8">
          No job listings match your current filters. Clear search or switch role filter to All.
        </p>
      ) : (
        <ol className="divide-y divide-[#171717]/15 border-b border-[#171717]/20">
          {filteredJobs.map((job, idx) => {
            const isSaved = savedIds.has(job.id);
            const isExpanded = expandedId === job.id;
            const rank = String(idx + 1).padStart(2, '0');

            return (
              <li key={job.id} className="py-5 space-y-2">
                <div className="flex items-baseline gap-3 sm:gap-4">
                  <span className="font-mono text-sm text-zinc-500 tabular-nums shrink-0">
                    {rank}.
                  </span>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="text-lg sm:text-[21px] leading-snug text-[#171717]">
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline font-medium inline"
                      >
                        {job.title}
                      </a>
                      <span className="font-mono text-xs text-zinc-600 ml-2">
                        ({job.company})
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-zinc-600">
                      <span>{job.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{job.roleType}</span>
                      {job.payHint && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{job.payHint}</span>
                        </>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>{job.source}</span>
                      <span aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => onToggleSaveJob(job)}
                        className={`cursor-pointer hover:underline ${
                          isSaved ? 'text-[#171717] font-semibold' : 'text-[#1E40AF]'
                        }`}
                      >
                        {isSaved ? 'saved ✓' : 'save'}
                      </button>
                      <span aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : job.id)}
                        className="text-zinc-700 hover:underline cursor-pointer"
                      >
                        {isExpanded ? 'hide details' : 'role details'}
                      </button>
                      <span aria-hidden="true">·</span>
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#1E40AF] hover:underline"
                      >
                        apply <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    {isExpanded && (
                      <p className="pt-2 text-base sm:text-lg text-zinc-800 leading-relaxed max-w-2xl">
                        {job.summary}
                      </p>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
