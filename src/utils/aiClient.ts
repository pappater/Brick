import type {
  AiAcademyPlanPayload,
  AiChapterBlueprint,
  GeneratedAcademyPlan,
  PersonalizedChapter,
  StoreIntakeProfile,
  TrainingChapter,
} from '../types';

const AI_PLAN_CACHE_PREFIX = 'kadaigrowth_ai_plan_v1_';
const AI_CHAPTER_CACHE_PREFIX = 'kadaigrowth_ai_ch_v1_';

export function getProfileFingerprint(profile: StoreIntakeProfile): string {
  const keyObj = {
    storeName: profile.storeName,
    storeType: profile.storeType,
    maturityLevel: profile.maturityLevel,
    stateRegion: profile.stateRegion || 'Tamil Nadu',
    districtTier: profile.districtTier,
    localityName: profile.localityName,
    catchment: profile.catchment,
    customerSegments: profile.customerSegments,
    peakRush: profile.peakRush,
    competition: profile.competition,
    storeArea: profile.storeArea,
    dailyBills: profile.dailyBills,
    avgBillValue: profile.avgBillValue,
    billingTech: profile.billingTech,
    categories: profile.categories,
    headaches: profile.headaches,
    teamSize: profile.teamSize,
    staffExperience: profile.staffExperience,
    staffGaps: profile.staffGaps,
    dailyLearningTime: profile.dailyLearningTime,
    registrations: profile.registrations,
    moneyWorries: profile.moneyWorries,
    offerWillingness: profile.offerWillingness,
    digitalAssets: profile.digitalAssets,
    topGoals: profile.topGoals,
    languageTone: profile.languageTone,
    deliveryPace: profile.deliveryPace,
  };
  const str = JSON.stringify(keyObj);
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

export function loadCachedAiPlan(
  bootcampId: string,
  fingerprint: string
): AiAcademyPlanPayload | null {
  try {
    const raw = localStorage.getItem(`${AI_PLAN_CACHE_PREFIX}${bootcampId}_${fingerprint}`);
    if (!raw) return null;
    return JSON.parse(raw) as AiAcademyPlanPayload;
  } catch {
    return null;
  }
}

export function saveCachedAiPlan(
  bootcampId: string,
  fingerprint: string,
  plan: AiAcademyPlanPayload
): void {
  try {
    localStorage.setItem(
      `${AI_PLAN_CACHE_PREFIX}${bootcampId}_${fingerprint}`,
      JSON.stringify(plan)
    );
  } catch {
    // ignore storage quota errors
  }
}

export function loadAllCachedAiChapters(
  bootcampId: string,
  fingerprint: string
): Record<string, Partial<TrainingChapter>> {
  try {
    const raw = localStorage.getItem(`${AI_CHAPTER_CACHE_PREFIX}${bootcampId}_${fingerprint}`);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, Partial<TrainingChapter>>;
  } catch {
    return {};
  }
}

export function saveCachedAiChapter(
  bootcampId: string,
  fingerprint: string,
  chapterId: string,
  chapterData: Partial<TrainingChapter>
): Record<string, Partial<TrainingChapter>> {
  const existing = loadAllCachedAiChapters(bootcampId, fingerprint);
  const next = { ...existing, [chapterId]: chapterData };
  try {
    localStorage.setItem(
      `${AI_CHAPTER_CACHE_PREFIX}${bootcampId}_${fingerprint}`,
      JSON.stringify(next)
    );
  } catch {
    // ignore storage quota errors
  }
  return next;
}

export async function fetchAiAcademyPlan(
  profile: StoreIntakeProfile
): Promise<AiAcademyPlanPayload> {
  const res = await fetch('/api/ai/academy-plan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profile }),
  });

  if (res.status === 404 || res.status === 405) {
    throw new Error(
      'AI Custom Mode requires the live server API, which is not active on static hosting (such as GitHub Pages). Switch to Built-in Library in Reader Options.'
    );
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Failed to generate AI plan (HTTP ${res.status})`);
  }
  return data as AiAcademyPlanPayload;
}

export async function fetchAiChapterDetail(
  profile: StoreIntakeProfile,
  blueprint: AiChapterBlueprint
): Promise<Partial<TrainingChapter>> {
  const res = await fetch('/api/ai/chapter', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profile, blueprint }),
  });

  if (res.status === 404 || res.status === 405) {
    throw new Error(
      'AI Custom Mode requires the live server API, which is not active on static hosting (such as GitHub Pages). Switch to Built-in Library in Reader Options.'
    );
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Failed to generate AI chapter (HTTP ${res.status})`);
  }
  return data as Partial<TrainingChapter>;
}

