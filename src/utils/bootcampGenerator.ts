import { REGIONAL_FESTIVAL_PROMOS, STATE_REGION_OPTIONS } from '../data/tnBootcampRepo';
import { TN_RETAIL_CHAPTERS } from '../data/tnRetailLibrary';
import type {
  FestivalPromoIdea,
  GeneratedAcademyPlan,
  PersonalizedChapter,
  StateRegion,
  StoreIntakeProfile,
} from '../types';

export interface StoreEconomicsSnapshot {
  dailyBills: number;
  avgBillValue: number;
  dailySales: number;
  monthlySales: number;
  safeRentCeiling: number;
  payrollCeiling: number;
  estGrossProfit: number;
  estNetTakeHome: number;
  liftedBillTarget: number;
}

export function computeStoreEconomics(
  profile: StoreIntakeProfile
): StoreEconomicsSnapshot {
  const dailyBills = Math.max(1, Number(profile.dailyBills) || 100);
  const avgBillValue = Math.max(10, Number(profile.avgBillValue) || 250);
  const dailySales = dailyBills * avgBillValue;
  const monthlySales = dailySales * 30;
  const grossMarginRate = profile.storeType === 'supermarket' ? 0.17 : 0.155;
  return {
    dailyBills,
    avgBillValue,
    dailySales,
    monthlySales,
    safeRentCeiling: Math.round(monthlySales * 0.04),
    payrollCeiling: Math.round(monthlySales * 0.045),
    estGrossProfit: Math.round(monthlySales * grossMarginRate),
    estNetTakeHome: Math.round(monthlySales * 0.065),
    liftedBillTarget: Math.round(avgBillValue * 1.15),
  };
}

function getSafeState(profile: StoreIntakeProfile): StateRegion {
  return profile.stateRegion || 'Tamil Nadu';
}

function computeLocalityRule(profile: StoreIntakeProfile): string {
  const state = getSafeState(profile);
  const parts: string[] = [];

  if (state === 'Kerala') {
    if (profile.districtTier.includes('Metro') || profile.districtTier.includes('Major Urban')) {
      parts.push(
        'Across Kochi, Trivandrum & Kerala urban belts, pair clean self-pickup WhatsApp ordering with NRI-family monthly kitchen packs and transparent coconut-oil / Matta-rice grade labels.'
      );
    } else {
      parts.push(
        'Across Kerala town & panchayat junctions, benchmark staple rates visibly against Supplyco/Margin-Free anchors while winning families on early-morning puttu/tea rush and monsoon dry-storage quality.'
      );
    }
  } else if (state === 'Andhra Pradesh') {
    if (profile.districtTier.includes('Metro') || profile.districtTier.includes('Major Urban')) {
      parts.push(
        'Across Visakhapatnam, Vijayawada, Guntur & AP urban hubs, pair rapid apartment WhatsApp batch delivery with distinct grades of aged Sona Masoori rice and pure groundnut/sunflower oils.'
      );
    } else {
      parts.push(
        'Across AP mandal towns and bazaars, fresh-crop spices (Guntur chilli, new-season tamarind), clean transparent jar rates, and credit-disciplined bulk packs build deep family loyalty.'
      );
    }
  } else {
    if (profile.districtTier.includes('Metro')) {
      parts.push(
        'In metro corridors, emphasize 30-min neighborhood WhatsApp batch delivery & crisp morning Google Maps photos to counter quick-commerce apps.'
      );
    } else if (profile.districtTier.includes('Major Urban')) {
      parts.push(
        'In major urban hubs, highlight transparent staple grades (Ponni / Sona Masoori) and consistent weekend family bundles.'
      );
    } else if (profile.districtTier.includes('Tier-2')) {
      parts.push(
        'In Tier-2/3 towns, personal familiarity + clear bilingual shelf pricing beats impersonal chain stores every time.'
      );
    } else {
      parts.push(
        'In semi-urban/rural belts, salary-week provision packs and bulk harvest/tea-shop trust drive steady repeat revenue.'
      );
    }
  }

  if (profile.catchment.includes('apartment')) {
    parts.push(
      'Drop a clean flyer/QR card at apartment security & WhatsApp society groups offering free minimum-basket delivery.'
    );
  } else if (profile.catchment.includes('bazaar') || profile.catchment.includes('Highway')) {
    parts.push(
      'Keep high-visibility impulse items & "Ready-in-2-Mins" pre-weighed pouches right at the front threshold.'
    );
  } else if (profile.catchment.includes('College') || profile.catchment.includes('IT')) {
    parts.push(
      'Stock evening quick-snacks, single-serve dairy, and late-evening 7–10 PM WhatsApp express packs.'
    );
  }

  if (profile.competition.some((c) => c.includes('Quick-commerce'))) {
    parts.push(
      'Beat quick-commerce on zero hidden handling fees, loose-gram flexibility, and trusted home-grade staples.'
    );
  }

  return parts.join(' ');
}

