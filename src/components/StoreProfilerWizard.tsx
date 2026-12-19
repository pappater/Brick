import { useState } from 'react';
import {
  BILLING_TECH_OPTIONS,
  CATCHMENT_TYPES,
  COMPETITION_TYPES,
  CUSTOMER_SEGMENTS,
  DAILY_LEARNING_TIMES,
  DEFAULT_INTAKE_PROFILE,
  DIGITAL_ASSETS,
  DISTRICT_TIERS_BY_STATE,
  MATURITY_OPTIONS,
  MONEY_WORRIES,
  OFFER_WILLINGNESS_OPTIONS,
  OPERATIONAL_HEADACHES,
  PEAK_RUSH_WINDOWS,
  PRODUCT_CATEGORIES,
  REGISTRATION_STATUSES,
  STAFF_EXPERIENCE_LEVELS,
  STAFF_GAPS,
  STATE_REGION_OPTIONS,
  STORE_AREAS,
  TEAM_SIZES,
  TOP_90_DAY_GOALS,
} from '../data/tnBootcampRepo';
import type {
  BrickSetupGrowthItem,
  ContentSourceMode,
  DeliveryPace,
  LanguageTone,
  StateRegion,
  StoreIntakeProfile,
  StoreType,
} from '../types';

interface StoreProfilerWizardProps {
  initialProfile?: StoreIntakeProfile;
  editingBootcampId?: string | null;
  saving?: boolean;
  contentMode: ContentSourceMode;
  onChangeContentMode: (mode: ContentSourceMode) => void;
  setupGrowth?: BrickSetupGrowthItem[];
  hasExistingStore: boolean;
  studiedChapters: number;
  totalChapters: number;
  allTrainingDone: boolean;
  onOpenTraining: () => void;
  onOpenExecution: () => void;
  onGenerate: (profile: StoreIntakeProfile, editingId?: string | null) => Promise<void>;
}

const STEP_LABELS = [
  '01 Store',
  '02 State',
  '03 Operations',
  '04 Staff',
  '05 Tax',
  '06 Pace',
];

function toggleMulti(list: string[], value: string, maxItems?: number): string[] {
  if (list.includes(value)) {
    return list.filter((item) => item !== value);
  }
  if (maxItems && list.length >= maxItems) {
    return [...list.slice(1), value];
  }
  return [...list, value];
}