export function buildPlanFromAiPayload(
  profile: StoreIntakeProfile,
  payload: AiAcademyPlanPayload,
  cachedChapters: Record<string, Partial<TrainingChapter>>
): GeneratedAcademyPlan {
  const chapters: PersonalizedChapter[] = payload.chapterBlueprints.map((bp) => {
    const detail = cachedChapters[bp.id];
    const hasDetail = Boolean(detail && detail.overviewParagraphs && detail.overviewParagraphs.length > 0);
    return {
      id: bp.id,
      chapterNumber: bp.chapterNumber,
      pillar: bp.pillar,
      title: bp.title,
      subtitle: bp.subtitle,
      readMinutes: bp.readMinutes || 6,
      targetStoreTypes: [profile.storeType],
      overviewParagraphs: detail?.overviewParagraphs || [],
      workedExample: detail?.workedExample,
      howToSteps: detail?.howToSteps || [],
      dosAndDonts: detail?.dosAndDonts || [],
      referenceTitle: detail?.referenceTitle || 'Store Benchmarks',
      referenceRows: detail?.referenceRows || [],
      edgeCases: detail?.edgeCases,
      glossaryTerms: detail?.glossaryTerms && detail.glossaryTerms.length > 0 ? detail.glossaryTerms : undefined,
      scripts: detail?.scripts || { english: '', tanglish: '', tamil: '' },
      youtubeTopics: detail?.youtubeTopics || [],
      liveActionSteps:
        detail?.liveActionSteps && detail.liveActionSteps.length > 0
          ? detail.liveActionSteps
          : bp.liveActionSteps,
      matchRules: {},
      score: bp.isTopMatch ? 95 : 50,
      isTopMatch: bp.isTopMatch,
      whyRecommended: bp.whyRecommended,
      aiGenerated: true,
      aiLoaded: hasDetail,
    };
  });

  // Order priority chapters first for Live Execution scheduling
  const prioritizedForLive = [...chapters].sort((a, b) => {
    if (a.isTopMatch !== b.isTopMatch) return a.isTopMatch ? -1 : 1;
    return Number(a.chapterNumber) - Number(b.chapterNumber);
  });

  const paceDayMap = {
    '1-day': 1,
    '5-day': 5,
    '14-day': 7,
    '30-day': 10,
  } as const;

  const dayCount = paceDayMap[profile.deliveryPace];
  const chaptersPerDay =
    profile.deliveryPace === '1-day'
      ? Math.min(8, prioritizedForLive.length)
      : profile.dailyLearningTime.includes('15 min')
        ? 1
        : 2;

  const selectedLive = prioritizedForLive.slice(
    0,
    Math.min(prioritizedForLive.length, dayCount * chaptersPerDay)
  );

  const liveDays: GeneratedAcademyPlan['liveDays'] = [];
  for (let d = 0; d < dayCount; d++) {
    const slice = selectedLive.slice(d * chaptersPerDay, (d + 1) * chaptersPerDay);
    if (slice.length === 0) break;

    let dayTitle = `Session ${d + 1} · ${slice[0].pillar}`;
    if (profile.deliveryPace === '1-day') {
      dayTitle = '1-Day AI Intensive Store Reset';
    } else if (profile.deliveryPace === '5-day') {
      dayTitle = `Day ${d + 1} · ${slice[0].pillar}`;
    } else if (profile.deliveryPace === '14-day') {
      dayTitle = `Days ${d * 2 + 1}–${d * 2 + 2} · ${slice[0].pillar}`;
    } else {
      dayTitle = `Days ${d * 3 + 1}–${d * 3 + 3} · ${slice[0].pillar}`;
    }

    liveDays.push({
      dayNumber: d + 1,
      dayTitle,
      chapters: slice,
    });
  }

  const totalLiveSteps = liveDays.reduce(
    (sum, day) =>
      sum + day.chapters.reduce((cSum, ch) => cSum + ch.liveActionSteps.length, 0),
    0
  );

  return {
    profile,
    headlineSummary: payload.headlineSummary,
    localityBrief: payload.localityBrief,
    whatsappTimingRule: payload.whatsappTimingRule,
    complianceReminders: payload.complianceReminders,
    chapters,
    liveDays,
    customPromos: payload.customPromos,
    totalLiveSteps,
    isAiGenerated: true,
  };
}
