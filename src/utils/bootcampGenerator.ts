import { REGIONAL_FESTIVAL_PROMOS, STATE_REGION_OPTIONS } from '../data/tnBootcampRepo';
import { TN_RETAIL_CHAPTERS } from '../data/tnRetailLibrary';
import type {
  ConfigAdditionItem,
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

function fmt(n: number): string {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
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

  if (profile.competition.some((c) => c.toLowerCase().includes('quick-commerce') || c.toLowerCase().includes('dark store'))) {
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
    regs.length === 0 ||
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

/**
 * Generates explicit, traceable config-specific points injected directly into each core chapter
 * so owners/testers can clearly separate generic baseline advice from store-specific extras.
 */
function buildChapterConfigAdditions(
  chapterId: string,
  profile: StoreIntakeProfile,
  econ: StoreEconomicsSnapshot
): {
  additions: ConfigAdditionItem[];
  computedMath?: { title: string; lines: string[]; takeaway: string };
} {
  const state = getSafeState(profile);
  const stateMeta =
    STATE_REGION_OPTIONS.find((s) => s.id === state) || STATE_REGION_OPTIONS[0];
  const locality = profile.localityName.trim() || profile.districtTier;
  const formatName = profile.storeType === 'maligai' ? stateMeta.localStoreTerm : 'Supermarket';
  const additions: ConfigAdditionItem[] = [];
  let computedMath: { title: string; lines: string[]; takeaway: string } | undefined;

  const hasComp = (kw: string) =>
    profile.competition.some((c) => c.toLowerCase().includes(kw.toLowerCase()));
  const hasHeadache = (kw: string) =>
    profile.headaches.some((h) => h.toLowerCase().includes(kw.toLowerCase()));
  const hasGoal = (kw: string) =>
    profile.topGoals.some((g) => g.toLowerCase().includes(kw.toLowerCase()));
  const hasCategory = (kw: string) =>
    profile.categories.some((c) => c.toLowerCase().includes(kw.toLowerCase()));
  const hasWorry = (kw: string) =>
    profile.moneyWorries.some((w) => w.toLowerCase().includes(kw.toLowerCase()));
  const hasReg = (kw: string) =>
    profile.registrations.some((r) => r.toLowerCase().includes(kw.toLowerCase()));
  const hasStaffGap = (kw: string) =>
    profile.staffGaps.some((s) => s.toLowerCase().includes(kw.toLowerCase()));
  const hasAsset = (kw: string) =>
    profile.digitalAssets.some((a) => a.toLowerCase().includes(kw.toLowerCase()));
  const hasTech = (kw: string) =>
    profile.billingTech.some((t) => t.toLowerCase().includes(kw.toLowerCase()));

  if (chapterId === 'ch-01-site-economics') {
    computedMath = {
      title: `Your Exact Rent & Sales Safety Check (${profile.storeArea})`,
      lines: [
        `Daily Sales = ${econ.dailyBills} bills × ${fmt(econ.avgBillValue)} = ${fmt(econ.dailySales)}/day (${fmt(econ.monthlySales)}/month).`,
        `4% Safe Rent Ceiling = ${fmt(econ.safeRentCeiling)}/month (keeping rent at or below this protects profit).`,
        `Safe Payroll Ceiling (4.5%) = ${fmt(econ.payrollCeiling)}/month for your "${profile.teamSize}" setup.`,
        `Estimated Monthly Gross Profit = ${fmt(econ.estGrossProfit)} · Target Net Take-Home (6.5%) = ${fmt(econ.estNetTakeHome)}.`,
      ],
      takeaway: `If your current rent in ${locality}, ${state} exceeds ${fmt(econ.safeRentCeiling)}, raise daily basket size from ${fmt(econ.avgBillValue)} to ${fmt(econ.liftedBillTarget)} before expanding floor space.`,
    };
    additions.push({
      id: `${chapterId}-state`,
      triggerField: 'State & Locality',
      triggerValue: `${locality}, ${state}`,
      title: `Local ${state} Format Note`,
      detail: `Your store is profiled as a ${profile.maturityLevel} ${formatName} in a "${profile.catchment}" zone. ${stateMeta.mandiHubsNote}.`,
      actionStep: `Walk 500m around ${locality} this week and count exact competing counters and evening two-wheeler parking spots.`,
    });
    if (profile.storeArea === 'Under 250 sq.ft' || profile.storeArea === '250–600 sq.ft') {
      additions.push({
        id: `${chapterId}-area`,
        triggerField: 'Store Area',
        triggerValue: profile.storeArea,
        title: 'Compact-Footprint Stock Rule',
        detail: 'In tight space, keep only 2 fast-moving sizes per brand (e.g., ₹10/₹20 + 1kg value pack) so rent per square foot pays maximum cash flow.',
      });
    }
  }

  if (chapterId === 'ch-02-layout-racks') {
    additions.push({
      id: `${chapterId}-format`,
      triggerField: 'Store Format',
      triggerValue: formatName,
      title: profile.storeType === 'maligai' ? 'Counter Reach Priority' : 'Open-Aisle Margin Flow',
      detail:
        profile.storeType === 'maligai'
          ? 'Group top 25 morning essentials within one arm-length of the weighing scale to slash average pick time.'
          : 'Place low-margin staples at the back wall so families pass eye-level snacks, spices, and home care on every walk.',
    });
    if (hasHeadache('messy') || hasHeadache('unlabeled')) {
      additions.push({
        id: `${chapterId}-messy`,
        triggerField: 'Headache',
        triggerValue: 'Messy shelves / unlabeled jars',
        title: 'Sunday 2-Hour Jar & Rack Reset',
        detail: 'Strip faded tape, face every label forward, and group jars alphabetically by cooking use (breakfast / sambar / frying / tea).',
      });
    }
    if (hasCategory('organic') || hasCategory('millet')) {
      additions.push({
        id: `${chapterId}-millet`,
        triggerField: 'Category',
        triggerValue: 'Organic / millet / specialty',
        title: 'Dedicated High-Margin Wellness Bay',
        detail: 'Never bury millets beside plain rice sacks—put them at eye level (4.5 ft) with clean kraft headers so 22%+ margin items stand out.',
      });
    }
  }

  if (chapterId === 'ch-03-sourcing-wholesale') {
    additions.push({
      id: `${chapterId}-mandi`,
      triggerField: 'State',
      triggerValue: state,
      title: `${state} Mandi & Staple Cycle`,
      detail: stateMeta.mandiHubsNote,
      actionStep: 'Track Monday morning wholesale rates for your top 8 staples in one notebook before negotiating distributor schemes.',
    });
    if (hasWorry('wholesale') || hasGoal('mandi')) {
      additions.push({
        id: `${chapterId}-swings`,
        triggerField: 'Money Worry / Goal',
        triggerValue: 'Wholesale price swings',
        title: '7-Day Buffer Rule for Volatile Staples',
        detail: 'When edible oil or dal spikes rapidly, avoid 60-day hoarding on thin margins; buy 7–10 day turns so you never get stuck selling high-cost stock cheap.',
      });
    }
    if (hasGoal('store-brand') || hasGoal('1kg')) {
      additions.push({
        id: `${chapterId}-privatelabel`,
        triggerField: 'Goal (Brick Engine)',
        triggerValue: 'Launch store-brand 1kg staple packs',
        title: 'House-Brand Margin Boost (18–24%)',
        detail: 'Source bulk 25kg grade-1 staples, sieve clean, seal in transparent 500g/1kg pouches with your shop sticker + pack date to beat 8% FMCG margins.',
      });
    }
  }

  if (chapterId === 'ch-04-pricing-offers') {
    const basketDeltaMonth = (econ.liftedBillTarget - econ.avgBillValue) * econ.dailyBills * 30;
    computedMath = {
      title: 'Your +15% Basket Lift Potential (Zero Flat Discounts)',
      lines: [
        `Current Average Bill = ${fmt(econ.avgBillValue)} (${econ.dailyBills} bills/day).`,
        `Target Average Bill (+15% via combo/impulse) = ${fmt(econ.liftedBillTarget)}.`,
        `Extra Monthly Revenue WITHOUT new customers = ${fmt(basketDeltaMonth)}/month.`,
        `At 16% gross margin, that adds ~${fmt(basketDeltaMonth * 0.16)} extra monthly profit.`,
      ],
      takeaway: `Chosen Offer Rule ("${profile.offerWillingness}") beats flat 10% markdowns that wipe out nearly half your net profit.`,
    };
    if (hasComp('quick-commerce') || hasComp('dark store') || hasHeadache('10-minute')) {
      additions.push({
        id: `${chapterId}-qcom`,
        triggerField: 'Competition',
        triggerValue: 'Quick-commerce / 10-min delivery apps',
        title: 'Anti-App Pricing Play',
        detail: 'Post a small counter sign highlighting ZERO platform/handling/surge fee on staples and free custom 100g/250g weights.',
      });
    }
    if (hasComp('dmart') || hasComp('reliance') || hasComp('big chains')) {
      additions.push({
        id: `${chapterId}-chains`,
        triggerField: 'Competition',
        triggerValue: 'Big chains (DMart / Reliance / More)',
        title: 'KVI Anchor Defense',
        detail: 'Only match big chains on 12 visible price-memory items (milk, sugar, 1L oil, atta). Keep 18–24% margin on spices, pickles, and dry fruits.',
      });
    }
    if (profile.offerWillingness === 'No discounts—focus on trust & service') {
      additions.push({
        id: `${chapterId}-nodisc`,
        triggerField: 'Offer Willingness',
        triggerValue: profile.offerWillingness,
        title: 'Service-Led Value Strategy',
        detail: 'Skip yellow discount stickers. Win on pre-sieved clean grains, exact digital weighing in view, and priority WhatsApp packing.',
      });
    }
  }

  if (chapterId === 'ch-05-tn-compliance-gst') {
    additions.push({
      id: `${chapterId}-state-reg`,
      triggerField: 'State',
      triggerValue: state,
      title: `${stateMeta.shopsActName} & Bag Rule`,
      detail: stateMeta.plasticRuleNote,
    });
    if (hasReg('gst regular')) {
      additions.push({
        id: `${chapterId}-gst-reg`,
        triggerField: 'Registration',
        triggerValue: 'GST Regular',
        title: 'ITC Audit Checklist',
        detail: 'Collect GST invoices from every wholesale distributor. Reconcile GSTR-2B before paying monthly output tax so zero Input Tax Credit expires.',
      });
    } else if (hasReg('gst composition')) {
      additions.push({
        id: `${chapterId}-gst-comp`,
        triggerField: 'Registration',
        triggerValue: 'GST Composition',
        title: 'Composition Counter Board Reminder',
        detail: 'Keep "Composition Taxable Person — Not Eligible to Collect Tax on Supplies" clearly visible at your billing desk and track quarterly 1% filing.',
      });
    } else if (profile.registrations.length === 0 || hasReg('unregistered') || hasReg('not sure')) {
      additions.push({
        id: `${chapterId}-gst-start`,
        triggerField: 'Registration',
        triggerValue: 'Starting / Unsure about rules',
        title: 'Minimum Legal Shield First',
        detail: 'Prioritize FSSAI Basic (~₹100/yr under ₹12L turnover) and free Udyam MSME certificate before worrying about full GST.',
      });
    }
  }

  if (chapterId === 'ch-06-billing-speed-pos') {
    if (hasHeadache('queue') || hasGoal('queue')) {
      additions.push({
        id: `${chapterId}-queue`,
        triggerField: 'Headache / Goal',
        triggerValue: 'Long evening queues / Cut billing time',
        title: 'Separate Pick & Pay During 5–9 PM Rush',
        detail: 'Assign one person strictly to weighing/packing bags and one to UPI/cash tally so the line moves 40% faster.',
      });
    }
    if (hasTech('manual slip') || hasTech('no digital')) {
      additions.push({
        id: `${chapterId}-manual`,
        triggerField: 'Billing Setup',
        triggerValue: 'Manual slip / No digital tools',
        title: 'Zero-Cost Speed Upgrade Before Buying POS',
        detail: 'Keep a laminated Top-40 price card right under the counter glass and write totals in a carbon slip book so mental math errors drop immediately.',
      });
    }
    if (hasTech('active pos')) {
      additions.push({
        id: `${chapterId}-pos`,
        triggerField: 'Billing Setup',
        triggerValue: 'Active POS with barcode',
        title: 'Weekly Barcode Exception Audit',
        detail: 'Print shelf barcodes for your top 25 loose/repacked items so evening cashiers stop pausing to type manual weights.',
      });
    }
  }

  if (chapterId === 'ch-07-maligai-preweigh-labels') {
    if (hasCategory('loose staples') || profile.storeType === 'maligai') {
      additions.push({
        id: `${chapterId}-preweigh`,
        triggerField: 'Category / Format',
        triggerValue: 'Loose staples / Counter service',
        title: '3 PM Pre-Weigh Power Hour',
        detail: 'Use slow afternoon 2:30–4:00 PM hours to pre-weigh 500g & 1kg pouches of sugar, toor dal, poha, and rava before evening rush hits.',
      });
    }
    if (hasHeadache('fssai') || hasHeadache('shrinkage')) {
      additions.push({
        id: `${chapterId}-stamp`,
        triggerField: 'Headache',
        triggerValue: 'Labeling / Loose shrinkage',
        title: 'Rubber-Stamp Date & Weight Control',
        detail: 'Use a simple ink stamp (Shop Name + Net Wt + Packed Month) on store-sealed pouches to pass food-safety checks and prevent accidental short weights.',
      });
    }
  }

  if (chapterId === 'ch-08-new-staff-psychology') {
    additions.push({
      id: `${chapterId}-exp`,
      triggerField: 'Staff Experience',
      triggerValue: profile.staffExperience,
      title: `Tailored Onboarding for "${profile.teamSize}"`,
      detail: `Schedule ${profile.dailyLearningTime} for a 5-minute warm-up role play on greetings and out-of-stock replies before opening shutters.`,
    });
    if (hasStaffGap('fear')) {
      additions.push({
        id: `${chapterId}-fear`,
        triggerField: 'Staff Gap',
        triggerValue: 'Fear of facing customers',
        title: '3-Word Safe Opener Habit',
        detail: 'Take pressure off new hires: teach just 1 friendly opener ("Vanakkam / Namaskaram / Hello — list kudunga, ready pannidalam") and let them shadow you for 3 days.',
      });
    }
  }

  if (chapterId === 'ch-09-kitchen-pairing-sales') {
    if (hasStaffGap('upselling') || hasGoal('average bill')) {
      additions.push({
        id: `${chapterId}-upsell`,
        triggerField: 'Staff Gap / Goal',
        triggerValue: 'Zero upselling / Lift average bill',
        title: 'Helpful Pairing Rule (No Pushy Selling)',
        detail: 'Limit staff to 1 natural reminder per bill: Idli rice → Urad dal / oil; Tea dust → Sugar / biscuits; Sambar dal → Tamarind / asafoetida.',
      });
    }
    if (hasStaffGap('product names')) {
      additions.push({
        id: `${chapterId}-gloss`,
        triggerField: 'Staff Gap',
        triggerValue: 'Local/English product name confusion',
        title: 'Sticker Both Languages on Jars',
        detail: `Tape big bold ${stateMeta.languageLabel} + English names on the front of every staple jar so new helpers find items in 3 seconds.`,
      });
    }
  }

  if (chapterId === 'ch-10-fifo-inventory') {
    if (hasHeadache('dead') || hasHeadache('expired') || hasGoal('dead stock')) {
      additions.push({
        id: `${chapterId}-dead`,
        triggerField: 'Headache / Goal',
        triggerValue: 'Dead or expired stock',
        title: '30-Day Expiry Rescue Box',
        detail: 'Place one clean basket right beside billing for packs within 30 days of expiry—bundle them as freebies on ₹799+ family orders before cash hits zero.',
      });
    }
    if (hasHeadache('fast-moving')) {
      additions.push({
        id: `${chapterId}-lockup`,
        triggerField: 'Headache (Brick Engine)',
        triggerValue: 'Fast-moving vs slow-pack cash lockup',
        title: 'Trim Bottom-20% Slow Variants',
        detail: 'Stop buying slow flavor variants just for a distributor scheme—put that cash back into daily milk, oil, and fast 1kg staples.',
      });
    }
  }

  if (chapterId === 'ch-11-cash-upi-udhar') {
    computedMath = {
      title: 'Your Safe Weekly Udhar (Customer Credit) Cap',
      lines: [
        `Weekly Sales Estimate = ${fmt(econ.dailySales * 7)}.`,
        `Maximum Safe Total Udhar Outstanding (15% of weekly sales) = ${fmt(econ.dailySales * 7 * 0.15)}.`,
        `If unpaid credit crosses ${fmt(econ.dailySales * 7 * 0.2)}, stop fresh credit and switch those buyers to polite weekly settlement.`,
      ],
      takeaway: `Every ₹10,000 locked in overdue udhar removes stock turnover from ${profile.storeName || 'your shop'}.`,
    };
    if (hasWorry('drawer mismatch') || hasHeadache('billing')) {
      additions.push({
        id: `${chapterId}-mismatch`,
        triggerField: 'Money Worry',
        triggerValue: 'Cash / UPI drawer mismatch at night',
        title: 'Lock Opening Float Every Morning',
        detail: 'Put the exact same small change float (e.g., ₹2,000) in the drawer daily and never pull personal tea/petrol cash without writing a pink slip inside.',
      });
    }
    if (hasAsset('dedicated business current account') || hasWorry('working capital')) {
      additions.push({
        id: `${chapterId}-upi-credit`,
        triggerField: 'Digital Asset (Brick Engine)',
        triggerValue: 'Dedicated business current account + QR soundbox',
        title: 'Build Bank-Ready Turnover Record',
        detail: 'Routing 100% QR & UPI sales through one current account builds verified history for low-rate bank OD lines instead of costly hand loans.',
      });
    }
  }

  if (chapterId === 'ch-12-google-maps-photos') {
    if (!hasAsset('google business profile')) {
      additions.push({
        id: `${chapterId}-gbp`,
        triggerField: 'Missing Asset',
        triggerValue: 'Google Business Profile not claimed',
        title: 'Week-1 Priority: Claim Maps Pin Tonight',
        detail: `Verify your pin in ${locality}, ${state} with exact hours, phone, and WhatsApp link so families searching "grocery near me" see you first.`,
      });
    }
    if (!hasAsset('50+ google reviews')) {
      additions.push({
        id: `${chapterId}-rev`,
        triggerField: 'Missing Asset',
        triggerValue: 'Under 50 Google reviews',
        title: 'Ask 3 Happy Regulars Per Day',
        detail: 'Place one clean QR standee at checkout. 3 polite asks/day reaches 50 real neighborhood reviews in under 3 weeks.',
      });
    }
  }

  if (chapterId === 'ch-13-whatsapp-commerce') {
    if (!hasAsset('whatsapp catalog') || hasGoal('whatsapp')) {
      additions.push({
        id: `${chapterId}-wa-cat`,
        triggerField: 'Goal / Missing Asset',
        triggerValue: 'WhatsApp Catalog & Orders',
        title: 'Top-30 Staples Quick Menu',
        detail: 'Do not list 500 SKUs! Upload just your top 30 fast items + 1 photo of your store front so families order effortlessly by Thursday evening.',
      });
    }
    additions.push({
      id: `${chapterId}-wa-time`,
      triggerField: 'Peak Rush Window',
      triggerValue: profile.peakRush.length ? profile.peakRush.join(', ') : 'Default weekly schedule',
      title: 'Your Exact Broadcast Clock',
      detail: computeWhatsappTiming(profile),
    });
  }

  if (chapterId === 'ch-15-fresh-veg-dairy') {
    if (hasCategory('fresh vegetables')) {
      additions.push({
        id: `${chapterId}-veg`,
        triggerField: 'Category',
        triggerValue: 'Fresh vegetables / fruits',
        title: '7:30 PM Fresh Markdown Rule',
        detail: 'Drop leafy greens & ripe tomatoes 25% at 7:30 PM instead of carrying mushy crates into tomorrow morning.',
      });
    }
    if (hasCategory('dairy')) {
      additions.push({
        id: `${chapterId}-dairy`,
        triggerField: 'Category',
        triggerValue: 'Dairy & eggs',
        title: 'Front-Door Milk Traffic Magnet',
        detail: 'Stock 6 AM milk & curd visibly near the counter—families buying milk 5x/week convert into monthly grocery customers.',
      });
    }
  }

  if (chapterId === 'ch-16-pnl-working-capital') {
    computedMath = {
      title: `Your Personalized Monthly P&L Blueprint`,
      lines: [
        `Projected Monthly Revenue = ${fmt(econ.monthlySales)} (${econ.dailyBills} bills × ${fmt(econ.avgBillValue)} × 30 days).`,
        `Estimated Gross Margin Profit (${profile.storeType === 'supermarket' ? '17%' : '15.5%'}) = ${fmt(econ.estGrossProfit)}.`,
        `Recommended Rent Cap (4%) = ${fmt(econ.safeRentCeiling)} · Staff Payroll Cap (4.5%) = ${fmt(econ.payrollCeiling)}.`,
        `Target Owner Net Profit (6.5%) = ${fmt(econ.estNetTakeHome)}/month (after EB, bags, shrinkage & misc).`,
      ],
      takeaway: `Review these 4 numbers on the 1st of every month inside your ${profile.deliveryPace} operating rhythm.`,
    };
  }

  if (chapterId === 'ch-17-theft-shrinkage-controls') {
    if (hasHeadache('pilferage') || hasHeadache('shrinkage')) {
      additions.push({
        id: `${chapterId}-shrink`,
        triggerField: 'Headache',
        triggerValue: 'Loose item pilferage / shrinkage',
        title: 'Sunday Blind Spot Count (Top 10 Items)',
        detail: 'Count just 10 high-value items (cashews, almonds, ghee, oil tins, baby food) every Sunday night—it deters silent loss instantly.',
      });
    }
  }

  if (chapterId === 'ch-18-delivery-packaging-recovery') {
    if (!hasAsset('delivery boy') && (hasComp('quick-commerce') || hasGoal('whatsapp'))) {
      additions.push({
        id: `${chapterId}-deliv`,
        triggerField: 'Missing Asset',
        triggerValue: 'No dedicated delivery rider',
        title: 'Owner / Helper 2-Slot Loop Instead of Hiring Full-Time',
        detail: 'Batch 4–5 orders along one street into a 11:30 AM and 6:30 PM loop rather than burning ₹12,000/mo on an idle rider.',
      });
    }
    additions.push({
      id: `${chapterId}-bag`,
      triggerField: 'State Rule',
      triggerValue: state,
      title: `${state} Carry-Bag Compliance`,
      detail: stateMeta.plasticRuleNote,
    });
  }

  return { additions, computedMath };
}

/**
 * Dynamically appends true Bonus Chapters beyond the 18 core chapters
 * ONLY when matching triggers exist in the user's Store Setup profile!
 */
function buildBonusConfigChapters(
  profile: StoreIntakeProfile,
  econ: StoreEconomicsSnapshot
): PersonalizedChapter[] {
  const state = getSafeState(profile);
  const stateMeta =
    STATE_REGION_OPTIONS.find((s) => s.id === state) || STATE_REGION_OPTIONS[0];
  const bonus: PersonalizedChapter[] = [];

  const has = (arr: string[], kw: string) =>
    arr.some((x) => x.toLowerCase().includes(kw.toLowerCase()));

  // Bonus 1: Quick-Commerce Defense
  if (
    has(profile.competition, 'quick-commerce') ||
    has(profile.competition, 'dark store') ||
    has(profile.headaches, '10-minute')
  ) {
    bonus.push({
      id: 'bonus-quick-commerce-defense',
      chapterNumber: 'B1',
      pillar: 'Digital & Growth',
      title: 'Quick-Commerce Defense Playbook',
      subtitle: 'Extra chapter added because you flagged 10-minute delivery apps as nearby competition.',
      readMinutes: 5,
      targetStoreTypes: [profile.storeType],
      isConfigBonusChapter: true,
      bonusTriggerLabel: 'Added from Competition: Quick-commerce / 10-minute delivery apps',
      score: 120,
      isTopMatch: true,
      whyRecommended: 'Bonus Module · Triggered by your quick-commerce competition input',
      overviewParagraphs: [
        `Dark-store apps spend heavily on ads in ${state}, yet they rely on **handling fees, surge charges, and rigid pre-packed SKUs**. Neighborhood ${formatLabel(profile)} stores win loyal families by emphasizing zero hidden fees, custom loose grams (100g/250g spices), and familiar quality checks.`,
        'Instead of racing to deliver 1 chocolate in 8 minutes at a loss, own the **twice-daily kitchen batch slot** (11 AM & 6 PM) and monthly salary-week basket.',
      ],
      howToSteps: [
        { stepTitle: 'Post the Zero-Fee Comparison Board', detail: 'Print a crisp counter card: "Zero Handling Fee · Zero Surge Charge · Free 100g/250g Loose Weights."' },
        { stepTitle: 'Publish Two Fixed Delivery Windows', detail: 'Offer 11:00 AM and 6:00 PM free neighborhood loops on baskets above ₹399 via WhatsApp.' },
        { stepTitle: 'Pre-Pack Fresh Morning Combos', detail: 'Bundle 1kg dal + 500ml oil + breakfast staples so checkout takes under 60 seconds.' },
      ],
      dosAndDonts: [
        { doThis: 'Keep WhatsApp order confirmation replies under 3 minutes.', dontDoThis: 'Try to beat dark stores on deep-loss discounts across every SKU.' },
        { doThis: 'Build personal recall on family rice/oil preferences.', dontDoThis: 'Charge extra hidden packing fees on loyal repeat households.' },
      ],
      referenceTitle: 'Neighborhood Store vs. 10-Min App Edge',
      referenceRows: [
        { label: 'Hidden Fees', value: '₹0', note: 'Apps often add ₹4–₹15 handling/small-cart fees' },
        { label: 'Loose Quantity', value: '50g / 100g / 250g', note: 'Full flexibility for daily cooking' },
        { label: 'Target Slot', value: '11 AM & 6 PM', note: 'Profitable 4-order delivery loop' },
      ],
      scripts: {
        english: `“Send your list on WhatsApp before 11 AM or 5:30 PM—zero handling fee, exact home-grade staples, delivered free above ₹399!”`,
        tanglish: `“List-a 11 AM or 5:30 PM kulla WhatsApp pannunga—zero handling fee, exact loose weights, ₹399 mela free delivery!”`,
        tamil: `“காலை 11 அல்லது மாலை 5:30 மணிக்குள் வாட்ஸ்அப்பில் பட்டியல் அனுப்புங்கள்—கூடுதல் கட்டணம் இல்லாமல் ₹399-க்கு மேல் இலவச டெலிவரி!”`,
      },
      youtubeTopics: [
        { title: 'How Kirana Stores Beat Blinkit & Zepto', language: 'English', searchQuery: 'how kirana stores compete with blinkit zepto' },
      ],
      liveActionSteps: [
        'Write your zero-handling-fee WhatsApp Status notice and pin it today.',
        'Pick 5 nearby apartments/streets for your fixed 11 AM / 6 PM free loop.',
      ],
      matchRules: {},
    });
  }

  // Bonus 2: Zero-Experience Staff Bootcamp
  if (
    profile.staffExperience.toLowerCase().includes('zero experience') ||
    has(profile.topGoals, 'train confident new staff')
  ) {
    bonus.push({
      id: 'bonus-staff-7day-bootcamp',
      chapterNumber: 'B2',
      pillar: 'Staff & Psychology',
      title: '7-Day New Staff Confidence Drill',
      subtitle: 'Extra chapter added because you selected brand-new hires or staff training as a priority.',
      readMinutes: 5,
      targetStoreTypes: [profile.storeType],
      isConfigBonusChapter: true,
      bonusTriggerLabel: 'Added from Staff Setup: Brand-new hires / Train confident staff',
      score: 115,
      isTopMatch: true,
      whyRecommended: 'Bonus Module · Triggered by your staff experience & training goal',
      overviewParagraphs: [
        'Brand-new hires freeze at the counter not because they lack talent, but because they fear mis-weighing rice, quoting the wrong rate, or annoying a rushing customer. A calm **7-day shadow progression** builds real counter confidence without shouting.',
        `Practice **15 minutes before opening** using the 3-step ladder: Day 1–2 observing + bagging, Day 3–4 Top-25 item names & weights, Day 5–7 greeting regulars independently.`,
      ],
      howToSteps: [
        { stepTitle: 'Days 1–2: Cleanliness & Bagging Only', detail: 'Teach front-facing shelves, digital scale taring, and neat packing without handling angry rush customers yet.' },
        { stepTitle: 'Days 3–4: Top-25 Staples Drill', detail: `Quiz ${stateMeta.languageLabel} + English names and pack sizes of your 25 fastest grains, dals, and oils.` },
        { stepTitle: 'Days 5–7: Supervised Counter Role-Play', detail: 'Run 3 quick pretend bills (1 out-of-stock, 1 impatient shopper, 1 WhatsApp list) before letting them handle live peaks.' },
      ],
      dosAndDonts: [
        { doThis: 'Correct mistakes quietly after the customer leaves.', dontDoThis: 'Scold a new helper publicly in front of shoppers.' },
        { doThis: 'Give one clear checklist per shift.', dontDoThis: 'Dump 40 verbal instructions on Day 1 morning.' },
      ],
      referenceTitle: 'First-Week Readiness Check',
      referenceRows: [
        { label: 'Weighing Accuracy', value: '±2g tare', note: 'Always zero scale with empty bag first' },
        { label: 'Item Recall', value: 'Top 25 SKUs', note: 'Covers ~60% of daily morning walk-ins' },
        { label: 'Out-of-Stock Reply', value: '1 honest alt', note: 'Never just say "Illai / No"' },
      ],
      scripts: {
        english: `“If you don’t know a rate, pause calmly and check the price sheet—customers respect honesty far more than guessing.”`,
        tanglish: `“Rate theriyala-na tension aagatheenga—calm-aa price sheet paathu sollunga, customers honesty-a madhippaanga.”`,
        tamil: `“விலை தெரியாவிட்டால் பதற வேண்டாம்—விலை பட்டியலை பார்த்து தெளிவாக சொல்லுங்கள்; வாடிக்கையாளர்கள் நேர்மையை மதிப்பார்கள்.”`,
      },
      youtubeTopics: [
        { title: 'Retail Staff Training Checklist & Roleplay', language: 'English', searchQuery: 'retail store staff onboarding checklist training' },
      ],
      liveActionSteps: [
        'Print a 1-page Top-25 staple cheat sheet taped beside the weighing scale.',
        'Run a 5-minute out-of-stock role-play with each helper tomorrow morning.',
      ],
      matchRules: {},
    });
  }

  // Bonus 3: Udhar Recovery & Credit Cap
  if (has(profile.headaches, 'udhar') || has(profile.moneyWorries, 'credit')) {
    bonus.push({
      id: 'bonus-udhar-recovery',
      chapterNumber: 'B3',
      pillar: 'Operations & Billing',
      title: 'Polite Udhar Recovery & Credit Cap System',
      subtitle: 'Extra chapter added because you flagged unpaid customer credit / udhar pressure.',
      readMinutes: 4,
      targetStoreTypes: [profile.storeType],
      isConfigBonusChapter: true,
      bonusTriggerLabel: 'Added from Headaches/Money: Udhar & uncollected credit',
      score: 112,
      isTopMatch: true,
      whyRecommended: 'Bonus Module · Triggered by your credit/udhar worry',
      overviewParagraphs: [
        `On ${fmt(econ.dailySales)}/day sales, keeping informal credit uncontrolled quietly starves your supplier payment cash. Set a **hard 15% weekly cap (${fmt(econ.dailySales * 7 * 0.15)})** and move repeat credit families onto a calm 1st-of-the-month WhatsApp ledger reminder.`,
      ],
      howToSteps: [
        { stepTitle: 'Sort Pending Credit into A / B / C', detail: 'A: Salary-week regulars (keep gentle cycle). B: 30–60 days overdue (pause fresh credit until 50% cleared). C: Chronic overdue (cash/UPI only).' },
        { stepTitle: 'Send Neutral Written Reminders', detail: 'Send a polite typed item summary + UPI QR on the 1st and 5th rather than awkward verbal requests in front of other shoppers.' },
      ],
      dosAndDonts: [
        { doThis: 'Log every credit slip with date & customer sign/message immediately.', dontDoThis: 'Rely on memory during evening rush hours.' },
      ],
      referenceTitle: 'Credit Health Thresholds',
      referenceRows: [
        { label: 'Healthy Cap', value: `≤ ${fmt(econ.dailySales * 7 * 0.15)}`, note: '15% of 1 week revenue' },
        { label: 'Reminder Day', value: '1st & 5th', note: 'Aligns cleanly with salary week' },
      ],
      scripts: {
        english: `“Namaste! Sharing your monthly balance of ₹[Amount] for quick verification. Pay conveniently via UPI anytime before the 5th—thank you for trusting our shop!”`,
        tanglish: `“Vanakkam! Indha maasa balance ₹[Amount] share pannirukken. 5th kulla UPI-la convenient-aa settle pannidunga—romba nandri!”`,
        tamil: `“வணக்கம்! இந்த மாத நிலுவைத் தொகை ₹[Amount] சரிபார்ப்பிற்காக அனுப்பியுள்ளேன். 5-ஆம் தேதிக்குள் UPI மூலம் செலுத்தி உதவவும்!”`,
      },
      youtubeTopics: [
        { title: 'How to Recover Credit Payments Politely in Business', language: 'Tamil', searchQuery: 'collect customer credit politely business tamil' },
      ],
      liveActionSteps: [
        'Total your entire pending udhar book tonight and compare against your 15% weekly cap.',
        'Send polite written balance reminders with UPI QR to your top 5 overdue accounts.',
      ],
      matchRules: {},
    });
  }

  // Bonus 4: 30-Day Mastery Tracker (explicitly shows what 30-Day pace adds!)
  if (profile.deliveryPace === '30-day') {
    bonus.push({
      id: 'bonus-30day-mastery',
      chapterNumber: 'B4',
      pillar: 'Operations & Billing',
      title: '30-Day Transformation Cadence & Weekly Audit Ritual',
      subtitle: 'Extra chapter added because you selected the 30-Day Pace—showing how your 4-week rollout runs.',
      readMinutes: 4,
      targetStoreTypes: [profile.storeType],
      isConfigBonusChapter: true,
      bonusTriggerLabel: 'Added from Pace: 30-Day Plan',
      score: 108,
      isTopMatch: true,
      whyRecommended: 'Bonus Module · Explains & structures your 30-day execution schedule',
      overviewParagraphs: [
        'Choosing **30-Day Plan** does NOT mean shrinking or multiplying core retail theory—the 18 core chapters cover the full A-to-Z playbook regardless of pace. Instead, 30-Day Pace converts those chapters into **calm, repeatable daily shop-floor habits across 4 structured weeks** with built-in Sunday audit checkpoints.',
        'Week 1 stabilizes floor layout & pricing; Week 2 sharpens billing, compliance & staff confidence; Week 3 launches Google Maps, WhatsApp & offers; Week 4 plugs shrinkage, controls credit, and runs your Day-30 P&L graduation.',
      ],
      howToSteps: [
        { stepTitle: 'Week 1 (Days 1–7): Foundation & Shelf Hygiene', detail: 'Rent check, 3-ring counter reset, staple mandi benchmark, and margin-safe offer pricing.' },
        { stepTitle: 'Week 2 (Days 8–14): Speed, GST & Team Drills', detail: 'Pre-weighing hour, FSSAI/GST hygiene, billing split roles, and new-staff confidence scripts.' },
        { stepTitle: 'Week 3 (Days 15–21): Local Visibility & WhatsApp Engine', detail: 'Google Maps photos, review QR standee, WhatsApp Catalog, and festival/salary-week broadcast.' },
        { stepTitle: 'Week 4 (Days 22–30): Cash Protection & Day-30 P&L Review', detail: 'Expiry rescue box, nightly 3-line tally, credit cap enforcement, anti-pilferage audit, and monthly profit review.' },
      ],
      dosAndDonts: [
        { doThis: 'Protect 15–20 calm minutes each afternoon to execute just that day’s step.', dontDoThis: 'Try to remodel shelves, POS, and WhatsApp all on Day 1.' },
      ],
      referenceTitle: 'Pace Mode Comparison (What Changes)',
      referenceRows: [
        { label: '1-Day Crash', value: '1 Intensive Day', note: 'Same playbook compressed into a single reset checklist' },
        { label: '5-Day Plan', value: '5 Sprint Days', note: 'High-priority fixes executed across one workweek' },
        { label: '14-Day Plan', value: '14 Daily Steps', note: 'Balanced 2-week rollout with review days' },
        { label: '30-Day Plan', value: '30 Full Days', note: 'Full habit formation + 4 weekly owner audits' },
      ],
      scripts: {
        english: `“Every Sunday at 9 PM we check 3 numbers: Weekly Sales, Expiry Loss, and Pending Credit—nothing else.”`,
        tanglish: `“Every Sunday night 3 numbers check pannuvom: Weekly Sales, Expiry Loss, Pending Credit—adhu podhum!”`,
        tamil: `“ஒவ்வொரு ஞாயிற்றுக்கிழமையும் 3 எண்களை மட்டுமே சரிபார்ப்போம்: வார விற்பனை, காலாவதி இழப்பு, நிலுவை கடன்.”`,
      },
      youtubeTopics: [
        { title: 'Weekly Retail Store Audit Routine', language: 'English', searchQuery: 'weekly retail store manager audit checklist' },
      ],
      liveActionSteps: [
        'Block 15 minutes every Sunday evening for your 3-number store audit.',
        'Mark your Day-1 baseline (daily bills, avg bill value, pending udhar) to compare on Day 30.',
      ],
      matchRules: {},
    });
  }

  return bonus;
}

function formatLabel(profile: StoreIntakeProfile): string {
  return profile.storeType === 'maligai' ? 'Provision Store' : 'Supermarket';
}

export function generatePersonalizedAcademy(
  profile: StoreIntakeProfile
): GeneratedAcademyPlan {
  const state = getSafeState(profile);
  const stateMeta =
    STATE_REGION_OPTIONS.find((s) => s.id === state) || STATE_REGION_OPTIONS[0];
  const econ = computeStoreEconomics(profile);

  const scoredCore: PersonalizedChapter[] = TN_RETAIL_CHAPTERS.map((ch) => {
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

    const { additions, computedMath } = buildChapterConfigAdditions(ch.id, profile, econ);

    return {
      ...ch,
      score,
      isTopMatch: false,
      whyRecommended,
      configAdditions: additions,
      configComputedMath: computedMath,
    };
  });

  // Sort core by score descending, preserving chapterNumber tie-breaker
  const sortedByRelevance = [...scoredCore].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return Number(a.chapterNumber) - Number(b.chapterNumber);
  });

  const topIds = new Set(
    sortedByRelevance
      .filter((ch) => ch.targetStoreTypes.includes(profile.storeType))
      .slice(0, 7)
      .map((ch) => ch.id)
  );

  const coreWithFlags = sortedByRelevance.map((ch) => ({
    ...ch,
    isTopMatch: topIds.has(ch.id),
  }));

  const bonusChapters = buildBonusConfigChapters(profile, econ);
  const allChapters = [...coreWithFlags, ...bonusChapters];

  const totalConfigAdditions = coreWithFlags.reduce(
    (sum, ch) => sum + (ch.configAdditions?.length || 0) + (ch.configComputedMath ? 1 : 0),
    0
  );

  // Build TRUE Day-by-Day live schedule honoring 1-day, 5-day, 14-day, and 30-day pacing!
  const targetDays =
    profile.deliveryPace === '1-day'
      ? 1
      : profile.deliveryPace === '5-day'
        ? 5
        : profile.deliveryPace === '14-day'
          ? 14
          : 30;

  const eligibleForLive = allChapters.filter(
    (ch) => ch.isConfigBonusChapter || ch.targetStoreTypes.includes(profile.storeType)
  );

  const liveDays: GeneratedAcademyPlan['liveDays'] = [];

  if (targetDays === 1) {
    liveDays.push({
      dayNumber: 1,
      dayTitle: 'Day 1 · Complete Store Reset Intensive',
      chapters: eligibleForLive,
      focusNote: `All ${eligibleForLive.length} tailored chapters condensed into one high-priority action checklist.`,
    });
  } else if (targetDays === 5) {
    const dayLabels5 = [
      'Day 1 · Counter Speed & Shelf Clarity',
      'Day 2 · Staff Confidence & Customer Scripts',
      'Day 3 · Google Maps & WhatsApp Setup',
      'Day 4 · Margin-Safe Offers & Tax Clarity',
      'Day 5 · Cash, Stock Control & Weekly Rhythm',
    ];
    const perDay = Math.ceil(eligibleForLive.length / 5);
    for (let d = 0; d < 5; d++) {
      const slice = eligibleForLive.slice(d * perDay, (d + 1) * perDay);
      if (slice.length === 0) continue;
      liveDays.push({
        dayNumber: d + 1,
        dayTitle: dayLabels5[d] || `Day ${d + 1} · Execution`,
        chapters: slice,
      });
    }
  } else {
    // True 14-day or 30-day calendar schedule: interleave chapter execution + weekly review days
    let chIdx = 0;
    for (let d = 1; d <= targetDays; d++) {
      const isWeeklyReview = d % 7 === 0 || d === targetDays;
      if (isWeeklyReview && chIdx < eligibleForLive.length && d !== targetDays) {
        const recent = eligibleForLive.slice(Math.max(0, chIdx - 2), chIdx);
        liveDays.push({
          dayNumber: d,
          dayTitle: `Day ${d} · Weekly Audit & Habit Review`,
          chapters: recent.length > 0 ? recent : [eligibleForLive[0]],
          focusNote: 'Pause new changes: verify bills, cash drawer, expiry box & staff comfort from this week.',
        });
      } else if (chIdx < eligibleForLive.length) {
        const assigned = eligibleForLive[chIdx];
        liveDays.push({
          dayNumber: d,
          dayTitle: `Day ${d} · ${assigned.pillar}`,
          chapters: [assigned],
          focusNote: assigned.isConfigBonusChapter
            ? `Bonus config module: ${assigned.title}`
            : `Apply Chapter ${assigned.chapterNumber}: ${assigned.title}`,
        });
        chIdx++;
      } else {
        // Reinforcement & mastery days after all unique chapters are rolled out
        const reinforce = eligibleForLive[(d - 1) % eligibleForLive.length];
        liveDays.push({
          dayNumber: d,
          dayTitle:
            d === targetDays
              ? `Day ${d} · Graduation & Monthly P&L Audit`
              : `Day ${d} · Shop-Floor Reinforcement (${reinforce.pillar})`,
          chapters: [reinforce],
          focusNote:
            d === targetDays
              ? `Compare Day-${d} sales (${fmt(econ.dailySales)}/day baseline), shrinkage & pending credit.`
              : `Repeat & lock in the highest-impact steps from ${reinforce.title} with your team.`,
        });
      }
    }
  }

  const paceScheduleSummary =
    profile.deliveryPace === '1-day'
      ? `1-Day Crash keeps all ${allChapters.length} chapters in 1 intensive day-checklist.`
      : profile.deliveryPace === '5-day'
        ? `5-Day Plan bundles the ${allChapters.length} chapters into 5 focused sprint days.`
        : profile.deliveryPace === '14-day'
          ? `14-Day Plan spreads learning across 14 daily milestones with weekly review pauses.`
          : `30-Day Plan gives you the full ${coreWithFlags.length} core chapters + ${bonusChapters.length} bonus config modules stretched into 30 calm daily steps, 4 weekly audits, and Day-30 P&L graduation.`;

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
  const headlineSummary = `${paceLabel} for ${profile.maturityLevel} ${formatLabel(profile)} · ${localityDisplay} · ${profile.catchment} · ${profile.teamSize}`;

  const totalLiveSteps = liveDays.reduce(
    (sum, day) =>
      sum +
      day.chapters.reduce((cSum, ch) => cSum + ch.liveActionSteps.length, 0),
    0
  );

  return {
    profile: { ...profile, stateRegion: state, storeName: storeLabel },
    headlineSummary,
    paceScheduleSummary,
    coreChapterCount: coreWithFlags.length,
    bonusChapterCount: bonusChapters.length,
    totalConfigAdditions,
    localityBrief: computeLocalityRule(profile),
    whatsappTimingRule: computeWhatsappTiming(profile),
    complianceReminders: computeComplianceReminders(profile),
    chapters: allChapters,
    liveDays,
    customPromos,
    totalLiveSteps,
  };
}
