import { useMemo, useState } from 'react';
import { Check, CheckSquare, Copy, RefreshCw, Square } from 'lucide-react';
import { STATE_REGION_OPTIONS } from '../data/tnBootcampRepo';
import type {
  ClientBootcampRecord,
  ContentSourceMode,
  GeneratedAcademyPlan,
  LanguageTone,
  LearningProgressRecord,
  PortalTab,
  StateRegion,
} from '../types';

interface LiveExecutionViewProps {
  bootcamp: ClientBootcampRecord | null;
  plan: GeneratedAcademyPlan | null;
  contentMode: ContentSourceMode;
  onChangeContentMode: (mode: ContentSourceMode) => void;
  aiPlanLoading: boolean;
  aiPlanError: string | null;
  onRegenerateAiPlan: () => void;
  allTrainingDone: boolean;
  studiedChapters: number;
  totalChapters: number;
  learningProgress: Record<string, LearningProgressRecord>;
  onToggleStep: (bootcampId: string, stepId: string) => Promise<void>;
  onEditInputs: () => void;
  onNavigate: (tab: PortalTab) => void;
  onReviewChapter?: (chapterId: string) => void;
}

export function LiveExecutionView({
  bootcamp,
  plan,
  contentMode,
  onChangeContentMode,
  aiPlanLoading,
  aiPlanError,
  onRegenerateAiPlan,
  allTrainingDone,
  studiedChapters,
  totalChapters,
  learningProgress,
  onToggleStep,
  onEditInputs,
  onNavigate,
  onReviewChapter,
}: LiveExecutionViewProps) {
  const [selectedDay, setSelectedDay] = useState<number | 'all'>(1);
  const [promoLang, setPromoLang] = useState<LanguageTone | null>(null);
  const [copiedPromoId, setCopiedPromoId] = useState<string | null>(null);
  const [showStrategyDrawer, setShowStrategyDrawer] = useState(false);

  const completedSet = useMemo(
    () => new Set(bootcamp?.completedStepIds || []),
    [bootcamp?.completedStepIds]
  );

  if (!bootcamp) {
    return (
      <section className="max-w-2xl py-12 space-y-6">
        <h1 className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-[#171717]">
          Configure your store first.
        </h1>
        <p className="text-xl text-zinc-700 leading-relaxed">
          Finish Store Setup and complete all training chapters to unlock live shop-floor execution.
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

  if (contentMode === 'ai' && aiPlanLoading && !plan) {
    return (
      <section className="py-12 space-y-4">
        <div className="flex items-center gap-3 text-lg font-medium">
          <RefreshCw className="w-5 h-5 animate-spin" />
          Building your live shop-floor checklist with AI...
        </div>
      </section>
    );
  }

  if (contentMode === 'ai' && aiPlanError && !plan) {
    return (
      <section className="py-10 space-y-4 border-t border-b border-red-400">
        <h3 className="text-xl font-medium text-red-700">AI Live Plan Unavailable</h3>
        <p className="text-base">{aiPlanError}</p>
        <div className="flex gap-5">
          <button type="button" onClick={onRegenerateAiPlan} className="underline cursor-pointer">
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
    );
  }

  if (!plan) return null;

  // Strict Phase 1 Gate: Live Execution stays locked until every chapter is marked studied
  if (!allTrainingDone) {
    const nextUnread = plan.chapters.find((ch) => !learningProgress[ch.id]?.completed);
    return (
      <section className="max-w-3xl mx-auto py-10 space-y-8">
        <div className="space-y-4">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
            PHASE 2 LOCKED · {studiedChapters} OF {totalChapters} CHAPTERS COMPLETED
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-normal tracking-[-0.04em] leading-[1.02] text-[#171717]">
            Finish training first.
          </h1>
          <div className="border-t border-[#171717]/35 pt-6 space-y-4">
            <p className="text-xl sm:text-2xl text-zinc-800 leading-[1.75]">
              Live Execution checklists and store campaigns unlock automatically once all {totalChapters} chapters in your manual are studied.
            </p>
            {nextUnread && (
              <p className="text-base font-mono text-zinc-600">
                Next unread: Chapter {nextUnread.chapterNumber} — {nextUnread.title}
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            nextUnread && onReviewChapter
              ? onReviewChapter(nextUnread.id)
              : onNavigate('training')
          }
          className="px-7 py-4 text-lg font-medium bg-[#171717] text-[#ECECE6] hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          ↘ Continue Training {nextUnread ? `(Ch. ${nextUnread.chapterNumber})` : ''}
        </button>
      </section>
    );
  }

  const activeState: StateRegion =
    plan.profile.stateRegion || bootcamp.stateRegion || 'Tamil Nadu';
  const stateMeta =
    STATE_REGION_OPTIONS.find((s) => s.id === activeState) || STATE_REGION_OPTIONS[0];
  const mixShortLabel = stateMeta.mixLanguageLabel.split(' ')[0];

  const allLiveStepIds = plan.liveDays.flatMap((day) =>
    day.chapters.flatMap((ch) =>
      ch.liveActionSteps.map((_, idx) => `${ch.id}__live_${idx}`)
    )
  );
  const completedCount = allLiveStepIds.filter((id) => completedSet.has(id)).length;
  const pct =
    plan.totalLiveSteps > 0
      ? Math.round((completedCount / plan.totalLiveSteps) * 100)
      : 0;

  const visibleDays =
    selectedDay === 'all'
      ? plan.liveDays
      : plan.liveDays.filter((d) => d.dayNumber === selectedDay);

  const activePromoTone: LanguageTone = promoLang || plan.profile.languageTone;

  const handleCopyPromo = async (promoId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPromoId(promoId);
      window.setTimeout(() => setCopiedPromoId(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="max-w-[74ch] mx-auto space-y-14">
      {/* Minimal Editorial Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
          <span>
            PHASE 2 · LIVE EXECUTION · {activeState}
          </span>
          <span className="tabular-nums text-[#171717]">
            {completedCount}/{plan.totalLiveSteps} ACTIONS ({pct}%)
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-normal tracking-[-0.04em] leading-[1.02] text-[#171717]">
          {plan.profile.storeName}
        </h1>

        <div className="border-t border-[#171717]/35 pt-4 space-y-4">
          <p className="text-xl sm:text-2xl text-zinc-700 leading-[1.7]">{plan.headlineSummary}</p>
          {plan.paceScheduleSummary && (
            <p className="font-mono text-xs sm:text-sm text-zinc-600 leading-relaxed">
              {plan.paceScheduleSummary}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono uppercase tracking-[0.12em]">
            <button
              type="button"
              onClick={() => setShowStrategyDrawer((v) => !v)}
              className="text-[#1E40AF] hover:underline cursor-pointer"
            >
              {showStrategyDrawer
                ? '− Hide Locality & Compliance Brief'
                : '+ Show Locality & Compliance Brief'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('training')}
              className="text-zinc-600 hover:underline cursor-pointer"
            >
              ← Back to Training
            </button>
            <button
              type="button"
              onClick={onEditInputs}
              className="text-zinc-600 hover:underline cursor-pointer"
            >
              Edit Store Inputs
            </button>
          </div>
        </div>
      </header>

      {/* Hidden Until Manually Selected: Locality Strategy & Compliance Brief */}
      {showStrategyDrawer && (
        <section className="border-t border-b border-[#171717]/20 py-8 space-y-8">
          <div className="space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
              {activeState} Locality Strategy
            </h2>
            <p className="text-lg sm:text-xl text-[#171717] leading-[1.75]">{plan.localityBrief}</p>
          </div>

          <div className="space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
              WhatsApp Broadcast Timing
            </h2>
            <p className="text-lg sm:text-xl text-[#171717] leading-[1.75]">
              {plan.whatsappTimingRule}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-500">
              {activeState} Registration & Tax Watchlist
            </h2>
            <ul className="space-y-2.5 text-lg text-[#171717] leading-relaxed list-disc pl-5">
              {plan.complianceReminders.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Paced Shop-Floor Actions (Ruled Editorial Rows) */}
      <section className="space-y-8">
        <div className="space-y-4 border-b border-[#171717]/25 pb-4">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#171717]">
              Shop-Floor Action Plan
            </h2>
            <span className="font-mono text-xs text-zinc-600 tabular-nums">
              {plan.liveDays.length} {plan.liveDays.length === 1 ? 'Day' : 'Days'} Scheduled
            </span>
          </div>

          {plan.liveDays.length > 10 && (
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-600">
              <span className="uppercase text-zinc-500">Jump:</span>
              {[1, 8, 15, 22, 29]
                .filter((start) => start <= plan.liveDays.length)
                .map((start, idx) => (
                  <button
                    key={start}
                    type="button"
                    onClick={() => setSelectedDay(start)}
                    className="hover:underline text-[#1E40AF] cursor-pointer whitespace-nowrap"
                  >
                    Week {idx + 1} (D{start})
                  </button>
                ))}
            </div>
          )}

          <div className="flex items-center gap-3.5 overflow-x-auto pb-1 font-mono text-xs sm:text-sm">
            <button
              type="button"
              onClick={() => setSelectedDay('all')}
              className={`pb-0.5 border-b cursor-pointer whitespace-nowrap ${
                selectedDay === 'all'
                  ? 'border-[#171717] text-[#171717] font-semibold'
                  : 'border-transparent text-zinc-500 hover:text-[#171717]'
              }`}
            >
              All ({plan.liveDays.length})
            </button>
            {plan.liveDays.map((day) => (
              <button
                key={day.dayNumber}
                type="button"
                onClick={() => setSelectedDay(day.dayNumber)}
                className={`pb-0.5 border-b cursor-pointer whitespace-nowrap tabular-nums ${
                  selectedDay === day.dayNumber
                    ? 'border-[#171717] text-[#171717] font-semibold'
                    : 'border-transparent text-zinc-500 hover:text-[#171717]'
                }`}
              >
                D{day.dayNumber}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-12">
          {visibleDays.map((day) => (
            <div key={day.dayNumber} className="space-y-6">
              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-normal text-[#171717]">
                    {day.dayTitle}
                  </h3>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {day.chapters.length} topic{day.chapters.length > 1 ? 's' : ''}
                  </span>
                </div>
                {day.focusNote && (
                  <p className="font-mono text-xs sm:text-sm text-zinc-600">{day.focusNote}</p>
                )}
              </div>

              <div className="divide-y divide-[#171717]/15 border-t border-b border-[#171717]/15">
                {day.chapters.map((ch) => (
                  <div key={ch.id} className="py-7 space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <div className="space-y-1">
                        <div className="font-mono text-xs text-zinc-500">
                          CH. {ch.chapterNumber} · {ch.pillar}
                        </div>
                        <h4 className="text-xl sm:text-2xl font-medium text-[#171717]">
                          {ch.title}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onReviewChapter ? onReviewChapter(ch.id) : onNavigate('training')
                        }
                        className="text-sm font-mono text-[#1E40AF] hover:underline self-start sm:self-baseline shrink-0 cursor-pointer"
                      >
                        ↘ Review Chapter
                      </button>
                    </div>

                    <div className="space-y-3">
                      {ch.liveActionSteps.map((actionText, idx) => {
                        const stepId = `${ch.id}__live_${idx}`;
                        const checked = completedSet.has(stepId);
                        return (
                          <button
                            key={stepId}
                            type="button"
                            onClick={() => onToggleStep(bootcamp.id, stepId)}
                            className={`w-full text-left flex items-start gap-4 py-2 transition-opacity cursor-pointer ${
                              checked ? 'opacity-55' : 'hover:opacity-80'
                            }`}
                          >
                            {checked ? (
                              <CheckSquare className="w-6 h-6 text-[#171717] shrink-0 mt-1" />
                            ) : (
                              <Square className="w-6 h-6 text-zinc-500 shrink-0 mt-1" />
                            )}
                            <span
                              className={`text-lg sm:text-xl leading-[1.65] ${
                                checked ? 'line-through text-zinc-500' : 'text-[#171717]'
                              }`}
                            >
                              {actionText}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Regional Festival & Salary-Week Promos (News-Style Ruled List) */}
      <section className="space-y-6 border-t border-[#171717]/25 pt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-normal text-[#171717]">
            {activeState} Seasonal & Salary Promos
          </h2>

          <div className="flex items-center gap-4 text-xs font-mono">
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
                onClick={() => setPromoLang(lang.id)}
                className={`pb-0.5 border-b cursor-pointer ${
                  activePromoTone === lang.id
                    ? 'border-[#171717] text-[#171717] font-semibold'
                    : 'border-transparent text-zinc-500'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#171717]/15 border-t border-b border-[#171717]/15">
          {plan.customPromos.map((promo) => {
            const hookText = promo.whatsappHook[activePromoTone];
            const isCopied = copiedPromoId === promo.id;
            return (
              <div key={promo.id} className="py-7 space-y-3">
                <div className="font-mono text-xs text-zinc-500">
                  {promo.occasion} · {promo.timingHint}
                </div>
                <h3 className="text-xl sm:text-2xl font-medium text-[#171717]">
                  {promo.bundleName}
                </h3>
                <p className="text-base sm:text-lg text-zinc-600">{promo.offerMechanic}</p>
                <p className="text-lg sm:text-xl text-[#171717] leading-[1.7] italic pt-1">
                  “{hookText}”
                </p>
                <button
                  type="button"
                  onClick={() => handleCopyPromo(promo.id, hookText)}
                  className="inline-flex items-center gap-2 text-sm font-mono text-[#1E40AF] hover:underline cursor-pointer pt-1"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied Hook
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy WhatsApp Hook
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