export function StoreProfilerWizard({
  initialProfile,
  editingBootcampId,
  saving = false,
  contentMode,
  onChangeContentMode,
  setupGrowth = [],
  hasExistingStore,
  studiedChapters,
  totalChapters,
  allTrainingDone,
  onOpenTraining,
  onOpenExecution,
  onGenerate,
}: StoreProfilerWizardProps) {
  const [step, setStep] = useState(0);
  const [showAdvancedOption, setShowAdvancedOption] = useState(false);
  const [profile, setProfile] = useState<StoreIntakeProfile>(() => ({
    ...DEFAULT_INTAKE_PROFILE,
    ...initialProfile,
    stateRegion: initialProfile?.stateRegion || DEFAULT_INTAKE_PROFILE.stateRegion,
  }));

  const mergeGrowth = (base: string[], field: BrickSetupGrowthItem['field']) => {
    const extras = setupGrowth
      .filter((item) => item.field === field)
      .map((item) => item.optionLabel);
    return Array.from(new Set([...base, ...extras]));
  };

  const competitionOptions = mergeGrowth(COMPETITION_TYPES, 'competition');
  const headacheOptions = mergeGrowth(OPERATIONAL_HEADACHES, 'headaches');
  const digitalAssetOptions = mergeGrowth(DIGITAL_ASSETS, 'digitalAssets');
  const topGoalOptions = mergeGrowth(TOP_90_DAY_GOALS, 'topGoals');

  const activeState: StateRegion = profile.stateRegion || 'Tamil Nadu';
  const activeStateMeta =
    STATE_REGION_OPTIONS.find((s) => s.id === activeState) || STATE_REGION_OPTIONS[0];
  const districtOptions = DISTRICT_TIERS_BY_STATE[activeState];

  const handleStoreTypeChange = (type: StoreType) => {
    const firstMaturity = MATURITY_OPTIONS[type][0].label;
    setProfile((prev) => ({
      ...prev,
      storeType: type,
      maturityLevel: firstMaturity,
    }));
  };

  const handleStateChange = (nextState: StateRegion) => {
    const firstTier = DISTRICT_TIERS_BY_STATE[nextState][0].label;
    setProfile((prev) => ({
      ...prev,
      stateRegion: nextState,
      districtTier: firstTier,
    }));
  };

  const estimatedDailySales = profile.dailyBills * profile.avgBillValue;

  const townPlaceholder =
    activeState === 'Kerala'
      ? 'Exact town or junction (e.g., Edappally, Palayam, Thrissur)'
      : activeState === 'Andhra Pradesh'
        ? 'Exact town or locality (e.g., MVP Colony, Benz Circle, Guntur)'
        : 'Exact town or locality (e.g., Velachery, RS Puram, Chengalpattu)';

  const scrollToForm = () => {
    const el = document.getElementById('profiler-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToStep = (nextStep: number) => {
    const clamped = Math.max(0, Math.min(STEP_LABELS.length - 1, nextStep));
    setStep(clamped);
    window.requestAnimationFrame(() => {
      scrollToForm();
    });
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Editorial Tacto-Inspired Hero (Zero Images, Pure Big Typography & Hairline Rule) */}
      <section className="space-y-14 sm:space-y-20">
        <div className="space-y-3">
          <h1 className="font-display text-[56px] sm:text-[92px] lg:text-[116px] font-normal tracking-[-0.045em] leading-[0.92] text-[#171717]">
            unlock
          </h1>
          <div className="border-t border-[#171717]/40 pt-3 sm:pt-4 space-y-2">
            <div className="text-xl sm:text-3xl font-normal tracking-tight text-[#171717]">
              Retail Clarity.
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-md">
              End-to-end training documentation for Provision Stores & Supermarkets.
              <br />
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                (TAMIL NADU · KERALA · ANDHRA PRADESH)
              </span>
            </p>
          </div>
        </div>

        {/* Asymmetric Two-Column Intro */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-4">
          <div className="md:col-span-4 text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-xs">
            Built so any owner or helper can study layout, rupee math, margins, GST, staff habits, and local growth calmly before touching a shelf.
          </div>
          <div className="md:col-span-6 md:col-start-6 text-base sm:text-lg text-[#171717] leading-[1.7] max-w-xl">
            Every chapter reads like a calm, oversized handbook tailored to your state and shop format. Once all chapters are marked studied, your live shop-floor execution checklist unlocks automatically.
          </div>
        </div>

        {/* Minimal Three-Column Arrow Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-2xl mx-auto pt-4">
          <button
            type="button"
            onClick={scrollToForm}
            className="text-left text-xl sm:text-2xl font-normal text-[#171717] hover:text-[#1E40AF] transition-colors cursor-pointer leading-snug"
          >
            ↘ Configure
            <br />
            Your Store
          </button>

          <button
            type="button"
            onClick={() => (hasExistingStore ? onOpenTraining() : scrollToForm())}
            className="text-left text-xl sm:text-2xl font-normal text-[#171717] hover:text-[#1E40AF] transition-colors cursor-pointer leading-snug"
          >
            ↘ Training
            <br />
            Manual ({hasExistingStore ? `${studiedChapters}/${totalChapters}` : '18'})
          </button>

          <button
            type="button"
            disabled={!allTrainingDone}
            onClick={() => {
              if (allTrainingDone) onOpenExecution();
            }}
            className={`text-left text-xl sm:text-2xl font-normal leading-snug ${
              allTrainingDone
                ? 'text-[#171717] hover:text-[#1E40AF] transition-colors cursor-pointer'
                : 'text-zinc-400 cursor-not-allowed'
            }`}
          >
            ↘ Live
            <br />
            Execution {allTrainingDone ? '' : '(Locked)'}
          </button>
        </div>
      </section>

      {/* Store Profiler Form — Pure Hairline Rows, Zero Card Chrome */}
      <section id="profiler-form" className="border-t border-[#171717]/25 pt-12 sm:pt-16 space-y-10 scroll-mt-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-[#171717]">
              Store Setup
            </h2>
            <p className="text-sm sm:text-base text-zinc-600">
              Pick what matches your shop. Skip optional details anytime.
            </p>
          </div>

          {/* Hidden Manual Options Toggle */}
          <button
            type="button"
            onClick={() => setShowAdvancedOption((v) => !v)}
            className="self-start sm:self-auto font-mono text-xs uppercase tracking-[0.12em] text-[#1E40AF] hover:underline cursor-pointer"
          >
            {showAdvancedOption ? '− Hide Manual Options' : '+ Show Manual Options'}
          </button>
        </div>

        {/* Hidden Until Manually Expanded */}
        {showAdvancedOption && (
          <div className="border-t border-b border-[#171717]/20 py-6 space-y-4">
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Content Engine Mode (Manual Selection)
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() => onChangeContentMode('library')}
                className={`flex-1 text-left p-5 border transition-colors cursor-pointer ${
                  contentMode === 'library'
                    ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                    : 'border-[#171717]/25 hover:border-[#171717]'
                }`}
              >
                <div className="text-lg font-medium">Built-in Retail Library</div>
                <p className={`text-sm mt-1 ${contentMode === 'library' ? 'text-zinc-300' : 'text-zinc-600'}`}>
                  Instant 18-chapter handbook matched to {activeState}.
                </p>
              </button>
              <button
                type="button"
                onClick={() => onChangeContentMode('ai')}
                className={`flex-1 text-left p-5 border transition-colors cursor-pointer ${
                  contentMode === 'ai'
                    ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                    : 'border-[#171717]/25 hover:border-[#171717]'
                }`}
              >
                <div className="text-lg font-medium">AI Custom Mode</div>
                <p className={`text-sm mt-1 ${contentMode === 'ai' ? 'text-zinc-300' : 'text-zinc-600'}`}>
                  Authors every chapter, worked math, and {activeState} scripts uniquely from your inputs.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* Quiet Editorial Step Strip */}
        <nav
          aria-label="Profiler steps"
          className="flex items-center gap-5 sm:gap-8 overflow-x-auto border-b border-[#171717]/20 pb-3"
        >
          {STEP_LABELS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => goToStep(idx)}
              className={`font-mono text-xs sm:text-sm whitespace-nowrap shrink-0 pb-1 transition-colors cursor-pointer border-b-2 ${
                step === idx
                  ? 'border-[#171717] text-[#171717] font-medium'
                  : 'border-transparent text-zinc-500 hover:text-[#171717]'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* STEP 1: Store Identity & Maturity Level */}
        {step === 0 && (
          <div className="space-y-12 max-w-4xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label htmlFor="store-name" className="block font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Store Name (optional)
                </label>
                <input
                  id="store-name"
                  type="text"
                  value={profile.storeName}
                  onChange={(e) => setProfile((p) => ({ ...p, storeName: e.target.value }))}
                  placeholder="Enter your store name"
                  className="w-full py-2.5 text-lg sm:text-xl bg-transparent border-b border-[#171717]/30 focus:outline-none focus:border-[#171717]"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="owner-name" className="block font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Owner / Contact Name (optional)
                </label>
                <input
                  id="owner-name"
                  type="text"
                  value={profile.ownerName}
                  onChange={(e) => setProfile((p) => ({ ...p, ownerName: e.target.value }))}
                  placeholder="Enter owner or manager name"
                  className="w-full py-2.5 text-lg sm:text-xl bg-transparent border-b border-[#171717]/30 focus:outline-none focus:border-[#171717]"
                />
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">1. Choose Store Format</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleStoreTypeChange('maligai')}
                  className={`text-left p-6 border transition-colors cursor-pointer space-y-2 ${
                    profile.storeType === 'maligai'
                      ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                      : 'border-[#171717]/25 hover:border-[#171717]'
                  }`}
                >
                  <div className="font-display text-2xl font-normal">
                    Provision Store (Maligai / Kirana)
                  </div>
                  <p className={`text-sm sm:text-base ${profile.storeType === 'maligai' ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    Counter-service store where staff pick, weigh, and pack items.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleStoreTypeChange('supermarket')}
                  className={`text-left p-6 border transition-colors cursor-pointer space-y-2 ${
                    profile.storeType === 'supermarket'
                      ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                      : 'border-[#171717]/25 hover:border-[#171717]'
                  }`}
                >
                  <div className="font-display text-2xl font-normal">
                    Supermarket / Mini-Mart
                  </div>
                  <p className={`text-sm sm:text-base ${profile.storeType === 'supermarket' ? 'text-zinc-300' : 'text-zinc-600'}`}>
                    Self-service open aisles, POS checkout, multi-category retail.
                  </p>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">2. Exact Store Stage</p>
              <div className="divide-y divide-[#171717]/15 border-t border-b border-[#171717]/15">
                {MATURITY_OPTIONS[profile.storeType].map((opt) => {
                  const selected = profile.maturityLevel === opt.label;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, maturityLevel: opt.label }))}
                      className={`w-full text-left py-4 px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors cursor-pointer ${
                        selected ? 'bg-[#171717] text-[#ECECE6]' : 'hover:bg-black/5 text-[#171717]'
                      }`}
                    >
                      <span className="text-base sm:text-lg font-medium">{opt.label}</span>
                      <span className={`text-sm ${selected ? 'text-zinc-300' : 'text-zinc-600'}`}>
                        {opt.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: State & Locality */}
        {step === 1 && (
          <div className="space-y-12 max-w-4xl">
            <div className="space-y-4">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">
                1. Pick State / Region
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {STATE_REGION_OPTIONS.map((region) => {
                  const selected = activeState === region.id;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      onClick={() => handleStateChange(region.id)}
                      className={`text-left p-5 border transition-colors cursor-pointer space-y-2 ${
                        selected
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 hover:border-[#171717]'
                      }`}
                    >
                      <div className="font-display text-2xl font-normal">{region.label}</div>
                      <div className={`font-mono text-xs ${selected ? 'text-zinc-300' : 'text-zinc-500'}`}>
                        {region.localStoreTerm}
                      </div>
                      <p className={`text-sm ${selected ? 'text-zinc-300' : 'text-zinc-600'}`}>
                        {region.hint}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">
                2. City / Locality Tier ({activeState})
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {districtOptions.map((d) => {
                  const selected = profile.districtTier === d.label;
                  return (
                    <button
                      key={d.label}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, districtTier: d.label }))}
                      className={`text-left p-4 border transition-colors cursor-pointer space-y-1 ${
                        selected
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 hover:border-[#171717]'
                      }`}
                    >
                      <div className="text-base font-medium">{d.label}</div>
                      <div className={`text-sm ${selected ? 'text-zinc-300' : 'text-zinc-600'}`}>
                        {d.hint}
                      </div>
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                value={profile.localityName}
                onChange={(e) => setProfile((p) => ({ ...p, localityName: e.target.value }))}
                placeholder={townPlaceholder}
                className="w-full py-2.5 text-base sm:text-lg bg-transparent border-b border-[#171717]/30 focus:outline-none focus:border-[#171717]"
              />
            </div>

            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">3. Catchment Type</p>
              <div className="flex flex-wrap gap-2.5">
                {CATCHMENT_TYPES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setProfile((p) => ({ ...p, catchment: c }))}
                    className={`px-4 py-2.5 text-sm sm:text-base border transition-colors cursor-pointer ${
                      profile.catchment === c
                        ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                        : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">
                4. Customer Segments & Peak Hours
              </p>
              <div className="flex flex-wrap gap-2.5">
                {CUSTOMER_SEGMENTS.map((seg) => {
                  const active = profile.customerSegments.includes(seg);
                  return (
                    <button
                      key={seg}
                      type="button"
                      onClick={() =>
                        setProfile((p) => ({
                          ...p,
                          customerSegments: toggleMulti(p.customerSegments, seg),
                        }))
                      }
                      className={`px-4 py-2 text-sm sm:text-base border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {seg}
                    </button>
                  );
                })}
                {PEAK_RUSH_WINDOWS.map((w) => {
                  const active = profile.peakRush.includes(w);
                  return (
                    <button
                      key={w}
                      type="button"
                      onClick={() =>
                        setProfile((p) => ({ ...p, peakRush: toggleMulti(p.peakRush, w) }))
                      }
                      className={`px-4 py-2 text-sm sm:text-base border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {w}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">5. Nearby Competition</p>
              <div className="flex flex-wrap gap-2.5">
                {competitionOptions.map((comp) => {
                  const active = profile.competition.includes(comp);
                  return (
                    <button
                      key={comp}
                      type="button"
                      onClick={() =>
                        setProfile((p) => ({
                          ...p,
                          competition: toggleMulti(p.competition, comp),
                        }))
                      }
                      className={`px-4 py-2 text-sm sm:text-base border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {comp}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Operations & Inventory */}
        {step === 2 && (
          <div className="space-y-12 max-w-4xl">
            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">1. Store Floor Area</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {STORE_AREAS.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setProfile((p) => ({ ...p, storeArea: area }))}
                    className={`py-3 px-4 text-sm sm:text-base border transition-colors cursor-pointer ${
                      profile.storeArea === area
                        ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                        : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-b border-[#171717]/15 py-6">
              <div className="space-y-3">
                <div className="flex justify-between text-sm sm:text-base">
                  <label htmlFor="daily-bills" className="text-zinc-700">
                    Daily Bills / Footfall
                  </label>
                  <span className="font-mono font-medium tabular-nums">
                    {profile.dailyBills}/day
                  </span>
                </div>
                <input
                  id="daily-bills"
                  type="range"
                  min={20}
                  max={600}
                  step={10}
                  value={profile.dailyBills}
                  onChange={(e) => setProfile((p) => ({ ...p, dailyBills: Number(e.target.value) }))}
                  className="w-full accent-[#171717] cursor-pointer"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm sm:text-base">
                  <label htmlFor="avg-bill" className="text-zinc-700">
                    Avg. Bill Value
                  </label>
                  <span className="font-mono font-medium tabular-nums">
                    ₹{profile.avgBillValue} (~₹{estimatedDailySales.toLocaleString('en-IN')}/day)
                  </span>
                </div>
                <input
                  id="avg-bill"
                  type="range"
                  min={80}
                  max={2500}
                  step={20}
                  value={profile.avgBillValue}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, avgBillValue: Number(e.target.value) }))
                  }
                  className="w-full accent-[#171717] cursor-pointer"
                />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">2. Billing & Tech Setup</p>
              <div className="flex flex-wrap gap-2.5">
                {BILLING_TECH_OPTIONS.map((tech) => {
                  const active = profile.billingTech.includes(tech);
                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() =>
                        setProfile((p) => ({
                          ...p,
                          billingTech: toggleMulti(p.billingTech, tech),
                        }))
                      }
                      className={`px-4 py-2 text-sm sm:text-base border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {tech}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">3. Product Categories</p>
              <div className="flex flex-wrap gap-2.5">
                {PRODUCT_CATEGORIES.map((cat) => {
                  const active = profile.categories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() =>
                        setProfile((p) => ({
                          ...p,
                          categories: toggleMulti(p.categories, cat),
                        }))
                      }
                      className={`px-4 py-2 text-sm sm:text-base border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">4. Top Headaches</p>
              <div className="flex flex-wrap gap-2.5">
                {headacheOptions.map((h) => {
                  const active = profile.headaches.includes(h);
                  return (
                    <button
                      key={h}
                      type="button"
                      onClick={() =>
                        setProfile((p) => ({
                          ...p,
                          headaches: toggleMulti(p.headaches, h),
                        }))
                      }
                      className={`px-4 py-2 text-sm sm:text-base border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {h}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Staff & Time */}
        {step === 3 && (
          <div className="space-y-12 max-w-4xl">
            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">1. Team Size</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TEAM_SIZES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setProfile((p) => ({ ...p, teamSize: t }))}
                    className={`py-3 px-4 text-sm sm:text-base border transition-colors cursor-pointer ${
                      profile.teamSize === t
                        ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                        : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">
                2. Staff Experience Level
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {STAFF_EXPERIENCE_LEVELS.map((exp) => (
                  <button
                    key={exp}
                    type="button"
                    onClick={() => setProfile((p) => ({ ...p, staffExperience: exp }))}
                    className={`text-left p-4 text-base border transition-colors cursor-pointer ${
                      profile.staffExperience === exp
                        ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                        : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                    }`}
                  >
                    {exp}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">
                3. Biggest Staff / Sales Gaps
              </p>
              <div className="flex flex-wrap gap-2.5">
                {STAFF_GAPS.map((gap) => {
                  const active = profile.staffGaps.includes(gap);
                  return (
                    <button
                      key={gap}
                      type="button"
                      onClick={() =>
                        setProfile((p) => ({ ...p, staffGaps: toggleMulti(p.staffGaps, gap) }))
                      }
                      className={`px-4 py-2 text-sm sm:text-base border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {gap}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">
                4. Owner’s Available Reading Time
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {DAILY_LEARNING_TIMES.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setProfile((p) => ({ ...p, dailyLearningTime: time }))}
                    className={`py-3 px-4 text-sm sm:text-base border transition-colors cursor-pointer ${
                      profile.dailyLearningTime === time
                        ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                        : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Tax & Margin */}
        {step === 4 && (
          <div className="space-y-12 max-w-4xl">
            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">
                1. Current Registration Status
              </p>
              <div className="flex flex-wrap gap-2.5">
                {REGISTRATION_STATUSES.map((reg) => {
                  const active = profile.registrations.includes(reg);
                  return (
                    <button
                      key={reg}
                      type="button"
                      onClick={() =>
                        setProfile((p) => ({
                          ...p,
                          registrations: toggleMulti(p.registrations, reg),
                        }))
                      }
                      className={`px-4 py-2 text-sm sm:text-base border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {reg}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">
                2. Biggest Money / Margin Worries
              </p>
              <div className="flex flex-wrap gap-2.5">
                {MONEY_WORRIES.map((w) => {
                  const active = profile.moneyWorries.includes(w);
                  return (
                    <button
                      key={w}
                      type="button"
                      onClick={() =>
                        setProfile((p) => ({
                          ...p,
                          moneyWorries: toggleMulti(p.moneyWorries, w),
                        }))
                      }
                      className={`px-4 py-2 text-sm sm:text-base border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {w}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">
                3. Willingness to Run Offers
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OFFER_WILLINGNESS_OPTIONS.map((offer) => (
                  <button
                    key={offer}
                    type="button"
                    onClick={() => setProfile((p) => ({ ...p, offerWillingness: offer }))}
                    className={`text-left px-4 py-3 text-base border transition-colors cursor-pointer ${
                      profile.offerWillingness === offer
                        ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                        : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                    }`}
                  >
                    {offer}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 6: Digital, Goals & Pace */}
        {step === 5 && (
          <div className="space-y-12 max-w-4xl">
            <div className="space-y-3">
              <p className="text-lg sm:text-xl font-medium text-[#171717]">
                1. Active Digital Assets
              </p>
              <div className="flex flex-wrap gap-2.5">
                {digitalAssetOptions.map((asset) => {
                  const active = profile.digitalAssets.includes(asset);
                  return (
                    <button
                      key={asset}
                      type="button"
                      onClick={() =>
                        setProfile((p) => ({
                          ...p,
                          digitalAssets: toggleMulti(p.digitalAssets, asset),
                        }))
                      }
                      className={`px-4 py-2 text-sm sm:text-base border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {asset}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-lg sm:text-xl font-medium text-[#171717]">
                  2. Top 3 Goals for Next 90 Days
                </p>
                <span className="font-mono text-sm text-zinc-600 tabular-nums">
                  {profile.topGoals.length} / 3
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {topGoalOptions.map((goal) => {
                  const active = profile.topGoals.includes(goal);
                  return (
                    <button
                      key={goal}
                      type="button"
                      onClick={() =>
                        setProfile((p) => ({
                          ...p,
                          topGoals: toggleMulti(p.topGoals, goal, 3),
                        }))
                      }
                      className={`px-4 py-2 text-sm sm:text-base border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {goal}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-3">
                <p className="text-lg sm:text-xl font-medium text-[#171717]">
                  3. Script Language ({activeState})
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: 'english', label: 'English' },
                      {
                        id: 'tanglish',
                        label: activeStateMeta.mixLanguageLabel.split(' ')[0],
                      },
                      { id: 'tamil', label: activeStateMeta.languageLabel },
                    ] as { id: LanguageTone; label: string }[]
                  ).map((lang) => (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, languageTone: lang.id }))}
                      className={`py-3 px-2 text-sm sm:text-base border transition-colors cursor-pointer ${
                        profile.languageTone === lang.id
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-lg sm:text-xl font-medium text-[#171717]">4. Execution Pace</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      { id: '1-day', label: '1-Day Crash' },
                      { id: '5-day', label: '5-Day Plan' },
                      { id: '14-day', label: '14-Day Plan' },
                      { id: '30-day', label: '30-Day Plan' },
                    ] as { id: DeliveryPace; label: string }[]
                  ).map((pace) => (
                    <button
                      key={pace.id}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, deliveryPace: pace.id }))}
                      className={`py-3 px-3 text-sm sm:text-base border transition-colors cursor-pointer ${
                        profile.deliveryPace === pace.id
                          ? 'border-[#171717] bg-[#171717] text-[#ECECE6]'
                          : 'border-[#171717]/25 text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {pace.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Minimal Footer Actions */}
        <div className="pt-8 border-t border-[#171717]/25 flex flex-wrap items-center justify-between gap-6 max-w-4xl">
          <div className="flex flex-wrap items-center gap-6">
            {step > 0 && (
              <button
                type="button"
                onClick={() => goToStep(step - 1)}
                className="text-base sm:text-lg text-zinc-600 hover:text-[#171717] cursor-pointer"
              >
                ← Back
              </button>
            )}
            {step < 5 && (
              <button
                type="button"
                disabled={saving}
                onClick={() => onGenerate(profile, editingBootcampId)}
                className="text-base sm:text-lg text-[#1E40AF] hover:underline cursor-pointer"
              >
                Skip & open manual ↘
              </button>
            )}
          </div>

          {step < 5 ? (
            <button
              type="button"
              onClick={() => goToStep(step + 1)}
              className="px-7 py-3.5 text-base sm:text-lg font-medium bg-[#171717] text-[#ECECE6] hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              Next Step →
            </button>
          ) : (
            <button
              type="button"
              disabled={saving}
              onClick={() => onGenerate(profile, editingBootcampId)}
              className="px-7 py-3.5 text-base sm:text-lg font-medium bg-[#171717] text-[#ECECE6] hover:bg-zinc-800 disabled:opacity-50 transition-colors cursor-pointer"
            >
              {saving ? 'Preparing Manual...' : 'Open Training Manual ↘'}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
