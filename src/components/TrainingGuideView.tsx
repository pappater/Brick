import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, RefreshCw } from 'lucide-react';
import { STATE_REGION_OPTIONS } from '../data/tnBootcampRepo';
import { computeStoreEconomics } from '../utils/bootcampGenerator';
import type {
  BrickChapterUpdate,
  ClientBootcampRecord,
  ContentSourceMode,
  GeneratedAcademyPlan,
  LanguageTone,
  LearningProgressRecord,
  PersonalizedChapter,
  PortalTab,
  RetailPillar,
  SavedAiNoteRecord,
  StateRegion,
} from '../types';

interface TrainingGuideViewProps {
  bootcamp: ClientBootcampRecord | null;
  savedBootcamps: ClientBootcampRecord[];
  onSelectBootcamp: (id: string) => void;
  onStartNewIntake: () => void;
  plan: GeneratedAcademyPlan | null;
  contentMode: ContentSourceMode;
  onChangeContentMode: (mode: ContentSourceMode) => void;
  aiPlanLoading: boolean;
  aiPlanError: string | null;
  onRegenerateAiPlan: () => void;
  aiChapterLoadingId: string | null;
  aiChapterError: string | null;
  onEnsureAiChapter: (chapter: PersonalizedChapter, force?: boolean) => void;
  chapterUpdates?: BrickChapterUpdate[];
  savedNotes?: SavedAiNoteRecord[];
  onSaveNote?: (input: {
    chapterId: string;
    chapterTitle: string;
    snippetType: SavedAiNoteRecord['snippetType'];
    content: string;
    stateRegion: string;
    sourceMode: ContentSourceMode;
  }) => Promise<unknown>;
  learningProgress: Record<string, LearningProgressRecord>;
  initialChapterId?: string | null;
  onSelectChapter?: (chapterId: string) => void;
  onToggleChapterStudied: (chapterId: string, nextStudied: boolean) => Promise<void>;
  allTrainingDone: boolean;
  onEditInputs: () => void;
  onNavigate: (tab: PortalTab) => void;
}

type FontScaleId = '20' | '22' | '25' | '28';
type ReaderSurface = 'stone' | 'ink';

const READER_PREFS_KEY = 'kadaigrowth_minimal_reader_v2';

const FONT_SCALE_OPTIONS: {
  id: FontScaleId;
  pxLabel: string;
  proseClass: string;
  detailClass: string;
  tableClass: string;
  titleClass: string;
}[] = [
  {
    id: '20',
    pxLabel: '20px',
    proseClass: 'text-[19px] sm:text-[20px] leading-[1.78]',
    detailClass: 'text-[17px] sm:text-[18px] leading-[1.72]',
    tableClass: 'text-[16px] leading-[1.65]',
    titleClass: 'text-4xl sm:text-5xl lg:text-[60px]',
  },
  {
    id: '22',
    pxLabel: '22px',
    proseClass: 'text-[20px] sm:text-[22px] leading-[1.8]',
    detailClass: 'text-[18px] sm:text-[20px] leading-[1.74]',
    tableClass: 'text-[17px] sm:text-[18px] leading-[1.68]',
    titleClass: 'text-4xl sm:text-6xl lg:text-[66px]',
  },
  {
    id: '25',
    pxLabel: '25px',
    proseClass: 'text-[22px] sm:text-[25px] leading-[1.82]',
    detailClass: 'text-[20px] sm:text-[22px] leading-[1.76]',
    tableClass: 'text-[18px] sm:text-[20px] leading-[1.7]',
    titleClass: 'text-4xl sm:text-6xl lg:text-[72px]',
  },
  {
    id: '28',
    pxLabel: '28px',
    proseClass: 'text-[24px] sm:text-[28px] leading-[1.82]',
    detailClass: 'text-[21px] sm:text-[24px] leading-[1.78]',
    tableClass: 'text-[19px] sm:text-[21px] leading-[1.72]',
    titleClass: 'text-5xl sm:text-6xl lg:text-[76px]',
  },
];

const PILLARS: ('All' | RetailPillar)[] = [
  'All',
  'Store Setup & Layout',
  'Sourcing & Pricing',
  'Tax & Compliance',
  'Operations & Billing',
  'Staff & Psychology',
  'Digital & Growth',
];

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function renderBoldText(text: string, isDark = false) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong
          key={i}
          className={`font-semibold ${isDark ? 'text-white' : 'text-[#171717]'}`}
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

function loadReaderPrefs(): { fontScale: FontScaleId; readerSurface: ReaderSurface } {
  try {
    const raw = localStorage.getItem(READER_PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as {
        fontScale?: FontScaleId;
        readerSurface?: ReaderSurface;
      };
      return {
        fontScale:
          parsed.fontScale && ['20', '22', '25', '28'].includes(parsed.fontScale)
            ? parsed.fontScale
            : '22',
        readerSurface:
          parsed.readerSurface === 'ink' || parsed.readerSurface === 'stone'
            ? parsed.readerSurface
            : 'stone',
      };
    }
  } catch {
    // ignore storage errors
  }
  return { fontScale: '22', readerSurface: 'stone' };
}

