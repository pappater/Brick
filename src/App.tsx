import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LiveExecutionView } from './components/LiveExecutionView';
import { RetailJobsView } from './components/RetailJobsView';
import { RetailNewsView } from './components/RetailNewsView';
import { RetailToolsView } from './components/RetailToolsView';
import { SavedLibraryView } from './components/SavedLibraryView';
import { StoreProfilerWizard } from './components/StoreProfilerWizard';
import { StoreSyncDocsView } from './components/StoreSyncDocsView';
import { StoreSyncLandingView } from './components/StoreSyncLandingView';
import { TrainingGuideView } from './components/TrainingGuideView';
import { BRICK_ENGINE_SEED } from './data/brickEngineSeed';
import { getStoreSyncDocBySlug } from './data/storesyncDocs';
import { usePortalData } from './hooks/usePortalData';
import {
  buildPath,
  DEFAULT_STORESYNC_DOC_SLUG,
  getRouteDocumentTitle,
  navigateTo,
  parseRoute,
} from './utils/router';
import {
  buildPlanFromAiPayload,
  fetchAiAcademyPlan,
  fetchAiChapterDetail,
  getProfileFingerprint,
  loadAllCachedAiChapters,
  loadCachedAiPlan,
  saveCachedAiChapter,
  saveCachedAiPlan,
} from './utils/aiClient';
import { generatePersonalizedAcademy } from './utils/bootcampGenerator';
import {
  evolveBrickChaptersNow,
  fetchBrickFeed,
  loadCachedBrickSnapshot,
  refreshBrickFeed,
} from './utils/brickClient';
import type {
  AiAcademyPlanPayload,
  BrickEngineSnapshot,
  ClientBootcampRecord,
  ContentSourceMode,
  PersonalizedChapter,
  PortalTab,
  RetailArticle,
  RetailJob,
  RetailTool,
  StoreIntakeProfile,
  TrainingChapter,
} from './types';

const CONTENT_MODE_KEY = 'kadaigrowth_content_mode_v1';