function computeWhatsappTiming(profile: StoreIntakeProfile): string {
  const isSalaryWeek = profile.peakRush.includes('1st–7th salary week');
  const isMorning = profile.peakRush.includes('Morning 7–10 AM');
  const hasHostelers = profile.customerSegments.includes('Hostelers / bachelors');
  const hasWorkingCouples = profile.customerSegments.includes('Young working couples');

  const lines: string[] = [];
  if (isSalaryWeek) {
    lines.push(
      'Monthly Provision Push: Send on the 30th at 6:00 PM & 2nd at 9:30 AM for 1st–7th salary-week budgets.'
    );
  }
  lines.push(
    'Weekly Basket Broadcast: Every Thursday at 5:30 PM (right before weekend kitchen planning).'
  );
  if (isMorning || hasWorkingCouples) {
    lines.push(
      'Daily Express Slot: "Send list before 11:00 AM for no-wait 6:00 PM evening pickup."'
    );
  }
  if (hasHostelers) {
    lines.push(
      'Evening Snack & Milk Alert: Daily 5:00 PM quick status update for fresh dairy & bakery arrivals.'
    );
  }
  return lines.join(' · ');
}

function computeComplianceReminders(profile: StoreIntakeProfile): string[] {
  const state = getSafeState(profile);
  const stateMeta =
    STATE_REGION_OPTIONS.find((s) => s.id === state) || STATE_REGION_OPTIONS[0];
  const list: string[] = [];
  const regs = profile.registrations;

  if (
    regs.includes('Unregistered / informal') ||
    regs.includes('Not sure / confused about rules')
  ) {
    list.push(
      'Start with Basic FSSAI (under Rs. 12L turnover, ~Rs. 100/yr) + free Udyam MSME registration so your store is legally protected.'
    );
  }
  if (!regs.includes('Shops & Establishments license')) {
    list.push(
      `Keep your ${stateMeta.shopsActName} framed near the entrance—needed for bank current accounts and clean local inspections.`
    );
  }
  list.push(stateMeta.plasticRuleNote);

  if (regs.includes('GST Regular')) {
    list.push(
      'Ensure your POS separates 0% loose staples from 5%/12%/18% packaged SKUs and collect distributor GST invoices for Input Tax Credit.'
    );
  } else if (regs.includes('GST Composition')) {
    list.push(
      'Under GST Composition, file quarterly simple returns (1% on taxable goods) and display "Composition Taxable Person" on your counter board.'
    );
  } else {
    list.push(
      'Track annual turnover calmly: mandatory GST registration triggers above Rs. 40 Lakh goods turnover (or consult a local CA once a year).'
    );
  }

  return list;
}

