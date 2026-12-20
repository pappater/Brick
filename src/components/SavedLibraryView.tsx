import { useState } from 'react';
import { Check, Copy, ExternalLink, Trash2 } from 'lucide-react';
import type {
  ClientBootcampRecord,
  PortalTab,
  SavedAiNoteRecord,
  SavedArticleRecord,
} from '../types';

interface SavedLibraryViewProps {
  isSignedIn: boolean;
  userEmail?: string | null;
  onSignIn: () => void;
  savedBootcamps: ClientBootcampRecord[];
  activeBootcampId: string;
  onSelectBootcamp: (id: string) => void;
  onEditBootcamp: (id: string) => void;
  onNewStore: () => void;
  savedArticles: SavedArticleRecord[];
  savedNotes: SavedAiNoteRecord[];
  onRemoveArticle: (article: SavedArticleRecord) => Promise<void>;
  onRemoveNote: (noteId: string) => Promise<void>;
  onNavigate: (tab: PortalTab) => void;
}

export function SavedLibraryView({
  isSignedIn,
  userEmail,
  onSignIn,
  savedBootcamps,
  activeBootcampId,
  onSelectBootcamp,
  onEditBootcamp,
  onNewStore,
  savedArticles,
  savedNotes,
  onRemoveArticle,
  onRemoveNote,
  onNavigate,
}: SavedLibraryViewProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-14 max-w-[920px]">
      <header className="space-y-4 border-b border-[#171717]/25 pb-6">
        <h1 className="font-display text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-[#171717]">
          Saved Library
        </h1>
        <p className="text-base sm:text-lg text-zinc-700">
          Your saved store configurations, bookmarked retail articles & job openings, and curated AI or manual chapter insights.
        </p>

        {!isSignedIn ? (
          <div className="pt-2 flex flex-wrap items-center gap-4 text-sm font-mono">
            <span className="text-zinc-600">
              Currently stored in this browser. Sign in to sync across devices:
            </span>
            <button
              type="button"
              onClick={onSignIn}
              className="text-[#1E40AF] underline underline-offset-4 cursor-pointer"
            >
              Sign in with Google ↘
            </button>
          </div>
        ) : (
          <div className="font-mono text-xs text-zinc-600">
            Synced to account: {userEmail || 'Signed in'}
          </div>
        )}
      </header>

      {/* Section 1: Saved Store Profiles */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
            01. Saved Store Configurations ({savedBootcamps.length})
          </h2>
          <button
            type="button"
            onClick={onNewStore}
            className="font-mono text-xs text-[#1E40AF] hover:underline cursor-pointer"
          >
            + New Store
          </button>
        </div>

        {savedBootcamps.length === 0 ? (
          <div className="py-5 border-t border-b border-[#171717]/20 space-y-2">
            <p className="text-base text-zinc-600">
              No store configured yet. Start fresh in Store Setup to create your tailored manual.
            </p>
            <button
              type="button"
              onClick={onNewStore}
              className="font-mono text-sm text-[#1E40AF] hover:underline cursor-pointer"
            >
              ↘ Configure First Store
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#171717]/15 border-t border-b border-[#171717]/20">
            {savedBootcamps.map((store) => {
              const isActive = store.id === activeBootcampId;
              return (
                <div
                  key={store.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="text-xl font-medium text-[#171717]">
                      {store.storeName}{' '}
                      {isActive && (
                        <span className="font-mono text-xs text-zinc-500 ml-2">
                          · Active Store
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-xs text-zinc-600">
                      {store.stateRegion || 'Tamil Nadu'} ·{' '}
                      {store.localityName || store.districtTier} ·{' '}
                      {store.storeType === 'maligai' ? 'Provision Store' : 'Supermarket'} ·{' '}
                      ₹{store.dailyBills * store.avgBillValue}/day est.
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm font-mono">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectBootcamp(store.id);
                        onNavigate('training');
                      }}
                      className="text-[#1E40AF] hover:underline cursor-pointer"
                    >
                      Open Manual ↘
                    </button>
                    <button
                      type="button"
                      onClick={() => onEditBootcamp(store.id)}
                      className="text-zinc-700 hover:underline cursor-pointer"
                    >
                      Edit Config
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 2: Saved AI & Chapter Insights */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
            02. Saved AI & Chapter Snippets ({savedNotes.length})
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('training')}
            className="font-mono text-xs text-[#1E40AF] hover:underline cursor-pointer"
          >
            Open Training Manual ↘
          </button>
        </div>

        {savedNotes.length === 0 ? (
          <p className="text-base text-zinc-600 py-4 border-t border-[#171717]/15">
            No snippets saved yet. Inside any Training Manual chapter (especially with AI Custom Mode enabled), click “Save Insight” on takeaways, worked math, or scripts to keep them here.
          </p>
        ) : (
          <div className="divide-y divide-[#171717]/15 border-t border-b border-[#171717]/20">
            {savedNotes.map((note) => (
              <div key={note.id} className="py-5 space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs text-zinc-500">
                  <span>
                    {note.chapterTitle} · {note.snippetType} · {note.stateRegion} ·{' '}
                    {note.sourceMode === 'ai' ? 'AI Curated' : 'Library'}
                  </span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleCopy(note.id, note.content)}
                      className="inline-flex items-center gap-1 text-[#1E40AF] hover:underline cursor-pointer"
                    >
                      {copiedId === note.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveNote(note.id)}
                      className="inline-flex items-center gap-1 text-zinc-600 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </div>
                <p className="text-base sm:text-lg text-[#171717] leading-relaxed">
                  {note.content}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section 3: Saved Articles & Retail Jobs */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
            03. Saved Articles & Retail Jobs ({savedArticles.length})
          </h2>
          <div className="flex gap-4 font-mono text-xs">
            <button
              type="button"
              onClick={() => onNavigate('news')}
              className="text-[#1E40AF] hover:underline cursor-pointer"
            >
              Retail Wire ↘
            </button>
            <button
              type="button"
              onClick={() => onNavigate('jobs')}
              className="text-[#1E40AF] hover:underline cursor-pointer"
            >
              Retail Jobs ↘
            </button>
          </div>
        </div>

        {savedArticles.length === 0 ? (
          <p className="text-base text-zinc-600 py-4 border-t border-[#171717]/15">
            No articles or job openings bookmarked yet. Click “save” on any item in Retail Wire or Retail Jobs.
          </p>
        ) : (
          <div className="divide-y divide-[#171717]/15 border-t border-b border-[#171717]/20">
            {savedArticles.map((item) => (
              <div key={item.id} className="py-5 space-y-1.5">
                <div className="text-lg font-medium text-[#171717]">
                  {item.itemId === 'tool-storesync-pos' ? (
                    <button
                      type="button"
                      onClick={() => onNavigate('storesync')}
                      className="text-[#0018FF] hover:underline cursor-pointer text-left"
                    >
                      {item.title} ↘
                    </button>
                  ) : (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline inline-flex items-baseline gap-1.5"
                    >
                      {item.title}
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 inline" />
                    </a>
                  )}
                </div>
                <div className="font-mono text-xs text-zinc-600 flex flex-wrap items-center gap-2">
                  <span>
                    {item.kind === 'job'
                      ? 'Job Opening'
                      : item.kind === 'tool'
                        ? 'Retail Tool'
                        : item.kind === 'classic'
                          ? 'Evergreen Classic'
                          : 'Retail News'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.regionOrCompany}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.source}</span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => onRemoveArticle(item)}
                    className="text-zinc-600 hover:text-red-700 underline cursor-pointer"
                  >
                    remove
                  </button>
                </div>
                {item.summary && (
                  <p className="text-sm sm:text-base text-zinc-700 pt-1 leading-relaxed">
                    {item.summary}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
