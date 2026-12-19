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

const EXPERIENCE_FILTERS = ['All', 'Fresher OK', '1–2 yrs', '3+ yrs'] as const;
type ExperienceFilter = (typeof EXPERIENCE_FILTERS)[number];

function matchesExperience(jobExp: string | undefined, filter: ExperienceFilter): boolean {
  if (filter === 'All') return true;
  if (!jobExp) return false;
  const lower = jobExp.toLowerCase();
  if (filter === 'Fresher OK') {
    return lower.includes('fresher') || lower.includes('0–') || lower.includes('0-');
  }
  if (filter === '1–2 yrs') {
    return lower.includes('1–') || lower.includes('1-') || lower.includes('0–2') || lower.includes('2–4') || lower.includes('2–5');
  }
  return lower.includes('3–') || lower.includes('3+') || lower.includes('4+');
}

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
  const [companyFilter, setCompanyFilter] = useState<string>('All');
  const [expFilter, setExpFilter] = useState<ExperienceFilter>('All');
  const [savedOnly, setSavedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [visibleLimit, setVisibleLimit] = useState(12);

  const savedIds = useMemo(
    () => new Set(savedArticles.map((item) => item.itemId || item.id)),
    [savedArticles]
  );

  const companies = useMemo(() => {
    const uniq = Array.from(new Set(snapshot.jobs.map((j) => j.company))).sort((a, b) =>
      a.localeCompare(b)
    );
    return ['All', ...uniq];
  }, [snapshot.jobs]);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return snapshot.jobs.filter((job) => {
      if (savedOnly && !savedIds.has(job.id)) return false;
      if (roleFilter !== 'All' && job.roleType !== roleFilter) return false;
      if (regionFilter !== 'All' && job.stateFocus !== regionFilter) return false;
      if (companyFilter !== 'All' && job.company !== companyFilter) return false;
      if (!matchesExperience(job.experience, expFilter)) return false;
      if (!q) return true;
      return `${job.title} ${job.company} ${job.location} ${job.roleType} ${job.summary} ${(job.skills || []).join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [snapshot.jobs, roleFilter, regionFilter, companyFilter, expFilter, savedOnly, savedIds, searchQuery]);

  const visibleJobs = filteredJobs.slice(0, visibleLimit);
  const hasMore = filteredJobs.length > visibleLimit;

  const clearAllFilters = () => {
    setRoleFilter('All');
    setRegionFilter('All');
    setCompanyFilter('All');
    setExpFilter('All');
    setSavedOnly(false);
    setSearchQuery('');
    setVisibleLimit(12);
  };

  return (
    <div className="space-y-12 max-w-[920px]">
      <header className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171717]/25 pb-5">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#171717]">
              Retail Jobs
            </h1>
            <p className="text-base sm:text-lg text-zinc-700 mt-2">
              {snapshot.jobs.length} tracked roles across DMart, Reliance Digital, Reliance Smart, More Retail, Spencer’s, LuLu, Ratnadeep, Metro, Croma, Zudio, Blinkit, Zepto, Swiggy Instamart & BigBasket.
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
        <div className="space-y-4 border-b border-[#171717]/15 pb-5">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {ROLE_FILTERS.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => {
                  setRoleFilter(role);
                  setVisibleLimit(12);
                }}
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

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <span className="text-zinc-500 uppercase">Region:</span>
              {REGION_FILTERS.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => {
                    setRegionFilter(reg);
                    setVisibleLimit(12);
                  }}
                  className={`cursor-pointer hover:underline whitespace-nowrap ${
                    regionFilter === reg ? 'text-[#171717] font-semibold underline' : 'text-zinc-600'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <span className="text-zinc-500 uppercase">Exp:</span>
              {EXPERIENCE_FILTERS.map((exp) => (
                <button
                  key={exp}
                  type="button"
                  onClick={() => {
                    setExpFilter(exp);
                    setVisibleLimit(12);
                  }}
                  className={`cursor-pointer hover:underline whitespace-nowrap ${
                    expFilter === exp ? 'text-[#171717] font-semibold underline' : 'text-zinc-600'
                  }`}
                >
                  {exp}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
              <label className="flex items-center gap-2 text-zinc-600">
                <span className="uppercase text-zinc-500">Chain:</span>
                <select
                  value={companyFilter}
                  onChange={(e) => {
                    setCompanyFilter(e.target.value);
                    setVisibleLimit(12);
                  }}
                  className="py-1 px-2 border border-[#171717]/25 bg-transparent text-[#171717] text-xs cursor-pointer"
                >
                  {companies.map((c) => (
                    <option key={c} value={c} className="text-black">
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                onClick={() => setSavedOnly((v) => !v)}
                className={`cursor-pointer hover:underline ${
                  savedOnly ? 'text-[#171717] font-semibold underline' : 'text-[#1E40AF]'
                }`}
              >
                {savedOnly ? 'Showing Saved Only ✓' : 'Saved Only'}
              </button>
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleLimit(12);
              }}
              placeholder="Search city, skill, or role (Chennai, POS, GRN)..."
              className="w-full sm:w-72 py-1 text-sm bg-transparent border-b border-[#171717]/25 focus:outline-none focus:border-[#171717]"
            />
          </div>
        </div>
      </header>

      {filteredJobs.length === 0 ? (
        <div className="py-8 space-y-3">
          <p className="text-lg text-zinc-600">
            No job listings match your current filters.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-sm font-mono text-[#1E40AF] underline cursor-pointer"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <ol className="divide-y divide-[#171717]/15 border-b border-[#171717]/20">
            {visibleJobs.map((job, idx) => {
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
                        {job.experience && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{job.experience}</span>
                          </>
                        )}
                        {job.payHint && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums text-[#171717]">{job.payHint}</span>
                          </>
                        )}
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
                        <div className="pt-3 pb-1 space-y-3 text-base sm:text-lg text-zinc-800 leading-relaxed max-w-2xl border-t border-[#171717]/10 mt-2">
                          <p>{job.summary}</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-zinc-700">
                            {job.experience && (
                              <div>
                                <span className="text-zinc-500 uppercase">Experience: </span>
                                {job.experience}
                              </div>
                            )}
                            {job.shiftType && (
                              <div>
                                <span className="text-zinc-500 uppercase">Shift: </span>
                                {job.shiftType}
                              </div>
                            )}
                            {job.skills && job.skills.length > 0 && (
                              <div className="sm:col-span-2">
                                <span className="text-zinc-500 uppercase">Key Skills: </span>
                                {job.skills.join(' · ')}
                              </div>
                            )}
                          </div>
                          {job.howToApply && (
                            <p className="text-sm font-mono text-zinc-700 bg-[#E2E0D6] border border-[#171717]/15 p-3">
                              How to apply: {job.howToApply}
                            </p>
                          )}
                          <div className="flex flex-wrap items-center gap-5 text-xs font-mono pt-1">
                            <a
                              href={job.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#1E40AF] hover:underline"
                            >
                              Official Careers ({job.source}) <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                            {job.searchUrl && (
                              <a
                                href={job.searchUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[#171717] hover:underline"
                              >
                                Live city openings search <ExternalLink className="w-3.5 h-3.5" />
                              </a>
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
              Showing {visibleJobs.length} of {filteredJobs.length} matching openings
            </span>
            {hasMore && (
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 12)}
                className="px-4 py-2 border border-[#171717]/30 text-[#171717] hover:border-[#171717] cursor-pointer"
              >
                Load more ({filteredJobs.length - visibleLimit} remaining)
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
