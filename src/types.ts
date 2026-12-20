export type StoreType = 'maligai' | 'supermarket';

export type GapCategory =
  | 'visibility'
  | 'whatsapp'
  | 'offers'
  | 'billing'
  | 'tax'
  | 'inventory'
  | 'staff'
  | 'daily_issue';

export type GapPriority = 'high' | 'medium' | 'low';
export type GapStatus = 'open' | 'in_progress' | 'resolved';
export type LearningTrack = 'owner_kb' | 'maligai_ops' | 'sales_psychology';

export type LanguageTone = 'english' | 'tanglish' | 'tamil';
export type DeliveryPace = '1-day' | '5-day' | '14-day' | '30-day';
export type StateRegion = 'Tamil Nadu' | 'Kerala' | 'Andhra Pradesh';

export interface StoreIntakeProfile {
  storeName: string;
  ownerName: string;
  storeType: StoreType;
  maturityLevel: string;
  stateRegion: StateRegion;
  districtTier: string;
  localityName: string;
  catchment: string;
  customerSegments: string[];
  peakRush: string[];
  competition: string[];
  storeArea: string;
  dailyBills: number;
  avgBillValue: number;
  billingTech: string[];
  categories: string[];
  headaches: string[];
  teamSize: string;
  staffExperience: string;
  staffGaps: string[];
  dailyLearningTime: string;
  registrations: string[];
  moneyWorries: string[];
  offerWillingness: string;
  digitalAssets: string[];
  topGoals: string[];
  languageTone: LanguageTone;
  deliveryPace: DeliveryPace;
}