export function generatePersonalizedAcademy(
  profile: StoreIntakeProfile
): GeneratedAcademyPlan {
  const state = getSafeState(profile);
  const stateMeta =
    STATE_REGION_OPTIONS.find((s) => s.id === state) || STATE_REGION_OPTIONS[0];

  const scored: PersonalizedChapter[] = TN_RETAIL_CHAPTERS.map((ch) => {
    const matchesStoreFormat = ch.targetStoreTypes.includes(profile.storeType);
    let score = matchesStoreFormat ? 25 : 0;
    const reasons: string[] = [];

    const rules = ch.matchRules;
    if (rules.maturities?.includes(profile.maturityLevel)) {
      score += 18;
      reasons.push(profile.maturityLevel);
    }

    const matchedHeadaches = (rules.headaches || []).filter((h) =>
      profile.headaches.includes(h)
    );
    if (matchedHeadaches.length > 0) {
      score += matchedHeadaches.length * 16;
      reasons.push(matchedHeadaches[0]);
    }

    if (rules.staffExperiences?.includes(profile.staffExperience)) {
      score += 20;
      reasons.push(profile.staffExperience);
    }

    const matchedStaffGaps = (rules.staffGaps || []).filter((g) =>
      profile.staffGaps.includes(g)
    );
    if (matchedStaffGaps.length > 0) {
      score += matchedStaffGaps.length * 15;
      reasons.push(matchedStaffGaps[0]);
    }

    const matchedWorries = (rules.moneyWorries || []).filter((w) =>
      profile.moneyWorries.includes(w)
    );
    if (matchedWorries.length > 0) {
      score += matchedWorries.length * 15;
      reasons.push(matchedWorries[0]);
    }

    const missingAssets = (rules.missingDigitalAssets || []).filter(
      (a) => !profile.digitalAssets.includes(a)
    );
    if (missingAssets.length > 0) {
      score += missingAssets.length * 10;
      reasons.push(`Missing: ${missingAssets[0]}`);
    }

    const matchedGoals = (rules.goals || []).filter((g) =>
      profile.topGoals.includes(g)
    );
    if (matchedGoals.length > 0) {
      score += matchedGoals.length * 22;
      reasons.push(`Goal: ${matchedGoals[0]}`);
    }

    const matchedTech = (rules.billingTech || []).filter((t) =>
      profile.billingTech.includes(t)
    );
    if (matchedTech.length > 0) {
      score += 12;
      reasons.push(matchedTech[0]);
    }

    const matchedCategories = (rules.categories || []).filter((c) =>
      profile.categories.includes(c)
    );
    if (matchedCategories.length > 0) {
      score += matchedCategories.length * 8;
      if (reasons.length === 0) reasons.push(matchedCategories[0]);
    }

    const matchedRegs = (rules.registrations || []).filter((r) =>
      profile.registrations.includes(r)
    );
    if (matchedRegs.length > 0) {
      score += 18;
      reasons.push(matchedRegs[0]);
    }

    const matchedComp = (rules.competition || []).filter((c) =>
      profile.competition.includes(c)
    );
    if (matchedComp.length > 0) {
      score += 12;
      reasons.push(`Countering ${matchedComp[0].split(' (')[0]}`);
    }

    if (rules.teamSizes?.includes(profile.teamSize)) {
      score += 14;
      reasons.push(profile.teamSize);
    }

    const uniqueReasons = Array.from(new Set(reasons)).slice(0, 3);
    const storeFormatLabel =
      profile.storeType === 'maligai' ? stateMeta.localStoreTerm : 'Supermarket';

    const whyRecommended = !matchesStoreFormat
      ? `Cross-format reference (${ch.targetStoreTypes[0] === 'maligai' ? 'Counter Provision Store' : 'Supermarket'} focus)`
      : uniqueReasons.length > 0
        ? `Matched (${state}): ${uniqueReasons.join(' + ')}`
        : `Core ${storeFormatLabel} foundation (${state})`;

    return {
      ...ch,
      score,
      isTopMatch: false,
      whyRecommended,
    };
  });

  // Sort by score descending, preserving chapterNumber tie-breaker
  const sortedByRelevance = [...scored].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return Number(a.chapterNumber) - Number(b.chapterNumber);
  });

  const topIds = new Set(
    sortedByRelevance
      .filter((ch) => ch.targetStoreTypes.includes(profile.storeType))
      .slice(0, 7)
      .map((ch) => ch.id)
  );

  const chaptersWithFlags = sortedByRelevance.map((ch) => ({
    ...ch,
    isTopMatch: topIds.has(ch.id),
  }));

  // Phase 2 Live Action scheduling based on deliveryPace & dailyLearningTime
  const paceDayMap = {
    '1-day': 1,
    '5-day': 5,
    '14-day': 7,
    '30-day': 10,
  } as const;

  const dayCount = paceDayMap[profile.deliveryPace];
  const eligibleForLive = chaptersWithFlags.filter((ch) =>
    ch.targetStoreTypes.includes(profile.storeType)
  );
  const chaptersPerDay =
    profile.deliveryPace === '1-day'
      ? Math.min(8, eligibleForLive.length)
      : profile.dailyLearningTime.includes('15 min')
        ? 1
        : 2;

  const selectedLive = eligibleForLive.slice(
    0,
    Math.min(eligibleForLive.length, dayCount * chaptersPerDay)
  );

  const dayLabels5 = [
    'Day 1 · Counter Speed & Shelf Clarity',
    'Day 2 · Staff Confidence & Customer Scripts',
    'Day 3 · Google Maps & WhatsApp Setup',
    'Day 4 · Margin-Safe Offers & Tax Clarity',
    'Day 5 · Cash, Stock Control & Weekly Rhythm',
  ];

  const liveDays: GeneratedAcademyPlan['liveDays'] = [];
  for (let d = 0; d < dayCount; d++) {
    const slice = selectedLive.slice(
      d * chaptersPerDay,
      (d + 1) * chaptersPerDay
    );
    if (slice.length === 0) break;

    let dayTitle = `Session ${d + 1}`;
    if (profile.deliveryPace === '1-day') {
      dayTitle = '1-Day Intensive Store Reset';
    } else if (profile.deliveryPace === '5-day') {
      dayTitle = dayLabels5[d] || `Day ${d + 1} · Execution`;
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

  const stateMatchingPromos = REGIONAL_FESTIVAL_PROMOS.filter((p) =>
    p.states.includes(state)
  );

  const customPromos: FestivalPromoIdea[] = stateMatchingPromos
    .filter(
      (p) =>
        p.categoriesNeeded.some((c) => profile.categories.includes(c)) ||
        p.id === 'promo-salary-week' ||
        p.states.length === 1
    )
    .slice(0, 4)
    .map((p) => ({
      id: p.id,
      occasion: p.occasion,
      timingHint: p.timingHint,
      bundleName: p.bundleName,
      offerMechanic:
        profile.offerWillingness === 'No discounts—focus on trust & service'
          ? 'Zero-discount trust offer: pre-packed convenience + priority WhatsApp pickup'
          : p.offerMechanic,
      whatsappHook: p.whatsappHook,
    }));

  const storeLabel =
    profile.storeName.trim() ||
    (profile.storeType === 'maligai' ? 'Your Provision Store' : 'Your Supermarket');
  const paceLabel =
    profile.deliveryPace === '1-day'
      ? '1-Day Crash Bootcamp'
      : profile.deliveryPace === '5-day'
        ? '5-Day Action Plan'
        : profile.deliveryPace === '14-day'
          ? '14-Day Academy'
          : '30-Day Transformation';

  const localityDisplay = profile.localityName.trim()
    ? `${profile.localityName.trim()}, ${state}`
    : `${profile.districtTier}, ${state}`;
  const headlineSummary = `${paceLabel} for ${profile.maturityLevel} ${
    profile.storeType === 'maligai' ? 'Provision Store' : 'Supermarket'
  } · ${localityDisplay} · ${profile.catchment} · ${profile.teamSize}`;

  const totalLiveSteps = liveDays.reduce(
    (sum, day) =>
      sum +
      day.chapters.reduce((cSum, ch) => cSum + ch.liveActionSteps.length, 0),
    0
  );

  return {
    profile: { ...profile, stateRegion: state, storeName: storeLabel },
    headlineSummary,
    localityBrief: computeLocalityRule(profile),
    whatsappTimingRule: computeWhatsappTiming(profile),
    complianceReminders: computeComplianceReminders(profile),
    chapters: chaptersWithFlags,
    liveDays,
    customPromos,
    totalLiveSteps,
  };
}