export function TrainingGuideView({
  bootcamp,
  savedBootcamps,
  onSelectBootcamp,
  onStartNewIntake,
  plan,
  contentMode,
  onChangeContentMode,
  aiPlanLoading,
  aiPlanError,
  onRegenerateAiPlan,
  aiChapterLoadingId,
  aiChapterError,
  onEnsureAiChapter,
  chapterUpdates = [],
  savedNotes = [],
  onSaveNote,
  learningProgress,
  initialChapterId,
  onSelectChapter,
  onToggleChapterStudied,
  allTrainingDone,
  onEditInputs,
  onNavigate,
}: TrainingGuideViewProps) {
  // Hidden panels by default — revealed only on manual selection
  const [indexOpen, setIndexOpen] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);

  const [sortMode, setSortMode] = useState<'syllabus' | 'recommended'>('syllabus');
  const [selectedPillar, setSelectedPillar] = useState<'All' | RetailPillar>('All');
  const [chapterOriginFilter, setChapterOriginFilter] = useState<'all' | 'extras' | 'core'>('all');
  const [highlightConfigExtras, setHighlightConfigExtras] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChapterId, setActiveChapterId] = useState<string>(initialChapterId || '');
  const [scriptToneOverride, setScriptToneOverride] = useState<LanguageTone | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);
  const [savedFeedbackKey, setSavedFeedbackKey] = useState<string | null>(null);

  const initialPrefs = useMemo(() => loadReaderPrefs(), []);
  const [fontScale, setFontScale] = useState<FontScaleId>(initialPrefs.fontScale);
  const [readerSurface, setReaderSurface] = useState<ReaderSurface>(initialPrefs.readerSurface);

  useEffect(() => {
    if (initialChapterId) {
      setSelectedPillar('All');
      setSearchQuery('');
      setActiveChapterId(initialChapterId);
    }
  }, [initialChapterId]);

  useEffect(() => {
    if (activeChapterId && onSelectChapter) {
      onSelectChapter(activeChapterId);
    }
  }, [activeChapterId]);

  useEffect(() => {
    try {
      localStorage.setItem(READER_PREFS_KEY, JSON.stringify({ fontScale, readerSurface }));
    } catch {
      // ignore storage errors
    }
  }, [fontScale, readerSurface]);

  const filteredChapters = useMemo(() => {
    if (!plan) return [];
    let list = [...plan.chapters];

    const sortRank = (num: string) =>
      num.startsWith('B') ? 100 + (parseInt(num.slice(1), 10) || 0) : Number(num) || 99;

    if (sortMode === 'syllabus') {
      list.sort((a, b) => sortRank(a.chapterNumber) - sortRank(b.chapterNumber));
    }

    if (chapterOriginFilter === 'extras') {
      list = list.filter(
        (ch) => Boolean(ch.isConfigBonusChapter) || (ch.configAdditions?.length || 0) > 0
      );
    } else if (chapterOriginFilter === 'core') {
      list = list.filter((ch) => !ch.isConfigBonusChapter);
    }

    if (selectedPillar !== 'All') {
      list = list.filter((ch) => ch.pillar === selectedPillar);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((ch) => {
        const haystack = [
          ch.title,
          ch.subtitle,
          ch.pillar,
          ch.bonusTriggerLabel || '',
          ...(ch.configAdditions?.map(
            (a) => `${a.triggerField} ${a.triggerValue} ${a.title} ${a.detail}`
          ) || []),
          ...ch.overviewParagraphs,
          ...(ch.workedExample
            ? [
                ch.workedExample.title,
                ch.workedExample.scenario,
                ...ch.workedExample.calculationSteps,
                ch.workedExample.takeaway,
              ]
            : []),
          ...ch.howToSteps.map((s) => `${s.stepTitle} ${s.detail}`),
          ...ch.dosAndDonts.map((d) => `${d.doThis} ${d.dontDoThis}`),
          ...ch.referenceRows.map((r) => `${r.label} ${r.value} ${r.note}`),
          ...(ch.edgeCases?.map((e) => `${e.situation} ${e.action}`) || []),
          ...(ch.glossaryTerms?.map(
            (g) => `${g.tamilName} ${g.englishName} ${g.tanglishHint} ${g.visualCue} ${g.commonPacks}`
          ) || []),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    return list;
  }, [plan, sortMode, selectedPillar, chapterOriginFilter, searchQuery]);

  const activeChapter: PersonalizedChapter | null =
    filteredChapters.find((ch) => ch.id === activeChapterId) || filteredChapters[0] || null;

  useEffect(() => {
    if (
      contentMode === 'ai' &&
      activeChapter &&
      activeChapter.aiGenerated &&
      !activeChapter.aiLoaded &&
      aiChapterLoadingId !== activeChapter.id &&
      !aiChapterError
    ) {
      onEnsureAiChapter(activeChapter);
    }
  }, [contentMode, activeChapter, aiChapterLoadingId, aiChapterError, onEnsureAiChapter]);

  if (!bootcamp) {
    return (
      <section className="max-w-2xl py-12 space-y-6">
        <h1 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-[#171717]">
          Configure your store first.
        </h1>
        <p className="text-xl text-zinc-700 leading-relaxed">
          Complete the quick Store Setup so every chapter matches your state, store format, and team.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('profiler')}
          className="text-xl text-[#1E40AF] hover:underline cursor-pointer"
        >
          ↘ Open Store Setup
        </button>
      </section>
    );
  }

  const activeState: StateRegion = bootcamp.stateRegion || 'Tamil Nadu';
  const stateMeta =
    STATE_REGION_OPTIONS.find((s) => s.id === activeState) || STATE_REGION_OPTIONS[0];
  const mixShortLabel = stateMeta.mixLanguageLabel.split(' ')[0];

  const economics = computeStoreEconomics(bootcamp);
  const activeScale =
    FONT_SCALE_OPTIONS.find((opt) => opt.id === fontScale) || FONT_SCALE_OPTIONS[1];
  const isDark = readerSurface === 'ink';

  const activeIndex = activeChapter
    ? filteredChapters.findIndex((ch) => ch.id === activeChapter.id)
    : -1;
  const prevChapter = activeIndex > 0 ? filteredChapters[activeIndex - 1] : null;
  const nextChapter =
    activeIndex >= 0 && activeIndex < filteredChapters.length - 1
      ? filteredChapters[activeIndex + 1]
      : null;

  const studiedCount = plan
    ? plan.chapters.filter((ch) => Boolean(learningProgress[ch.id]?.completed)).length
    : 0;
  const totalCount = plan?.chapters.length || 0;
  const remainingCount = Math.max(0, totalCount - studiedCount);

  const activeTone: LanguageTone = scriptToneOverride || bootcamp.languageTone;
  const isActiveStudied = activeChapter
    ? Boolean(learningProgress[activeChapter.id]?.completed)
    : false;

  const matchingUpdates = useMemo(() => {
    if (!activeChapter) return [];
    return chapterUpdates.filter(
      (u) =>
        u.chapterId === activeChapter.id ||
        u.chapterNumber === activeChapter.chapterNumber
    );
  }, [activeChapter, chapterUpdates]);

  const isSnippetSaved = (content: string) =>
    savedNotes.some((n) => n.content === content.trim());

  const handleSaveSnippet = async (
    key: string,
    snippetType: SavedAiNoteRecord['snippetType'],
    content: string
  ) => {
    if (!activeChapter || !onSaveNote) return;
    await onSaveNote({
      chapterId: activeChapter.id,
      chapterTitle: `${activeChapter.chapterNumber}. ${activeChapter.title}`,
      snippetType,
      content,
      stateRegion: activeState,
      sourceMode: contentMode,
    });
    setSavedFeedbackKey(key);
    window.setTimeout(() => setSavedFeedbackKey(null), 1600);
  };

  const handleCopyScript = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedScript(true);
      window.setTimeout(() => setCopiedScript(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const selectChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    setIndexOpen(false);
    setCopiedScript(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteAndAdvance = async () => {
    if (!activeChapter) return;
    if (!isActiveStudied) {
      await onToggleChapterStudied(activeChapter.id, true);
    }
    if (nextChapter) {
      selectChapter(nextChapter.id);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`transition-colors ${
        isDark
          ? 'bg-[#171717] text-[#ECECE6] -mx-5 sm:-mx-10 px-5 sm:px-10 py-10 sm:py-14'
          : ''
      }`}
    >
      <div className="max-w-[74ch] mx-auto space-y-10">
        {/* Whisper-Quiet Manual Triggers (Panels Hidden Until Clicked) */}
        <div
          className={`flex flex-wrap items-center justify-between gap-4 border-b pb-4 text-xs font-mono uppercase tracking-[0.12em] no-print ${
            isDark ? 'border-zinc-700 text-zinc-400' : 'border-[#171717]/20 text-zinc-600'
          }`}
        >
          <div>
            {bootcamp.storeName} · {activeState} ·{' '}
            <span className="tabular-nums">
              {studiedCount}/{totalCount || 18} DONE
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setHighlightConfigExtras((v) => !v)}
              className={`cursor-pointer hover:underline ${
                highlightConfigExtras
                  ? isDark
                    ? 'text-amber-200 font-semibold'
                    : 'text-[#8A4B08] font-semibold'
                  : isDark
                    ? 'text-zinc-400'
                    : 'text-zinc-500'
              }`}
            >
              {highlightConfigExtras ? '● Highlights: ON' : '○ Highlights: OFF'}
            </button>

            <button
              type="button"
              onClick={() => {
                setOptionsOpen(false);
                setIndexOpen((v) => !v);
              }}
              className={`cursor-pointer hover:underline ${
                isDark ? 'text-white' : 'text-[#1E40AF]'
              }`}
            >
              {indexOpen ? '− Close Chapters' : `Chapters (${studiedCount}/${totalCount || 18})`}
            </button>

            <button
              type="button"
              onClick={() => {
                setIndexOpen(false);
                setOptionsOpen((v) => !v);
              }}
              className={`cursor-pointer hover:underline ${
                isDark ? 'text-white' : 'text-[#1E40AF]'
              }`}
            >
              {optionsOpen ? '− Close Options' : '+ Reader Options'}
            </button>
          </div>
        </div>

        {/* Config Composition & Pace Summary (Transparent Testing Readout) */}
        {plan && (
          <div
            className={`border-b pb-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-xs font-mono no-print ${
              isDark ? 'border-zinc-800 text-zinc-400' : 'border-[#171717]/15 text-zinc-600'
            }`}
          >
            <div className="tabular-nums">
              <strong className={isDark ? 'text-white' : 'text-[#171717]'}>
                {plan.coreChapterCount} Core
              </strong>
              {' + '}
              <strong className={isDark ? 'text-amber-200' : 'text-[#8A4B08]'}>
                {plan.bonusChapterCount} Config Bonus Chapter
                {plan.bonusChapterCount === 1 ? '' : 's'}
              </strong>
              {' · '}
              <strong className={isDark ? 'text-amber-200' : 'text-[#8A4B08]'}>
                {plan.totalConfigAdditions} Config-Matched Point
                {plan.totalConfigAdditions === 1 ? '' : 's'}
              </strong>
            </div>
            <div className="sm:text-right max-w-md leading-relaxed">
              {plan.paceScheduleSummary}
            </div>
          </div>
        )}

        {/* Hidden Until Manually Selected: READER OPTIONS DRAWER */}
        {optionsOpen && (
          <section
            aria-label="Hidden manual options"
            className={`border-b pb-8 space-y-6 no-print ${
              isDark ? 'border-zinc-700' : 'border-[#171717]/25'
            }`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Font Size Selector */}
              <div className="space-y-2">
                <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Reading Font Size
                </div>
                <div className="flex flex-wrap gap-2">
                  {FONT_SCALE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFontScale(opt.id)}
                      className={`px-3.5 py-2 font-mono text-sm border cursor-pointer ${
                        fontScale === opt.id
                          ? isDark
                            ? 'border-white bg-white text-[#171717]'
                            : 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : isDark
                            ? 'border-zinc-700 text-zinc-300 hover:border-white'
                            : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {opt.pxLabel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Paper Surface Selector */}
              <div className="space-y-2">
                <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Reading Surface
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setReaderSurface('stone')}
                    className={`px-4 py-2 text-sm border cursor-pointer ${
                      readerSurface === 'stone'
                        ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                        : 'border-zinc-700 text-zinc-300 hover:border-white'
                    }`}
                  >
                    Warm Paper
                  </button>
                  <button
                    type="button"
                    onClick={() => setReaderSurface('ink')}
                    className={`px-4 py-2 text-sm border cursor-pointer ${
                      readerSurface === 'ink'
                        ? 'border-white bg-white text-[#171717]'
                        : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                    }`}
                  >
                    Dark Ink
                  </button>
                </div>
              </div>

              {/* Content Engine Selector */}
              <div className="space-y-2">
                <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Content Engine
                </div>
                <div className="flex flex-wrap gap-2 items-center">
                  <button
                    type="button"
                    onClick={() => onChangeContentMode('library')}
                    className={`px-4 py-2 text-sm border cursor-pointer ${
                      contentMode === 'library'
                        ? isDark
                          ? 'border-white bg-white text-[#171717]'
                          : 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                        : isDark
                          ? 'border-zinc-700 text-zinc-300'
                          : 'border-[#171717]/25 text-[#171717]'
                    }`}
                  >
                    Built-in Library
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeContentMode('ai')}
                    className={`px-4 py-2 text-sm border cursor-pointer ${
                      contentMode === 'ai'
                        ? isDark
                          ? 'border-white bg-white text-[#171717]'
                          : 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                        : isDark
                          ? 'border-zinc-700 text-zinc-300'
                          : 'border-[#171717]/25 text-[#171717]'
                    }`}
                  >
                    AI Custom Mode
                  </button>
                  {contentMode === 'ai' && (
                    <button
                      type="button"
                      disabled={aiPlanLoading}
                      onClick={onRegenerateAiPlan}
                      className="inline-flex items-center gap-1.5 text-xs font-mono underline cursor-pointer ml-1"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${aiPlanLoading ? 'animate-spin' : ''}`} />
                      Regenerate
                    </button>
                  )}
                </div>
              </div>

              {/* Store Actions & Switcher */}
              <div className="space-y-2">
                <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Store Actions
                </div>
                <div className="flex flex-wrap gap-4 text-sm items-center">
                  {savedBootcamps.length > 1 && (
                    <select
                      aria-label="Switch active store profile"
                      value={bootcamp.id}
                      onChange={(e) => onSelectBootcamp(e.target.value)}
                      className={`py-1.5 px-2 border bg-transparent text-sm cursor-pointer ${
                        isDark ? 'border-zinc-700 text-white' : 'border-[#171717]/30 text-[#171717]'
                      }`}
                    >
                      {savedBootcamps.map((b) => (
                        <option key={b.id} value={b.id} className="text-black">
                          {b.storeName}
                        </option>
                      ))}
                    </select>
                  )}
                  <button
                    type="button"
                    onClick={onEditInputs}
                    className={`underline underline-offset-4 cursor-pointer ${
                      isDark ? 'text-white' : 'text-[#1E40AF]'
                    }`}
                  >
                    Edit Store Inputs
                  </button>
                  <button
                    type="button"
                    onClick={onStartNewIntake}
                    className={`underline underline-offset-4 cursor-pointer ${
                      isDark ? 'text-zinc-300' : 'text-[#171717]'
                    }`}
                  >
                    + New Store
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className={`underline underline-offset-4 cursor-pointer ${
                      isDark ? 'text-zinc-300' : 'text-[#171717]'
                    }`}
                  >
                    Print Chapter
                  </button>
                </div>
              </div>
            </div>

            {/* Store Economics Strip (Hidden Inside Options by Default) */}
            <div
              className={`grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t ${
                isDark ? 'border-zinc-800' : 'border-[#171717]/15'
              }`}
            >
              <div>
                <div className="font-mono text-[11px] uppercase text-zinc-500">Daily Sales</div>
                <div className="font-mono text-lg font-medium tabular-nums">
                  {formatInr(economics.dailySales)}
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase text-zinc-500">Monthly Sales</div>
                <div className="font-mono text-lg font-medium tabular-nums">
                  {formatInr(economics.monthlySales)}
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase text-zinc-500">Safe Rent (4%)</div>
                <div className="font-mono text-lg font-medium tabular-nums">
                  {formatInr(economics.safeRentCeiling)}
                </div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase text-zinc-500">Est. Net (6.5%)</div>
                <div className="font-mono text-lg font-medium tabular-nums">
                  {formatInr(economics.estNetTakeHome)}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Hidden Until Manually Selected: CHAPTER INDEX DRAWER */}
        {indexOpen && plan && (
          <section
            aria-label="Chapter syllabus index"
            className={`border-b pb-8 space-y-6 no-print ${
              isDark ? 'border-zinc-700' : 'border-[#171717]/25'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter chapters by topic (GST, tomato, rice, billing)..."
                className={`flex-1 py-2 text-base bg-transparent border-b focus:outline-none ${
                  isDark
                    ? 'border-zinc-700 text-white focus:border-white'
                    : 'border-[#171717]/30 text-[#171717] focus:border-[#171717]'
                }`}
              />
              <div className="flex items-center gap-3 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setSortMode('syllabus')}
                  className={`cursor-pointer ${
                    sortMode === 'syllabus' ? 'underline font-semibold' : 'text-zinc-500'
                  }`}
                >
                  Syllabus
                </button>
                <button
                  type="button"
                  onClick={() => setSortMode('recommended')}
                  className={`cursor-pointer ${
                    sortMode === 'recommended' ? 'underline font-semibold' : 'text-zinc-500'
                  }`}
                >
                  Priority First
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
              <div className="flex flex-wrap gap-3">
                {PILLARS.map((pillar) => (
                  <button
                    key={pillar}
                    type="button"
                    onClick={() => setSelectedPillar(pillar)}
                    className={`cursor-pointer pb-0.5 border-b ${
                      selectedPillar === pillar
                        ? isDark
                          ? 'border-white text-white'
                          : 'border-[#171717] text-[#171717]'
                        : 'border-transparent text-zinc-500 hover:text-zinc-800'
                    }`}
                  >
                    {pillar}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'extras', label: 'Config Extras Only' },
                    { id: 'core', label: 'Core 18 Only' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setChapterOriginFilter(tab.id)}
                    className={`cursor-pointer pb-0.5 border-b whitespace-nowrap ${
                      chapterOriginFilter === tab.id
                        ? isDark
                          ? 'border-amber-200 text-amber-200 font-semibold'
                          : 'border-[#8A4B08] text-[#8A4B08] font-semibold'
                        : 'border-transparent text-zinc-500 hover:text-zinc-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`divide-y ${
                isDark ? 'divide-zinc-800' : 'divide-[#171717]/15'
              } max-h-[55vh] overflow-y-auto`}
            >
              {filteredChapters.map((ch) => {
                const isSelected = activeChapter?.id === ch.id;
                const isStudied = Boolean(learningProgress[ch.id]?.completed);
                const extrasCount = ch.configAdditions?.length || 0;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => selectChapter(ch.id)}
                    className={`w-full text-left py-3.5 px-2 flex items-baseline justify-between gap-4 cursor-pointer transition-colors ${
                      isSelected
                        ? isDark
                          ? 'bg-zinc-800 text-white'
                          : 'bg-black/5 text-[#171717]'
                        : isDark
                          ? 'hover:bg-zinc-900 text-zinc-300'
                          : 'hover:bg-black/[0.03] text-[#171717]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-sm tabular-nums shrink-0 ${
                          ch.isConfigBonusChapter
                            ? isDark
                              ? 'text-amber-200 font-semibold'
                              : 'text-[#8A4B08] font-semibold'
                            : 'text-zinc-500'
                        }`}
                      >
                        {ch.chapterNumber}
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`text-base sm:text-lg block truncate ${
                            isSelected ? 'font-semibold' : ''
                          }`}
                        >
                          {ch.title}
                        </span>
                        {highlightConfigExtras &&
                          (ch.isConfigBonusChapter || extrasCount > 0) && (
                            <span
                              className={`font-mono text-[11px] block mt-0.5 ${
                                isDark ? 'text-amber-200/90' : 'text-[#8A4B08]'
                              }`}
                            >
                              {ch.isConfigBonusChapter
                                ? `CONFIG BONUS CHAPTER · ${ch.bonusTriggerLabel || 'From your store setup'}`
                                : `+${extrasCount} config extra${extrasCount === 1 ? '' : 's'} added`}
                            </span>
                          )}
                      </div>
                    </div>
                    <span className="font-mono text-xs text-zinc-500 shrink-0 tabular-nums">
                      {isStudied ? 'DONE' : `${ch.readMinutes}M`}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* AI Plan Loading / Error States */}
        {contentMode === 'ai' && aiPlanLoading && !plan && (
          <section className="py-12 space-y-4">
            <div className="flex items-center gap-3 text-lg font-medium">
              <RefreshCw className="w-5 h-5 animate-spin" />
              Authoring your custom {activeState} retail manual with AI...
            </div>
          </section>
        )}

        {contentMode === 'ai' && aiPlanError && !plan && (
          <section className="py-10 space-y-4 border-t border-b border-red-400">
            <h3 className="text-xl font-medium text-red-700">AI Guide Unavailable</h3>
            <p className="text-base">{aiPlanError}</p>
            <div className="flex gap-5">
              <button
                type="button"
                onClick={onRegenerateAiPlan}
                className="underline cursor-pointer"
              >
                Retry AI
              </button>
              <button
                type="button"
                onClick={() => onChangeContentMode('library')}
                className="underline cursor-pointer"
              >
                Switch to Built-in Library
              </button>
            </div>
          </section>
        )}

        {/* Pure Editorial Chapter Reading Canvas */}
        {plan && activeChapter && (
          <article className="space-y-14 sm:space-y-16">
            {/* Giant Minimal Chapter Title Header */}
            <header className="space-y-5">
              <div
                className={`font-mono text-xs sm:text-sm uppercase tracking-[0.14em] ${
                  activeChapter.isConfigBonusChapter && highlightConfigExtras
                    ? isDark
                      ? 'text-amber-200'
                      : 'text-[#8A4B08]'
                    : 'text-zinc-500'
                }`}
              >
                {activeChapter.isConfigBonusChapter
                  ? `Bonus Config Chapter ${activeChapter.chapterNumber}`
                  : `Chapter ${activeChapter.chapterNumber} · Core Baseline`}{' '}
                · {activeChapter.pillar} ·{' '}
                <span className="tabular-nums">{activeChapter.readMinutes} min read</span>
                {isActiveStudied && ' · STUDIED'}
              </div>

              <h1
                className={`font-display font-normal tracking-[-0.04em] leading-[1.02] ${
                  isDark ? 'text-white' : 'text-[#171717]'
                } ${activeScale.titleClass}`}
              >
                {activeChapter.title}
              </h1>

              <div
                className={`border-t pt-5 space-y-4 ${
                  isDark ? 'border-zinc-700' : 'border-[#171717]/35'
                }`}
              >
                <p
                  className={`${
                    isDark ? 'text-zinc-300' : 'text-zinc-700'
                  } ${activeScale.proseClass}`}
                >
                  {activeChapter.subtitle}
                </p>
                <p
                  className={`text-sm sm:text-base font-mono ${
                    activeChapter.isConfigBonusChapter && highlightConfigExtras
                      ? isDark
                        ? 'text-amber-200'
                        : 'text-[#8A4B08]'
                      : isDark
                        ? 'text-zinc-400'
                        : 'text-zinc-600'
                  }`}
                >
                  {activeChapter.isConfigBonusChapter
                    ? `Triggered by config: ${activeChapter.bonusTriggerLabel || activeChapter.whyRecommended}`
                    : `Why for your store: ${activeChapter.whyRecommended}`}
                </p>
              </div>
            </header>

            {/* AI Chapter Loading Gate */}
            {contentMode === 'ai' && activeChapter.aiGenerated && !activeChapter.aiLoaded ? (
              aiChapterError ? (
                <div className="py-8 border-t border-b border-red-400 space-y-3">
                  <p className="text-lg font-medium text-red-700">Could not author this AI chapter</p>
                  <p className="text-base">{aiChapterError}</p>
                  <button
                    type="button"
                    onClick={() => onEnsureAiChapter(activeChapter, true)}
                    className="underline cursor-pointer"
                  >
                    Retry Chapter
                  </button>
                </div>
              ) : (
                <div className="py-10 flex items-center gap-3 text-lg">
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Writing Chapter {activeChapter.chapterNumber} for {bootcamp.storeName}...
                </div>
              )
            ) : (
              <>
                {/* Config-Specific Calculated Math Box */}
                {activeChapter.configComputedMath && (
                  <section
                    className={`border p-6 sm:p-7 space-y-3 ${
                      highlightConfigExtras
                        ? isDark
                          ? 'bg-zinc-900 border-amber-300/40'
                          : 'bg-[#E2E0D6] border-[#8A4B08]/35'
                        : isDark
                          ? 'bg-zinc-900/60 border-zinc-700'
                          : 'bg-[#E5E3DA] border-[#171717]/20'
                    }`}
                  >
                    <div
                      className={`font-mono text-xs uppercase tracking-[0.14em] ${
                        highlightConfigExtras
                          ? isDark
                            ? 'text-amber-200'
                            : 'text-[#8A4B08]'
                          : 'text-zinc-500'
                      }`}
                    >
                      {highlightConfigExtras
                        ? 'CONFIG MATH · Calculated From Your Store Inputs'
                        : 'Store Math'}
                    </div>
                    <div
                      className={`font-display text-xl sm:text-2xl font-normal ${
                        isDark ? 'text-white' : 'text-[#171717]'
                      }`}
                    >
                      {activeChapter.configComputedMath.title}
                    </div>
                    <ul
                      className={`space-y-1.5 font-mono ${
                        isDark ? 'text-zinc-200' : 'text-[#171717]'
                      } ${activeScale.tableClass}`}
                    >
                      {activeChapter.configComputedMath.lines.map((line, i) => (
                        <li key={i} className="tabular-nums">
                          {line}
                        </li>
                      ))}
                    </ul>
                    <p
                      className={`pt-2 border-t text-sm sm:text-base font-medium ${
                        isDark ? 'border-zinc-700 text-zinc-200' : 'border-[#171717]/15 text-[#171717]'
                      }`}
                    >
                      {activeChapter.configComputedMath.takeaway}
                    </p>
                  </section>
                )}

                {/* Config-Matched Additions Block (Clear Traceability for Testing) */}
                {activeChapter.configAdditions && activeChapter.configAdditions.length > 0 && (
                  <section
                    className={`border p-6 sm:p-8 space-y-6 ${
                      highlightConfigExtras
                        ? isDark
                          ? 'bg-zinc-900 border-amber-300/45'
                          : 'bg-[#E2E0D6] border-[#8A4B08]/40'
                        : isDark
                          ? 'bg-transparent border-zinc-800'
                          : 'bg-transparent border-[#171717]/20'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <h2
                        className={`font-mono text-xs uppercase tracking-[0.14em] ${
                          highlightConfigExtras
                            ? isDark
                              ? 'text-amber-200 font-semibold'
                              : 'text-[#8A4B08] font-semibold'
                            : 'text-zinc-500'
                        }`}
                      >
                        {highlightConfigExtras
                          ? `Added Specifically From Your Store Config (${activeChapter.configAdditions.length})`
                          : `Store-Specific Notes (${activeChapter.configAdditions.length})`}
                      </h2>
                      <p className={`text-sm font-mono ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                        These points are dynamically injected from your Store Setup answers—everything below is the shared generic core chapter.
                      </p>
                    </div>

                    <div
                      className={`divide-y ${
                        isDark ? 'divide-zinc-700/70' : 'divide-[#171717]/15'
                      }`}
                    >
                      {activeChapter.configAdditions.map((item) => (
                        <div key={item.id} className="py-5 first:pt-0 last:pb-0 space-y-2">
                          <div
                            className={`font-mono text-xs ${
                              highlightConfigExtras
                                ? isDark
                                  ? 'text-amber-200/90'
                                  : 'text-[#8A4B08]'
                                : 'text-zinc-500'
                            }`}
                          >
                            TRIGGER · {item.triggerField}: “{item.triggerValue}”
                          </div>
                          <h3
                            className={`font-display text-xl sm:text-2xl font-normal ${
                              isDark ? 'text-white' : 'text-[#171717]'
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p
                            className={`${
                              isDark ? 'text-zinc-200' : 'text-[#171717]'
                            } ${activeScale.detailClass}`}
                          >
                            {item.detail}
                          </p>
                          {item.actionStep && (
                            <p
                              className={`font-medium ${
                                isDark ? 'text-zinc-100' : 'text-[#171717]'
                              } ${activeScale.tableClass}`}
                            >
                              Config Action: {item.actionStep}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 1. Core Guide */}
                <section className="space-y-7">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                      {activeChapter.isConfigBonusChapter
                        ? '01. Bonus Config Playbook'
                        : highlightConfigExtras
                          ? '01. Core Guide · Generic Baseline'
                          : '01. Core Guide'}
                    </h2>
                    {onSaveNote && activeChapter.overviewParagraphs[0] && (
                      <button
                        type="button"
                        onClick={() =>
                          handleSaveSnippet(
                            'core-summary',
                            'takeaway',
                            activeChapter.overviewParagraphs.join(' ').replace(/\*\*/g, '')
                          )
                        }
                        className={`font-mono text-xs underline underline-offset-4 cursor-pointer no-print ${
                          isDark ? 'text-zinc-300 hover:text-white' : 'text-[#1E40AF]'
                        }`}
                      >
                        {savedFeedbackKey === 'core-summary' ||
                        isSnippetSaved(
                          activeChapter.overviewParagraphs.join(' ').replace(/\*\*/g, '')
                        )
                          ? 'Saved ✓'
                          : 'Save Core Insight'}
                      </button>
                    )}
                  </div>
                  <div
                    className={`space-y-7 ${
                      isDark ? 'text-zinc-200' : 'text-[#171717]'
                    } ${activeScale.proseClass}`}
                  >
                    {activeChapter.overviewParagraphs.map((para, idx) => (
                      <p key={idx}>{renderBoldText(para, isDark)}</p>
                    ))}
                  </div>
                </section>

                {/* Brick Engine Growing Field Updates */}
                {matchingUpdates.length > 0 && (
                  <section
                    className={`border-t pt-12 space-y-6 ${
                      isDark ? 'border-zinc-800' : 'border-[#171717]/20'
                    }`}
                  >
                    <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                      Brick Engine · Weekly Field Updates ({matchingUpdates.length})
                    </h2>
                    <div
                      className={`divide-y ${
                        isDark ? 'divide-zinc-800' : 'divide-[#171717]/15'
                      }`}
                    >
                      {matchingUpdates.map((upd) => {
                        const noteText = `${upd.title} — ${upd.takeaway} Action: ${upd.actionHint}`;
                        const saved =
                          savedFeedbackKey === upd.id || isSnippetSaved(noteText);
                        return (
                          <div key={upd.id} className="py-5 first:pt-0 space-y-2.5">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3
                                className={`font-display text-xl sm:text-2xl font-normal ${
                                  isDark ? 'text-white' : 'text-[#171717]'
                                }`}
                              >
                                {upd.title}
                              </h3>
                              <span className="font-mono text-xs text-zinc-500">
                                Added {upd.addedAt.slice(0, 10)}
                              </span>
                            </div>
                            <p
                              className={`${
                                isDark ? 'text-zinc-300' : 'text-zinc-700'
                              } ${activeScale.detailClass}`}
                            >
                              {upd.takeaway}
                            </p>
                            <p
                              className={`font-medium ${
                                isDark ? 'text-white' : 'text-[#171717]'
                              } ${activeScale.tableClass}`}
                            >
                              Store Step: {upd.actionHint}
                            </p>
                            <div className="flex flex-wrap items-center gap-4 text-xs font-mono no-print">
                              <a
                                href={upd.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`hover:underline ${
                                  isDark ? 'text-zinc-300' : 'text-[#1E40AF]'
                                }`}
                              >
                                Source: {upd.sourceArticleTitle.slice(0, 68)}
                                {upd.sourceArticleTitle.length > 68 ? '...' : ''}
                              </a>
                              {onSaveNote && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleSaveSnippet(upd.id, 'field-update', noteText)
                                  }
                                  className={`underline cursor-pointer ${
                                    isDark ? 'text-white' : 'text-[#171717]'
                                  }`}
                                >
                                  {saved ? 'Saved ✓' : 'Save Update'}
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* 2. Worked Rupee Example */}
                {activeChapter.workedExample && (
                  <section
                    className={`border-t pt-12 space-y-6 ${
                      isDark ? 'border-zinc-800' : 'border-[#171717]/20'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                        02. Worked Store Math
                      </h2>
                      {onSaveNote && (
                        <button
                          type="button"
                          onClick={() => {
                            const ex = activeChapter.workedExample!;
                            const formatted = `${ex.title}: ${ex.scenario} Steps: ${ex.calculationSteps.join(' | ')} Takeaway: ${ex.takeaway}`.replace(/\*\*/g, '');
                            handleSaveSnippet('worked-math', 'example', formatted);
                          }}
                          className={`font-mono text-xs underline underline-offset-4 cursor-pointer no-print ${
                            isDark ? 'text-zinc-300 hover:text-white' : 'text-[#1E40AF]'
                          }`}
                        >
                          {savedFeedbackKey === 'worked-math' ||
                          isSnippetSaved(
                            `${activeChapter.workedExample.title}: ${activeChapter.workedExample.scenario} Steps: ${activeChapter.workedExample.calculationSteps.join(' | ')} Takeaway: ${activeChapter.workedExample.takeaway}`.replace(/\*\*/g, '')
                          )
                            ? 'Saved ✓'
                            : 'Save Worked Math'}
                        </button>
                      )}
                    </div>
                    <div className="space-y-4">
                      <h3
                        className={`font-display text-2xl sm:text-3xl font-normal ${
                          isDark ? 'text-white' : 'text-[#171717]'
                        }`}
                      >
                        {activeChapter.workedExample.title}
                      </h3>
                      <p
                        className={`${
                          isDark ? 'text-zinc-300' : 'text-zinc-700'
                        } ${activeScale.detailClass}`}
                      >
                        {activeChapter.workedExample.scenario}
                      </p>
                      <ol
                        className={`space-y-3 list-decimal pl-6 pt-2 ${
                          isDark ? 'text-zinc-200' : 'text-[#171717]'
                        } ${activeScale.detailClass}`}
                      >
                        {activeChapter.workedExample.calculationSteps.map((line, i) => (
                          <li key={i} className="pl-1">
                            {renderBoldText(line, isDark)}
                          </li>
                        ))}
                      </ol>
                      <p
                        className={`pt-4 border-t font-medium ${
                          isDark ? 'border-zinc-800 text-white' : 'border-[#171717]/15 text-[#171717]'
                        } ${activeScale.detailClass}`}
                      >
                        Takeaway: {activeChapter.workedExample.takeaway}
                      </p>
                    </div>
                  </section>
                )}

                {/* 3. Step-by-Step Implementation */}
                <section
                  className={`border-t pt-12 space-y-7 ${
                    isDark ? 'border-zinc-800' : 'border-[#171717]/20'
                  }`}
                >
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                    03. Step-by-Step Manual
                  </h2>
                  <ol
                    className={`divide-y ${
                      isDark ? 'divide-zinc-800' : 'divide-[#171717]/15'
                    }`}
                  >
                    {activeChapter.howToSteps.map((step, idx) => (
                      <li key={idx} className="py-6 first:pt-0 flex items-baseline gap-5 sm:gap-7">
                        <span className="font-mono text-sm sm:text-base text-zinc-500 tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <div className="space-y-2">
                          <div
                            className={`font-semibold ${
                              isDark ? 'text-white' : 'text-[#171717]'
                            } ${activeScale.detailClass}`}
                          >
                            {step.stepTitle}
                          </div>
                          <p
                            className={`${
                              isDark ? 'text-zinc-300' : 'text-zinc-700'
                            } ${activeScale.detailClass}`}
                          >
                            {renderBoldText(step.detail, isDark)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* 4. What To Do vs Mistakes */}
                <section
                  className={`border-t pt-12 space-y-6 ${
                    isDark ? 'border-zinc-800' : 'border-[#171717]/20'
                  }`}
                >
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                    04. Do This vs. Avoid This
                  </h2>
                  <div
                    className={`divide-y ${
                      isDark ? 'divide-zinc-800' : 'divide-[#171717]/15'
                    }`}
                  >
                    {activeChapter.dosAndDonts.map((pair, idx) => (
                      <div key={idx} className={`py-5 first:pt-0 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 ${activeScale.tableClass}`}>
                        <div className={isDark ? 'text-zinc-100' : 'text-[#171717]'}>
                          <span className="font-mono text-xs uppercase tracking-wider text-emerald-700 block mb-1">
                            Do
                          </span>
                          {pair.doThis}
                        </div>
                        <div className={isDark ? 'text-zinc-400' : 'text-zinc-600'}>
                          <span className="font-mono text-xs uppercase tracking-wider text-red-700 block mb-1">
                            Avoid
                          </span>
                          {pair.dontDoThis}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 5. Reference Benchmarks */}
                <section
                  className={`border-t pt-12 space-y-6 ${
                    isDark ? 'border-zinc-800' : 'border-[#171717]/20'
                  }`}
                >
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                    05. {activeChapter.referenceTitle}
                  </h2>
                  <div
                    className={`divide-y ${
                      isDark ? 'divide-zinc-800' : 'divide-[#171717]/15'
                    }`}
                  >
                    {activeChapter.referenceRows.map((row, idx) => (
                      <div
                        key={idx}
                        className={`py-5 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline ${activeScale.tableClass}`}
                      >
                        <div
                          className={`sm:col-span-4 font-medium ${
                            isDark ? 'text-white' : 'text-[#171717]'
                          }`}
                        >
                          {row.label}
                        </div>
                        <div
                          className={`sm:col-span-3 font-mono tabular-nums ${
                            isDark ? 'text-zinc-200' : 'text-[#171717]'
                          }`}
                        >
                          {row.value}
                        </div>
                        <div className={`sm:col-span-5 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                          {row.note}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 6. Staff Product Dictionary */}
                {activeChapter.glossaryTerms && activeChapter.glossaryTerms.length > 0 && (
                  <section
                    className={`border-t pt-12 space-y-6 ${
                      isDark ? 'border-zinc-800' : 'border-[#171717]/20'
                    }`}
                  >
                    <div className="space-y-2">
                      <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                        06. Staff Product Glossary ({stateMeta.languageLabel} & English)
                      </h2>
                    </div>
                    <div
                      className={`divide-y ${
                        isDark ? 'divide-zinc-800' : 'divide-[#171717]/15'
                      }`}
                    >
                      {activeChapter.glossaryTerms.map((term, idx) => (
                        <div
                          key={idx}
                          className={`py-5 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 ${activeScale.tableClass}`}
                        >
                          <div className="sm:col-span-4">
                            <div className={`font-semibold ${isDark ? 'text-white' : 'text-[#171717]'}`}>
                              {term.tamilName}
                            </div>
                            <div className="text-sm text-zinc-500">
                              {term.tanglishHint} · {term.englishName}
                            </div>
                          </div>
                          <div className={`sm:col-span-5 ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                            {term.visualCue}
                          </div>
                          <div className={`sm:col-span-3 ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
                            {term.commonPacks}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 7. Edge Cases */}
                {activeChapter.edgeCases && activeChapter.edgeCases.length > 0 && (
                  <section
                    className={`border-t pt-12 space-y-6 ${
                      isDark ? 'border-zinc-800' : 'border-[#171717]/20'
                    }`}
                  >
                    <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                      07. Edge Cases & Troubleshooting
                    </h2>
                    <div
                      className={`divide-y ${
                        isDark ? 'divide-zinc-800' : 'divide-[#171717]/15'
                      }`}
                    >
                      {activeChapter.edgeCases.map((ec, idx) => (
                        <div key={idx} className={`py-5 first:pt-0 space-y-2 ${activeScale.detailClass}`}>
                          <div className={`font-semibold ${isDark ? 'text-white' : 'text-[#171717]'}`}>
                            If: {ec.situation}
                          </div>
                          <p className={isDark ? 'text-zinc-300' : 'text-zinc-700'}>
                            Action: {ec.action}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* 8. Counter Script & Video Searches */}
                <section
                  className={`border-t pt-12 space-y-10 ${
                    isDark ? 'border-zinc-800' : 'border-[#171717]/20'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                        08. Counter & Team Script
                      </h2>
                      <div className="flex items-center gap-4 text-xs font-mono no-print">
                        {(
                          [
                            { id: 'english', label: 'English' },
                            { id: 'tanglish', label: mixShortLabel },
                            { id: 'tamil', label: stateMeta.languageLabel },
                          ] as const
                        ).map((lang) => (
                          <button
                            key={lang.id}
                            type="button"
                            onClick={() => setScriptToneOverride(lang.id)}
                            className={`pb-0.5 border-b cursor-pointer ${
                              activeTone === lang.id
                                ? isDark
                                  ? 'border-white text-white font-semibold'
                                  : 'border-[#171717] text-[#171717] font-semibold'
                                : 'border-transparent text-zinc-500'
                            }`}
                          >
                            {lang.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <p
                      className={`font-normal italic ${
                        isDark ? 'text-white' : 'text-[#171717]'
                      } ${activeScale.proseClass}`}
                    >
                      “{activeChapter.scripts[activeTone]}”
                    </p>

                    <div className="flex flex-wrap items-center gap-6 no-print">
                      <button
                        type="button"
                        onClick={() => handleCopyScript(activeChapter.scripts[activeTone])}
                        className={`inline-flex items-center gap-2 text-sm font-mono underline underline-offset-4 cursor-pointer ${
                          isDark ? 'text-zinc-300 hover:text-white' : 'text-[#1E40AF]'
                        }`}
                      >
                        {copiedScript ? (
                          <>
                            <Check className="w-4 h-4" />
                            Copied Script
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            Copy Script
                          </>
                        )}
                      </button>

                      {onSaveNote && (
                        <button
                          type="button"
                          onClick={() =>
                            handleSaveSnippet(
                              `script-${activeTone}`,
                              'script',
                              activeChapter.scripts[activeTone]
                            )
                          }
                          className={`text-sm font-mono underline underline-offset-4 cursor-pointer ${
                            isDark ? 'text-zinc-200 hover:text-white' : 'text-[#171717]'
                          }`}
                        >
                          {savedFeedbackKey === `script-${activeTone}` ||
                          isSnippetSaved(activeChapter.scripts[activeTone])
                            ? 'Script Saved ✓'
                            : 'Save Script for Reference'}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4 no-print">
                    <div className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
                      Video References ({stateMeta.languageLabel} & English)
                    </div>
                    <div className="space-y-2.5">
                      {activeChapter.youtubeTopics.map((yt, idx) => (
                        <a
                          key={idx}
                          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(yt.searchQuery)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center justify-between gap-4 py-2 text-base sm:text-lg hover:underline ${
                            isDark ? 'text-zinc-200 hover:text-white' : 'text-[#1E40AF]'
                          }`}
                        >
                          <span>
                            ↘ {yt.title}{' '}
                            <span className="font-mono text-xs text-zinc-500">({yt.language})</span>
                          </span>
                          <ExternalLink className="w-4 h-4 shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* Calm Progression Footer & Strict Live Execution Gate */}
            <footer
              className={`border-t pt-10 space-y-6 no-print ${
                isDark ? 'border-zinc-700' : 'border-[#171717]/30'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={handleCompleteAndAdvance}
                  className={`px-7 py-4 text-base sm:text-lg font-medium transition-colors cursor-pointer ${
                    isActiveStudied
                      ? isDark
                        ? 'border border-zinc-600 text-zinc-200 hover:border-white'
                        : 'border border-[#171717]/40 text-[#171717] hover:border-[#171717]'
                      : isDark
                        ? 'bg-white text-[#171717] hover:bg-zinc-200'
                        : 'bg-[#171717] text-[#ECECE6] hover:bg-zinc-800'
                  }`}
                >
                  {isActiveStudied
                    ? nextChapter
                      ? `✓ Studied · Next: Ch. ${nextChapter.chapterNumber} →`
                      : '✓ Final Chapter Studied'
                    : nextChapter
                      ? `Mark Chapter Complete & Next (Ch. ${nextChapter.chapterNumber}) →`
                      : 'Mark Final Chapter Complete ✓'}
                </button>

                <div className="flex items-center gap-6 text-base">
                  {prevChapter && (
                    <button
                      type="button"
                      onClick={() => selectChapter(prevChapter.id)}
                      className="text-zinc-500 hover:underline cursor-pointer"
                    >
                      ← Ch. {prevChapter.chapterNumber}
                    </button>
                  )}
                  {isActiveStudied && (
                    <button
                      type="button"
                      onClick={() => onToggleChapterStudied(activeChapter.id, false)}
                      className="text-xs font-mono text-zinc-500 hover:underline cursor-pointer"
                    >
                      Unmark
                    </button>
                  )}
                </div>
              </div>

              {/* Phase 2 Gate Status */}
              <div className="pt-2 text-base">
                {allTrainingDone ? (
                  <button
                    type="button"
                    onClick={() => onNavigate('execution')}
                    className={`text-lg sm:text-xl font-medium hover:underline cursor-pointer ${
                      isDark ? 'text-white' : 'text-[#1E40AF]'
                    }`}
                  >
                    ↘ All {totalCount} chapters complete — Enter Phase 2: Live Execution
                  </button>
                ) : (
                  <p className="font-mono text-xs sm:text-sm text-zinc-500 tabular-nums">
                    Phase 2 (Live Execution) unlocks automatically after all {totalCount} chapters are completed ({remainingCount} remaining).
                  </p>
                )}
              </div>
            </footer>
          </article>
        )}
      </div>
    </div>
  );
}