export interface ClientBootcampRecord extends StoreIntakeProfile {
  id: string;
  ownerId: string;
  completedStepIds: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type RetailPillar =
  | 'Store Setup & Layout'
  | 'Sourcing & Pricing'
  | 'Tax & Compliance'
  | 'Operations & Billing'
  | 'Staff & Psychology'
  | 'Digital & Growth';

export interface DoDontPair {
  doThis: string;
  dontDoThis: string;
}

export interface ReferenceRow {
  label: string;
  value: string;
  note: string;
}

export interface TrainingChapter {
  id: string;
  chapterNumber: string;
  pillar: RetailPillar;
  title: string;
  subtitle: string;
  readMinutes: number;
  targetStoreTypes: StoreType[];
  overviewParagraphs: string[];
  workedExample?: {
    title: string;
    scenario: string;
    calculationSteps: string[];
    takeaway: string;
  };
  howToSteps: {
    stepTitle: string;
    detail: string;
  }[];
  dosAndDonts: DoDontPair[];
  referenceTitle: string;
  referenceRows: ReferenceRow[];
  edgeCases?: {
    situation: string;
    action: string;
  }[];
  glossaryTerms?: {
    tamilName: string;
    englishName: string;
    tanglishHint: string;
    visualCue: string;
    commonPacks: string;
  }[];
  scripts: Record<LanguageTone, string>;
  youtubeTopics: {
    title: string;
    language: 'Tamil' | 'English';
    searchQuery: string;
  }[];
  liveActionSteps: string[];
  matchRules: {
    maturities?: string[];
    headaches?: string[];
    staffExperiences?: string[];
    staffGaps?: string[];
    moneyWorries?: string[];
    missingDigitalAssets?: string[];
    goals?: string[];
    billingTech?: string[];
    categories?: string[];
    registrations?: string[];
    competition?: string[];
    teamSizes?: string[];
  };
}

export interface ConfigAdditionItem {
  id: string;
  triggerField: string;
  triggerValue: string;
  title: string;
  detail: string;
  actionStep?: string;
}

export interface PersonalizedChapter extends TrainingChapter {
  score: number;
  isTopMatch: boolean;
  whyRecommended: string;
  aiGenerated?: boolean;
  aiLoaded?: boolean;
  isConfigBonusChapter?: boolean;
  bonusTriggerLabel?: string;
  configAdditions?: ConfigAdditionItem[];
  configComputedMath?: {
    title: string;
    lines: string[];
    takeaway: string;
  };
}

export interface FestivalPromoIdea {
  id: string;
  occasion: string;
  timingHint: string;
  bundleName: string;
  offerMechanic: string;
  whatsappHook: Record<LanguageTone, string>;
}

export interface GeneratedAcademyPlan {
  profile: StoreIntakeProfile;
  headlineSummary: string;
  paceScheduleSummary: string;
  coreChapterCount: number;
  bonusChapterCount: number;
  totalConfigAdditions: number;
  localityBrief: string;
  whatsappTimingRule: string;
  complianceReminders: string[];
  chapters: PersonalizedChapter[];
  liveDays: {
    dayNumber: number;
    dayTitle: string;
    chapters: PersonalizedChapter[];
    focusNote?: string;
  }[];
  customPromos: FestivalPromoIdea[];
  totalLiveSteps: number;
  isAiGenerated?: boolean;
}

export type ContentSourceMode = 'library' | 'ai';

export interface AiChapterBlueprint {
  id: string;
  chapterNumber: string;
  pillar: RetailPillar;
  title: string;
  subtitle: string;
  readMinutes: number;
  isTopMatch: boolean;
  whyRecommended: string;
  liveActionSteps: string[];
}

export interface AiAcademyPlanPayload {
  headlineSummary: string;
  localityBrief: string;
  whatsappTimingRule: string;
  complianceReminders: string[];
  chapterBlueprints: AiChapterBlueprint[];
  customPromos: FestivalPromoIdea[];
}

// Keep legacy types needed by usePortalData
export interface StoreRecord {
  id: string;
  ownerId: string;
  name: string;
  storeType: StoreType;
  stage: string;
  posStatus: string;
  primaryGoal: string;
  whatsappNumber: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StoreGap {
  id: string;
  ownerId: string;
  storeId: string;
  title: string;
  category: GapCategory;
  priority: GapPriority;
  status: GapStatus;
  notes: string;
  actionPlan: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface FastBillRecord {
  id: string;
  ownerId: string;
  storeId: string;
  customerName: string;
  itemCount: number;
  itemsSummary: string;
  totalAmount: number;
  channel: 'counter' | 'whatsapp';
  createdAt?: unknown;
}

export interface LearningProgressRecord {
  ownerId: string;
  moduleId: string;
  track: LearningTrack;
  completed: boolean;
  confidenceScore: number;
  updatedAt?: unknown;
}

export interface MaligaiCatalogItem {
  id: string;
  name: string;
  tamilHint: string;
  category: 'Grains & Rice' | 'Dals & Pulses' | 'Oils & Ghee' | 'Spices & Masala' | 'Daily Fresh';
  baseUnitLabel: string;
  pricePerKgOrUnit: number;
  isWeightBased: boolean;
}

export interface OwnerKnowledgeModule {
  id: string;
  category: 'Tax & GST' | 'Offers & Margin' | 'Visibility & WhatsApp' | 'Inventory & Shrinkage';
  title: string;
  myth: string;
  fact: string;
  explanation: string;
  actionChecklist: string[];
  quizQuestion: string;
  quizOptions: string[];
  correctOptionIndex: number;
  quizTakeaway: string;
}

export interface ProductCheatItem {
  id: string;
  name: string;
  localTerms: string;
  packFormats: string;
  shelfTip: string;
  ifOutOfStock: string;
}

export interface PsychologyTip {
  id: string;
  title: string;
  fearThought: string;
  confidentReframe: string;
  microHabit: string;
}

export interface CustomerScenario {
  id: string;
  situation: string;
  customerMood: string;
  whyEmployeeFearsThis: string;
  options: {
    label: string;
    outcome: 'best' | 'okay' | 'avoid';
    feedback: string;
  }[];
  pocketScript: string;
}

export interface PlaybookIdea {
  id: string;
  storeType: StoreType;
  number: string;
  topic: string;
  title: string;
  whyItMatters: string;
  howToApply: string;
  quickTip: string;
}

export type PortalTab =
  | 'profiler'
  | 'training'
  | 'execution'
  | 'news'
  | 'jobs'
  | 'tools'
  | 'saved'
  | 'storesync'
  | 'storesync-docs';

export type RetailToolCategory =
  | 'POS & Billing'
  | 'Inventory & ERP'
  | 'Credit & Ledger'
  | 'UPI & Payments'
  | 'GST & Compliance'
  | 'WhatsApp & Local Growth'
  | 'Accounting & Tax'
  | 'Hardware & Backup';

export type RetailToolScale =
  | 'Small Shop'
  | 'Growing Store'
  | 'Supermarket'
  | 'Multi-Branch'
  | 'All Sizes';

export type RetailToolPricing = 'Free' | 'Freemium' | 'Paid' | 'Open Source';

export interface RetailTool {
  id: string;
  name: string;
  tagline: string;
  category: RetailToolCategory;
  scale: RetailToolScale;
  pricing: RetailToolPricing;
  url: string;
  docsUrl?: string;
  isBrickNative?: boolean;
  source: string;
  summary: string;
  bestFor: string;
  addedAt: string;
  tags: string[];
}

export interface StoreSyncCommitItem {
  sha: string;
  date: string;
  message: string;
  url: string;
}

export interface StoreSyncRepoSnapshot {
  repoUrl: string;
  resolvedFromUrl?: string;
  repoName: string;
  defaultBranch: string;
  description: string;
  latestCommitSha: string;
  latestCommitDate: string;
  latestCommitMessage: string;
  checkedAt: string;
  recentUpdates: StoreSyncCommitItem[];
  sourceMode: 'live-github' | 'seed';
}

export type NewsRegionScope =
  | 'Tamil Nadu'
  | 'South India'
  | 'India Business'
  | 'Global'
  | 'Evergreen Classics';

export interface RetailArticle {
  id: string;
  title: string;
  url: string;
  domain: string;
  source: string;
  region: NewsRegionScope;
  kind: 'news' | 'classic';
  publishedAt: string;
  ageLabel: string;
  summary: string;
  points: number;
  tags: string[];
  evergreen?: boolean;
}

export type RetailJobRole =
  | 'Store Manager'
  | 'Cashier & Billing'
  | 'Floor & Inventory'
  | 'Warehouse & Ops'
  | 'Procurement & Category';

export interface RetailJob {
  id: string;
  title: string;
  company: string;
  location: string;
  stateFocus: 'Tamil Nadu' | 'Kerala' | 'Andhra Pradesh' | 'South India' | 'India';
  roleType: RetailJobRole;
  url: string;
  searchUrl?: string;
  source: string;
  publishedAt: string;
  summary: string;
  payHint?: string;
  experience?: string;
  shiftType?: string;
  skills?: string[];
  howToApply?: string;
}

export interface BrickChapterUpdate {
  id: string;
  chapterId: string;
  chapterNumber: string;
  title: string;
  takeaway: string;
  actionHint: string;
  sourceArticleTitle: string;
  sourceUrl: string;
  addedAt: string;
}

export type SetupGrowthField =
  | 'headaches'
  | 'competition'
  | 'topGoals'
  | 'digitalAssets';

export interface BrickSetupGrowthItem {
  id: string;
  field: SetupGrowthField;
  optionLabel: string;
  rationale: string;
  addedAt: string;
}

export interface BrickEvolutionLogEntry {
  date: string;
  summary: string;
  articlesScanned: number;
  updatesAdded: number;
}

export interface BrickEngineSnapshot {
  version: number;
  lastUpdatedAt: string;
  lastChapterEvolutionAt: string;
  sourceMode: 'live-server' | 'gist' | 'daily-snapshot' | 'seed';
  gistConfigured: boolean;
  articles: RetailArticle[];
  jobs: RetailJob[];
  tools: RetailTool[];
  storesync?: StoreSyncRepoSnapshot;
  chapterUpdates: BrickChapterUpdate[];
  setupGrowth: BrickSetupGrowthItem[];
  evolutionLog: BrickEvolutionLogEntry[];
}

export interface SavedArticleRecord {
  id: string;
  ownerId: string;
  itemId: string;
  kind: 'news' | 'classic' | 'job' | 'tool';
  title: string;
  url: string;
  source: string;
  regionOrCompany: string;
  summary: string;
  publishedAt: string;
  savedAt?: unknown;
}

export interface SavedAiNoteRecord {
  id: string;
  ownerId: string;
  chapterId: string;
  chapterTitle: string;
  snippetType: 'takeaway' | 'script' | 'example' | 'field-update';
  content: string;
  stateRegion: string;
  sourceMode: ContentSourceMode;
  savedAt?: unknown;
}