function PortalShell() {
  const initialRoute = useMemo(
    () =>
      typeof window !== 'undefined'
        ? parseRoute(window.location.pathname)
        : { tab: 'profiler' as PortalTab },
    []
  );
  const [activeTab, setActiveTab] = useState<PortalTab>(initialRoute.tab);
  const [editingBootcampId, setEditingBootcampId] = useState<string | null>(null);
  const [focusedChapterId, setFocusedChapterId] = useState<string | null>(
    initialRoute.chapterId || null
  );
  const [activeDocSlug, setActiveDocSlug] = useState<string>(
    initialRoute.docSlug || DEFAULT_STORESYNC_DOC_SLUG
  );
  const [savingBootcamp, setSavingBootcamp] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [brickSnapshot, setBrickSnapshot] = useState<BrickEngineSnapshot>(() =>
    loadCachedBrickSnapshot() || BRICK_ENGINE_SEED
  );
  const [brickLoading, setBrickLoading] = useState(false);
  const [brickRefreshing, setBrickRefreshing] = useState(false);
  const [brickEvolving, setBrickEvolving] = useState(false);

  const [contentMode, setContentMode] = useState<ContentSourceMode>(() => {
    try {
      const saved = localStorage.getItem(CONTENT_MODE_KEY);
      if (saved === 'ai' || saved === 'library') return saved;
    } catch {
      // ignore storage errors
    }
    return 'library';
  });

  const [aiPlansByKey, setAiPlansByKey] = useState<Record<string, AiAcademyPlanPayload>>({});
  const [aiChaptersByKey, setAiChaptersByKey] = useState<
    Record<string, Record<string, Partial<TrainingChapter>>>
  >({});
  const [aiPlanLoading, setAiPlanLoading] = useState(false);
  const [aiPlanError, setAiPlanError] = useState<string | null>(null);
  const [aiChapterLoadingId, setAiChapterLoadingId] = useState<string | null>(null);
  const [aiChapterError, setAiChapterError] = useState<string | null>(null);

  const inFlightPlanKeyRef = useRef<string | null>(null);
  const inFlightChapterKeyRef = useRef<string | null>(null);

  const {
    authReady,
    user,
    authError,
    clearAuthError,
    signingIn,
    learningProgress,
    savedBootcamps,
    activeBootcampId,
    setActiveBootcampId,
    savedArticles,
    savedNotes,
    signInWithGoogle,
    signOutUser,
    saveClientBootcamp,
    toggleBootcampSopStep,
    toggleSaveArticle,
    saveAiNote,
    deleteSavedNote,
    upsertLearningProgress,
  } = usePortalData();

  const activeBootcamp: ClientBootcampRecord | null =
    savedBootcamps.find((b) => b.id === activeBootcampId) || savedBootcamps[0] || null;
  const editingBootcamp = editingBootcampId
    ? savedBootcamps.find((b) => b.id === editingBootcampId)
    : undefined;

  useEffect(() => {
    try {
      localStorage.setItem(CONTENT_MODE_KEY, contentMode);
    } catch {
      // ignore storage errors
    }
  }, [contentMode]);

  // Keep state synced with browser Back / Forward navigation
  useEffect(() => {
    const onPopState = () => {
      const next = parseRoute(window.location.pathname);
      setActiveTab(next.tab);
      setFocusedChapterId(next.chapterId || null);
      if (next.docSlug) setActiveDocSlug(next.docSlug);
      setMenuOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update document.title dynamically for every route
  useEffect(() => {
    const docTitle =
      activeTab === 'storesync-docs' ? getStoreSyncDocBySlug(activeDocSlug).title : undefined;
    document.title = getRouteDocumentTitle(
      {
        tab: activeTab,
        chapterId: focusedChapterId,
        docSlug: activeDocSlug,
      },
      docTitle
    );
  }, [activeTab, focusedChapterId, activeDocSlug]);

  // Auto-refresh Brick Engine snapshot on visit (works on Express live server + GitHub Pages daily JSON)
  useEffect(() => {
    let active = true;
    setBrickLoading(true);
    fetchBrickFeed()
      .then((snap) => {
        if (active) setBrickSnapshot(snap);
      })
      .finally(() => {
        if (active) setBrickLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleRefreshBrick = useCallback(async () => {
    setBrickRefreshing(true);
    try {
      const { snapshot } = await refreshBrickFeed();
      setBrickSnapshot(snapshot);
    } finally {
      setBrickRefreshing(false);
    }
  }, []);

  const handleEvolveBrick = useCallback(async () => {
    setBrickEvolving(true);
    try {
      const { snapshot } = await evolveBrickChaptersNow();
      setBrickSnapshot(snapshot);
    } finally {
      setBrickEvolving(false);
    }
  }, []);

  const handleToggleSaveArticleItem = useCallback(
    async (art: RetailArticle) => {
      await toggleSaveArticle({
        itemId: art.id,
        kind: art.kind,
        title: art.title,
        url: art.url,
        source: art.source,
        regionOrCompany: art.region,
        summary: art.summary,
        publishedAt: art.publishedAt,
      });
    },
    [toggleSaveArticle]
  );

  const handleToggleSaveJobItem = useCallback(
    async (job: RetailJob) => {
      await toggleSaveArticle({
        itemId: job.id,
        kind: 'job',
        title: job.title,
        url: job.url,
        source: job.source,
        regionOrCompany: `${job.company} · ${job.location}`,
        summary: job.summary,
        publishedAt: job.publishedAt,
      });
    },
    [toggleSaveArticle]
  );

  const handleToggleSaveToolItem = useCallback(
    async (tool: RetailTool) => {
      const resolvedUrl = tool.url.startsWith('/')
        ? buildPath({ tab: 'storesync' })
        : tool.url;
      await toggleSaveArticle({
        itemId: tool.id,
        kind: 'tool',
        title: tool.name,
        url: resolvedUrl,
        source: tool.source,
        regionOrCompany: `${tool.category} · ${tool.scale}`,
        summary: tool.tagline,
        publishedAt: tool.addedAt,
      });
    },
    [toggleSaveArticle]
  );

  const activeFingerprint = activeBootcamp ? getProfileFingerprint(activeBootcamp) : '';
  const activeCacheKey = activeBootcamp ? `${activeBootcamp.id}_${activeFingerprint}` : '';

  const ensureAiPlan = useCallback(
    async (targetBootcamp: ClientBootcampRecord, forceRegenerate = false) => {
      const fp = getProfileFingerprint(targetBootcamp);
      const cacheKey = `${targetBootcamp.id}_${fp}`;

      if (!forceRegenerate) {
        const cached = aiPlansByKey[cacheKey] || loadCachedAiPlan(targetBootcamp.id, fp);
        if (cached) {
          setAiPlansByKey((prev) => (prev[cacheKey] ? prev : { ...prev, [cacheKey]: cached }));
          const chCache = loadAllCachedAiChapters(targetBootcamp.id, fp);
          setAiChaptersByKey((prev) => (prev[cacheKey] ? prev : { ...prev, [cacheKey]: chCache }));
          setAiPlanError(null);
          return;
        }
        if (inFlightPlanKeyRef.current === cacheKey) {
          return;
        }
      }

      inFlightPlanKeyRef.current = cacheKey;
      setAiPlanLoading(true);
      setAiPlanError(null);
      try {
        const generated = await fetchAiAcademyPlan(targetBootcamp);
        saveCachedAiPlan(targetBootcamp.id, fp, generated);
        setAiPlansByKey((prev) => ({ ...prev, [cacheKey]: generated }));
        if (forceRegenerate) {
          setAiChaptersByKey((prev) => ({ ...prev, [cacheKey]: {} }));
        }
      } catch (err) {
        setAiPlanError(err instanceof Error ? err.message : 'Unable to generate AI guide.');
      } finally {
        if (inFlightPlanKeyRef.current === cacheKey) {
          inFlightPlanKeyRef.current = null;
        }
        setAiPlanLoading(false);
      }
    },
    [aiPlansByKey]
  );

  const ensureAiChapter = useCallback(
    async (chapter: PersonalizedChapter, forceRegenerate = false) => {
      if (!activeBootcamp) return;
      const fp = getProfileFingerprint(activeBootcamp);
      const cacheKey = `${activeBootcamp.id}_${fp}`;
      const chFlightKey = `${cacheKey}_${chapter.id}`;

      if (!forceRegenerate) {
        const existingMap =
          aiChaptersByKey[cacheKey] || loadAllCachedAiChapters(activeBootcamp.id, fp);
        if (existingMap[chapter.id]?.overviewParagraphs?.length) {
          setAiChaptersByKey((prev) => ({ ...prev, [cacheKey]: existingMap }));
          setAiChapterError(null);
          return;
        }
        if (inFlightChapterKeyRef.current === chFlightKey) {
          return;
        }
      }

      inFlightChapterKeyRef.current = chFlightKey;
      setAiChapterLoadingId(chapter.id);
      setAiChapterError(null);
      try {
        const detail = await fetchAiChapterDetail(activeBootcamp, {
          id: chapter.id,
          chapterNumber: chapter.chapterNumber,
          pillar: chapter.pillar,
          title: chapter.title,
          subtitle: chapter.subtitle,
          readMinutes: chapter.readMinutes,
          isTopMatch: chapter.isTopMatch,
          whyRecommended: chapter.whyRecommended,
          liveActionSteps: chapter.liveActionSteps,
        });
        const updatedMap = saveCachedAiChapter(activeBootcamp.id, fp, chapter.id, detail);
        setAiChaptersByKey((prev) => ({ ...prev, [cacheKey]: updatedMap }));
      } catch (err) {
        setAiChapterError(
          err instanceof Error ? err.message : 'Unable to author AI chapter content.'
        );
      } finally {
        if (inFlightChapterKeyRef.current === chFlightKey) {
          inFlightChapterKeyRef.current = null;
        }
        setAiChapterLoadingId(null);
      }
    },
    [activeBootcamp, aiChaptersByKey]
  );

  useEffect(() => {
    if (
      contentMode === 'ai' &&
      activeBootcamp &&
      (activeTab === 'training' || activeTab === 'execution') &&
      !aiPlanLoading &&
      !aiPlanError
    ) {
      const cached =
        aiPlansByKey[activeCacheKey] || loadCachedAiPlan(activeBootcamp.id, activeFingerprint);
      if (cached) {
        if (!aiPlansByKey[activeCacheKey]) {
          setAiPlansByKey((prev) => ({ ...prev, [activeCacheKey]: cached }));
          const chCache = loadAllCachedAiChapters(activeBootcamp.id, activeFingerprint);
          setAiChaptersByKey((prev) => ({ ...prev, [activeCacheKey]: chCache }));
        }
      } else {
        ensureAiPlan(activeBootcamp);
      }
    }
  }, [
    contentMode,
    activeTab,
    activeBootcamp,
    activeCacheKey,
    activeFingerprint,
    aiPlansByKey,
    aiPlanLoading,
    aiPlanError,
    ensureAiPlan,
  ]);

  const activePlan = useMemo(() => {
    if (!activeBootcamp) return null;
    if (contentMode === 'library') {
      return generatePersonalizedAcademy(activeBootcamp);
    }
    const aiPayload =
      aiPlansByKey[activeCacheKey] || loadCachedAiPlan(activeBootcamp.id, activeFingerprint);
    if (!aiPayload) return null;
    const chCache =
      aiChaptersByKey[activeCacheKey] || loadAllCachedAiChapters(activeBootcamp.id, activeFingerprint);
    return buildPlanFromAiPayload(activeBootcamp, aiPayload, chCache);
  }, [activeBootcamp, contentMode, aiPlansByKey, aiChaptersByKey, activeCacheKey, activeFingerprint]);

  const totalChapters = activePlan?.chapters.length || 0;
  const studiedChapters = activePlan
    ? activePlan.chapters.filter((ch) => Boolean(learningProgress[ch.id]?.completed)).length
    : 0;
  const allTrainingDone = Boolean(
    activeBootcamp && activePlan && totalChapters > 0 && studiedChapters === totalChapters
  );

  const handleNavigate = (
    tab: PortalTab,
    options?: { chapterId?: string | null; docSlug?: string | null }
  ) => {
    if (tab === 'execution' && !allTrainingDone) {
      setActiveTab('training');
      navigateTo({ tab: 'training', chapterId: focusedChapterId });
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const nextChapterId =
      options?.chapterId !== undefined ? options.chapterId : tab === 'training' ? focusedChapterId : null;
    const nextDocSlug =
      options?.docSlug || (tab === 'storesync-docs' ? activeDocSlug : DEFAULT_STORESYNC_DOC_SLUG);

    setActiveTab(tab);
    if (options?.chapterId !== undefined) setFocusedChapterId(options.chapterId);
    if (tab === 'storesync-docs') setActiveDocSlug(nextDocSlug);
    navigateTo({
      tab,
      chapterId: nextChapterId,
      docSlug: tab === 'storesync-docs' ? nextDocSlug : null,
    });
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenerateAcademy = async (
    profile: StoreIntakeProfile,
    editId?: string | null
  ) => {
    setSavingBootcamp(true);
    try {
      const savedId = await saveClientBootcamp(profile, editId || undefined);
      setEditingBootcampId(null);
      setAiPlanError(null);
      setAiChapterError(null);
      handleNavigate('training');
      if (contentMode === 'ai') {
        const record: ClientBootcampRecord = {
          ...profile,
          id: savedId,
          ownerId: user?.uid || 'preview',
          completedStepIds: activeBootcamp?.id === savedId ? activeBootcamp.completedStepIds : [],
        };
        void ensureAiPlan(record);
      }
    } finally {
      setSavingBootcamp(false);
    }
  };

  if (activeTab === 'storesync') {
    return (
      <StoreSyncLandingView
        repoSnapshot={brickSnapshot.storesync}
        onOpenDocs={(slug) =>
          handleNavigate('storesync-docs', { docSlug: slug || DEFAULT_STORESYNC_DOC_SLUG })
        }
        onBackToBrick={() => handleNavigate('profiler')}
        onOpenTools={() => handleNavigate('tools')}
      />
    );
  }

  if (activeTab === 'storesync-docs') {
    return (
      <StoreSyncDocsView
        activeSlug={activeDocSlug}
        repoSnapshot={brickSnapshot.storesync}
        onSelectDoc={(slug) => handleNavigate('storesync-docs', { docSlug: slug })}
        onBackToStoreSync={() => handleNavigate('storesync')}
        onBackToBrick={() => handleNavigate('profiler')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#ECECE6] text-[#171717]">
      {/* Ultra-Minimal Non-Sticky Editorial Top Bar */}
      <header className="max-w-[1160px] w-full mx-auto px-4 sm:px-10 pt-6 sm:pt-8 no-print">
        <div className="flex items-center justify-between gap-2 sm:gap-8 text-[11px] sm:text-xs font-mono uppercase tracking-[0.1em] sm:tracking-[0.14em]">
          <button
            type="button"
            onClick={() => handleNavigate('profiler')}
            className="text-[#171717] font-medium lowercase tracking-tight text-base hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            brick /
          </button>

          <nav aria-label="Primary sections" className="flex items-center gap-3 sm:gap-6">
            <button
              type="button"
              onClick={() => handleNavigate('news')}
              className={`hover:underline cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'news' ? 'text-[#171717] underline underline-offset-4' : 'text-[#1E40AF]'
              }`}
            >
              NEWS
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('jobs')}
              className={`hover:underline cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'jobs' ? 'text-[#171717] underline underline-offset-4' : 'text-[#1E40AF]'
              }`}
            >
              JOBS
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('tools')}
              className={`hover:underline cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'tools' ? 'text-[#171717] underline underline-offset-4' : 'text-[#1E40AF]'
              }`}
            >
              TOOLS
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('saved')}
              className={`hidden sm:inline-block hover:underline cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'saved' ? 'text-[#171717] underline underline-offset-4' : 'text-[#1E40AF]'
              }`}
            >
              SAVED
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            className="text-[#171717] hover:opacity-65 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>

        {/* Hidden Manual-Reveal Editorial Menu Drawer */}
        {menuOpen && (
          <nav
            aria-label="Manual navigation and store options"
            className="mt-6 pt-6 pb-8 border-t border-b border-[#171717]/20 space-y-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
              <button
                type="button"
                onClick={() => handleNavigate('profiler')}
                className="text-left group cursor-pointer space-y-1"
              >
                <div className="font-display text-2xl sm:text-3xl font-normal tracking-tight text-[#171717] group-hover:text-[#1E40AF] transition-colors">
                  ↘ Store Setup
                </div>
                <div className="text-xs font-mono text-zinc-600">
                  {activeTab === 'profiler' ? 'Active view · ' : ''}Configure locality & format
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate('training')}
                className="text-left group cursor-pointer space-y-1"
              >
                <div className="font-display text-2xl sm:text-3xl font-normal tracking-tight text-[#171717] group-hover:text-[#1E40AF] transition-colors">
                  ↘ Training Manual
                </div>
                <div className="text-xs font-mono text-zinc-600 tabular-nums">
                  {activeBootcamp
                    ? `${studiedChapters}/${totalChapters} chapters · +${brickSnapshot.chapterUpdates.length} Brick updates`
                    : 'Create store profile first'}
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (allTrainingDone) handleNavigate('execution');
                }}
                disabled={!allTrainingDone}
                className={`text-left space-y-1 ${
                  allTrainingDone ? 'group cursor-pointer' : 'opacity-50 cursor-not-allowed'
                }`}
              >
                <div
                  className={`font-display text-2xl sm:text-3xl font-normal tracking-tight ${
                    allTrainingDone
                      ? 'text-[#171717] group-hover:text-[#1E40AF] transition-colors'
                      : 'text-zinc-500'
                  }`}
                >
                  ↘ Live Execution
                </div>
                <div className="text-xs font-mono text-zinc-600 tabular-nums">
                  {allTrainingDone
                    ? 'Unlocked · Ready for shop floor'
                    : activeBootcamp
                      ? `Locked · Study all ${totalChapters} chapters (${studiedChapters}/${totalChapters})`
                      : 'Locked until all training is done'}
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate('news')}
                className="text-left group cursor-pointer space-y-1"
              >
                <div className="font-display text-2xl sm:text-3xl font-normal tracking-tight text-[#171717] group-hover:text-[#1E40AF] transition-colors">
                  ↘ Retail Wire
                </div>
                <div className="text-xs font-mono text-zinc-600 tabular-nums">
                  TN, South India, India & Global articles ({brickSnapshot.articles.length})
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate('jobs')}
                className="text-left group cursor-pointer space-y-1"
              >
                <div className="font-display text-2xl sm:text-3xl font-normal tracking-tight text-[#171717] group-hover:text-[#1E40AF] transition-colors">
                  ↘ Retail Jobs
                </div>
                <div className="text-xs font-mono text-zinc-600 tabular-nums">
                  DMart, Reliance Digital, Smart & Ops ({brickSnapshot.jobs.length})
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate('tools')}
                className="text-left group cursor-pointer space-y-1"
              >
                <div className="font-display text-2xl sm:text-3xl font-normal tracking-tight text-[#171717] group-hover:text-[#1E40AF] transition-colors">
                  ↘ Retail Tools
                </div>
                <div className="text-xs font-mono text-zinc-600 tabular-nums">
                  POS, UPI, GST &amp; backup tools ({(brickSnapshot.tools || []).length})
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate('storesync')}
                className="text-left group cursor-pointer space-y-1"
              >
                <div className="font-display text-2xl sm:text-3xl font-normal tracking-tight text-[#0018FF] group-hover:underline transition-colors">
                  ↘ StoreSync POS
                </div>
                <div className="text-xs font-mono text-zinc-600">
                  Product page &amp; interactive docs (/StoreSync)
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleNavigate('saved')}
                className="text-left group cursor-pointer space-y-1"
              >
                <div className="font-display text-2xl sm:text-3xl font-normal tracking-tight text-[#171717] group-hover:text-[#1E40AF] transition-colors">
                  ↘ Saved Library
                </div>
                <div className="text-xs font-mono text-zinc-600 tabular-nums">
                  {savedBootcamps.length} stores · {savedArticles.length} bookmarks · {savedNotes.length} notes
                </div>
              </button>
            </div>

            <div className="pt-6 border-t border-[#171717]/15 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
              <div className="flex flex-wrap items-center gap-4">
                {savedBootcamps.length > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-zinc-500 uppercase">Store:</span>
                    <select
                      aria-label="Switch store profile"
                      value={activeBootcamp?.id || ''}
                      onChange={(e) => {
                        setAiPlanError(null);
                        setAiChapterError(null);
                        setActiveBootcampId(e.target.value);
                      }}
                      className="bg-transparent border-b border-[#171717]/30 py-0.5 text-[#171717] focus:outline-none focus:border-[#171717] cursor-pointer"
                    >
                      {savedBootcamps.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.storeName} ({b.stateRegion || 'Tamil Nadu'})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setEditingBootcampId(null);
                    handleNavigate('profiler');
                  }}
                  className="text-[#1E40AF] hover:underline cursor-pointer"
                >
                  + New Store
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <div className="flex items-center gap-2">
                  <span className="text-zinc-500 uppercase">Engine:</span>
                  <button
                    type="button"
                    onClick={() => {
                      setAiPlanError(null);
                      setAiChapterError(null);
                      setContentMode(contentMode === 'library' ? 'ai' : 'library');
                    }}
                    className="text-[#171717] underline underline-offset-4 cursor-pointer"
                  >
                    {contentMode === 'ai' ? 'AI Custom Mode (On)' : 'Built-in Library'}
                  </button>
                </div>

                {authReady && user ? (
                  <button
                    type="button"
                    onClick={signOutUser}
                    className="text-zinc-700 hover:text-[#171717] underline underline-offset-4 cursor-pointer"
                    title={user.email || 'Signed in'}
                  >
                    Sign Out ({user.email?.split('@')[0]})
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={signingIn}
                    onClick={() => {
                      setMenuOpen(false);
                      void signInWithGoogle();
                    }}
                    className="text-[#1E40AF] hover:underline cursor-pointer disabled:opacity-50"
                  >
                    {signingIn ? 'Signing in...' : 'Sign in to Sync'}
                  </button>
                )}
              </div>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1 max-w-[1160px] w-full mx-auto px-5 sm:px-10 pt-10 sm:pt-14 pb-20 space-y-12">
        {authError && (
          <div
            role="alert"
            className="border-t border-b border-red-400 py-3 px-1 flex items-start justify-between gap-4 text-sm text-red-800"
          >
            <div className="leading-relaxed">
              <span className="font-mono text-xs uppercase tracking-wider mr-2">
                Sign-in notice:
              </span>
              {authError}
            </div>
            <button
              type="button"
              onClick={clearAuthError}
              aria-label="Dismiss sign-in notice"
              className="font-mono text-xs uppercase tracking-wider text-red-800 hover:underline shrink-0 cursor-pointer"
            >
              Dismiss ×
            </button>
          </div>
        )}

        {activeTab === 'profiler' && (
          <StoreProfilerWizard
            key={editingBootcampId || 'new-intake'}
            initialProfile={editingBootcamp}
            editingBootcampId={editingBootcampId}
            saving={savingBootcamp}
            contentMode={contentMode}
            onChangeContentMode={(mode) => {
              setAiPlanError(null);
              setAiChapterError(null);
              setContentMode(mode);
            }}
            setupGrowth={brickSnapshot.setupGrowth}
            hasExistingStore={Boolean(activeBootcamp)}
            studiedChapters={studiedChapters}
            totalChapters={totalChapters}
            allTrainingDone={allTrainingDone}
            onOpenTraining={() => handleNavigate('training')}
            onOpenExecution={() => handleNavigate('execution')}
            onGenerate={handleGenerateAcademy}
          />
        )}

        {activeTab === 'training' && (
          <TrainingGuideView
            key={activeBootcamp?.id || 'training-guide'}
            bootcamp={activeBootcamp}
            savedBootcamps={savedBootcamps}
            onSelectBootcamp={(id) => {
              setAiPlanError(null);
              setAiChapterError(null);
              setActiveBootcampId(id);
            }}
            onStartNewIntake={() => {
              setEditingBootcampId(null);
              handleNavigate('profiler');
            }}
            plan={activePlan}
            contentMode={contentMode}
            onChangeContentMode={(mode) => {
              setAiPlanError(null);
              setAiChapterError(null);
              setContentMode(mode);
            }}
            aiPlanLoading={aiPlanLoading}
            aiPlanError={aiPlanError}
            onRegenerateAiPlan={() => {
              if (activeBootcamp) ensureAiPlan(activeBootcamp, true);
            }}
            aiChapterLoadingId={aiChapterLoadingId}
            aiChapterError={aiChapterError}
            onEnsureAiChapter={ensureAiChapter}
            chapterUpdates={brickSnapshot.chapterUpdates}
            savedNotes={savedNotes}
            onSaveNote={saveAiNote}
            learningProgress={learningProgress}
            initialChapterId={focusedChapterId}
            onSelectChapter={(chapterId) => {
              setFocusedChapterId(chapterId);
              navigateTo({ tab: 'training', chapterId }, { replace: true });
            }}
            onToggleChapterStudied={async (chapterId, nextStudied) => {
              await upsertLearningProgress(
                chapterId,
                'owner_kb',
                nextStudied,
                nextStudied ? 5 : 1
              );
            }}
            allTrainingDone={allTrainingDone}
            onEditInputs={() => {
              if (activeBootcamp) {
                setEditingBootcampId(activeBootcamp.id);
              }
              handleNavigate('profiler');
            }}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'execution' && (
          <LiveExecutionView
            bootcamp={activeBootcamp}
            plan={activePlan}
            contentMode={contentMode}
            onChangeContentMode={(mode) => {
              setAiPlanError(null);
              setAiChapterError(null);
              setContentMode(mode);
            }}
            aiPlanLoading={aiPlanLoading}
            aiPlanError={aiPlanError}
            onRegenerateAiPlan={() => {
              if (activeBootcamp) ensureAiPlan(activeBootcamp, true);
            }}
            allTrainingDone={allTrainingDone}
            studiedChapters={studiedChapters}
            totalChapters={totalChapters}
            learningProgress={learningProgress}
            onToggleStep={toggleBootcampSopStep}
            onEditInputs={() => {
              if (activeBootcamp) {
                setEditingBootcampId(activeBootcamp.id);
              }
              handleNavigate('profiler');
            }}
            onNavigate={handleNavigate}
            onReviewChapter={(chapterId) => {
              handleNavigate('training', { chapterId });
            }}
          />
        )}

        {activeTab === 'news' && (
          <RetailNewsView
            snapshot={brickSnapshot}
            loading={brickLoading}
            refreshing={brickRefreshing}
            evolving={brickEvolving}
            savedArticles={savedArticles}
            isSignedIn={Boolean(user)}
            onRefreshFeed={handleRefreshBrick}
            onEvolveChapters={handleEvolveBrick}
            onToggleSaveArticle={handleToggleSaveArticleItem}
            onOpenSaved={() => handleNavigate('saved')}
          />
        )}

        {activeTab === 'jobs' && (
          <RetailJobsView
            snapshot={brickSnapshot}
            refreshing={brickRefreshing}
            savedArticles={savedArticles}
            onRefreshFeed={handleRefreshBrick}
            onToggleSaveJob={handleToggleSaveJobItem}
            onOpenSaved={() => handleNavigate('saved')}
          />
        )}

        {activeTab === 'tools' && (
          <RetailToolsView
            snapshot={brickSnapshot}
            refreshing={brickRefreshing}
            savedArticles={savedArticles}
            onRefreshFeed={handleRefreshBrick}
            onToggleSaveTool={handleToggleSaveToolItem}
            onOpenStoreSync={() => handleNavigate('storesync')}
            onOpenStoreSyncDocs={(slug) =>
              handleNavigate('storesync-docs', { docSlug: slug || DEFAULT_STORESYNC_DOC_SLUG })
            }
            onOpenSaved={() => handleNavigate('saved')}
          />
        )}

        {activeTab === 'saved' && (
          <SavedLibraryView
            isSignedIn={Boolean(user)}
            userEmail={user?.email}
            onSignIn={signInWithGoogle}
            savedBootcamps={savedBootcamps}
            activeBootcampId={activeBootcamp?.id || ''}
            onSelectBootcamp={(id) => {
              setAiPlanError(null);
              setAiChapterError(null);
              setActiveBootcampId(id);
            }}
            onEditBootcamp={(id) => {
              setEditingBootcampId(id);
              handleNavigate('profiler');
            }}
            onNewStore={() => {
              setEditingBootcampId(null);
              handleNavigate('profiler');
            }}
            savedArticles={savedArticles}
            savedNotes={savedNotes}
            onRemoveArticle={async (item) => {
              await toggleSaveArticle({
                itemId: item.itemId || item.id,
                kind: item.kind,
                title: item.title,
                url: item.url,
                source: item.source,
                regionOrCompany: item.regionOrCompany,
                summary: item.summary,
                publishedAt: item.publishedAt,
              });
            }}
            onRemoveNote={deleteSavedNote}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Quiet Editorial Split Footer */}
      <footer className="bg-[#E4E8EE] border-t border-[#171717]/15 text-[#171717] no-print">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-10 py-10 sm:py-12 space-y-8">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll to top"
              className="font-mono text-lg text-[#171717] hover:text-[#1E40AF] transition-colors cursor-pointer"
            >
              ↑
            </button>
          </div>

          <div className="grid grid-cols-[28px_1fr] gap-y-5 gap-x-6 text-sm sm:text-base max-w-md">
            <span className="font-mono text-xs text-zinc-500 pt-1">S</span>
            <div className="space-y-1">
              <div>{activeBootcamp ? activeBootcamp.storeName : 'Retail Store Playbook'}</div>
              <div className="text-zinc-600 text-sm">
                {activeBootcamp
                  ? `${activeBootcamp.stateRegion || 'Tamil Nadu'} · ${activeBootcamp.localityName || activeBootcamp.districtTier}`
                  : 'Tamil Nadu · Kerala · Andhra Pradesh'}
              </div>
              <button
                type="button"
                onClick={() => handleNavigate('profiler')}
                className="text-[#1E40AF] hover:underline cursor-pointer text-sm pt-0.5 block"
              >
                ↘ Configure Store
              </button>
            </div>

            <span className="font-mono text-xs text-zinc-500 pt-1">W</span>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => handleNavigate('news')}
                className="text-[#1E40AF] hover:underline cursor-pointer block"
              >
                ↘ Retail Wire ({brickSnapshot.articles.length})
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('jobs')}
                className="text-[#1E40AF] hover:underline cursor-pointer block"
              >
                ↘ Retail Jobs ({brickSnapshot.jobs.length})
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('tools')}
                className="text-[#1E40AF] hover:underline cursor-pointer block"
              >
                ↘ Retail Tools ({(brickSnapshot.tools || []).length})
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('storesync')}
                className="text-[#0018FF] hover:underline cursor-pointer block"
              >
                ↘ StoreSync POS (/StoreSync)
              </button>
            </div>

            <span className="font-mono text-xs text-zinc-500 pt-1">M</span>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => handleNavigate('training')}
                className="text-[#1E40AF] hover:underline cursor-pointer block"
              >
                ↘ Training Manual ({studiedChapters}/{totalChapters || 18})
              </button>
              <button
                type="button"
                disabled={!allTrainingDone}
                onClick={() => {
                  if (allTrainingDone) handleNavigate('execution');
                }}
                className={`block ${
                  allTrainingDone
                    ? 'text-[#1E40AF] hover:underline cursor-pointer'
                    : 'text-zinc-500 cursor-not-allowed'
                }`}
              >
                {allTrainingDone
                  ? '↘ Live Execution (Unlocked)'
                  : '↘ Live Execution (Finish all training first)'}
              </button>
            </div>
          </div>

          <div className="text-xs font-mono text-zinc-600 pt-4">
            © Brick · Self-Growing Retail Engine & Manual
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PortalShell />
    </ErrorBoundary>
  );
}
