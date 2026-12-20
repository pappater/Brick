import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { BRICK_ENGINE_SEED } from '../src/data/brickEngineSeed';
import type {
  BrickChapterUpdate,
  BrickEngineSnapshot,
  BrickSetupGrowthItem,
  NewsRegionScope,
  RetailArticle,
  RetailJob,
  RetailJobRole,
  RetailTool,
  RetailToolCategory,
  RetailToolScale,
  StoreSyncRepoSnapshot,
} from '../src/types';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const SNAPSHOT_FILE = path.join(ROOT_DIR, 'public', 'data', 'brick-engine.json');

const FETCH_TIMEOUT_MS = 9000;
const AUTO_REFRESH_INTERVAL_MS = 4 * 60 * 60 * 1000; // 4 hours on visit

let memoryCache: { snapshot: BrickEngineSnapshot; loadedAt: number } | null = null;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getGistConfig(): { gistId: string; token: string } {
  return {
    gistId: (process.env.BRICK_GIST_ID || '').trim(),
    token: (process.env.BRICK_GIST_TOKEN || process.env.GITHUB_GIST_TOKEN || '').trim(),
  };
}

function decodeXmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block: string, tag: string): string {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = block.match(re);
  return m ? decodeXmlEntities(m[1]) : '';
}

function canonicalizeUrl(rawUrl: string): string {
  try {
    const u = new URL(rawUrl.trim());
    const removeParams = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'oc', 'ved', 'usg', 'ref'];
    removeParams.forEach((p) => u.searchParams.delete(p));
    u.hash = '';
    const str = u.toString().replace(/^http:\/\//i, 'https://').replace(/\/+$/, '');
    return str;
  } catch {
    return rawUrl.trim().toLowerCase();
  }
}

function tokenizeTitle(title: string): string[] {
  const stop = new Set(['the', 'and', 'for', 'with', 'from', 'that', 'this', 'into', 'over', 'amid', 'india', 'news', 'retail']);
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stop.has(w));
}

function areTitlesSimilar(a: string, b: string): boolean {
  const normA = a.toLowerCase().replace(/[^a-z0-9]/g, '');
  const normB = b.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!normA || !normB) return false;
  if (normA === normB || normA.includes(normB) || normB.includes(normA)) {
    return true;
  }
  const tokensA = new Set(tokenizeTitle(a));
  const tokensB = new Set(tokenizeTitle(b));
  if (tokensA.size === 0 || tokensB.size === 0) return false;
  let overlap = 0;
  for (const t of tokensA) {
    if (tokensB.has(t)) overlap++;
  }
  const union = tokensA.size + tokensB.size - overlap;
  return union > 0 && overlap / union >= 0.62;
}

export function formatAgeLabel(isoOrDate: string, evergreen?: boolean): string {
  if (evergreen) return 'Evergreen';
  const ts = Date.parse(isoOrDate);
  if (Number.isNaN(ts)) return 'Recent';
  const diffHours = Math.max(1, Math.round((Date.now() - ts) / (1000 * 60 * 60)));
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.round(diffHours / 24);
  if (diffDays <= 30) return `${diffDays}d ago`;
  const diffMonths = Math.round(diffDays / 30);
  return `${diffMonths}mo ago`;
}

function extractDomain(rawUrl: string, fallbackSource: string): string {
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.replace(/^www\./, '');
    if (host === 'news.google.com' && fallbackSource) {
      return fallbackSource.toLowerCase().replace(/[^a-z0-9]+/g, '') + '.in';
    }
    return host;
  } catch {
    return 'news.google.com';
  }
}

function inferTagsAndSummary(
  title: string,
  region: NewsRegionScope,
  source: string
): { summary: string; tags: string[]; points: number } {
  const lower = title.toLowerCase();
  const tags: string[] = [region];
  let summary = `Key retail briefing from ${source} relevant to daily margin, stocking, and neighborhood store decisions.`;
  let points = region === 'Tamil Nadu' ? 88 : region === 'South India' ? 84 : region === 'India Business' ? 82 : 76;

  if (lower.includes('gst') || lower.includes('tax') || lower.includes('fssai')) {
    tags.push('Compliance');
    summary = 'Check GST slab billing or FSSAI pack labelling discipline so your counter stays audit-ready without penalty risk.';
    points += 6;
  } else if (lower.includes('dmart') || lower.includes('reliance') || lower.includes('jiomart') || lower.includes('supermarket')) {
    tags.push('Modern Trade');
    summary = 'Track how large chains adjust private-label pricing, bulk sourcing, and floor efficiency to protect your local store margin.';
    points += 7;
  } else if (lower.includes('quick commerce') || lower.includes('blinkit') || lower.includes('zepto') || lower.includes('instamart') || lower.includes('delivery')) {
    tags.push('Quick Commerce');
    summary = 'Protect local repeat customers with fixed WhatsApp batch delivery windows, zero hidden fees, and custom loose-gram packs.';
    points += 8;
  } else if (lower.includes('upi') || lower.includes('rbi') || lower.includes('credit') || lower.includes('loan') || lower.includes('payment')) {
    tags.push('UPI & Cash Flow');
    summary = 'Clean current-account UPI settlements turn everyday counter sales into verifiable creditworthiness for low-cost working capital.';
    points += 5;
  } else if (lower.includes('inflation') || lower.includes('price') || lower.includes('tomato') || lower.includes('onion') || lower.includes('dal') || lower.includes('rice') || lower.includes('oil')) {
    tags.push('Commodity Rates');
    summary = 'Adjust weekly loose-staple buffer stock and pre-pack combo rates early when mandi prices swing.';
    points += 7;
  } else if (lower.includes('fmcg') || lower.includes('rural') || lower.includes('consumer') || lower.includes('demand')) {
    tags.push('FMCG Demand');
    summary = 'Watch pack-size demand shifts (₹10 sachets vs 1kg value packs) to balance fast-turning shelf space.';
    points += 4;
  }

  return { summary, tags: Array.from(new Set(tags)).slice(0, 3), points };
}

async function fetchRssItems(queryText: string): Promise<
  { title: string; cleanTitle: string; link: string; pubDate: string; source: string }[]
> {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(queryText)}&hl=en-IN&gl=IN&ceid=IN:en`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'BrickRetailEngine/1.0 (+https://github.com)' },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const itemMatches = xml.match(/<item>([\s\S]*?)<\/item>/gi) || [];
    return itemMatches.slice(0, 10).map((block) => {
      const rawTitle = extractTag(block, 'title');
      const link = extractTag(block, 'link');
      const pubDate = extractTag(block, 'pubDate');
      const sourceTag = extractTag(block, 'source');
      const parts = rawTitle.split(' - ');
      const source =
        sourceTag || (parts.length > 1 ? parts[parts.length - 1].trim() : 'Retail News');
      const cleanTitle =
        parts.length > 1 ? parts.slice(0, -1).join(' - ').trim() : rawTitle.trim();
      return {
        title: rawTitle,
        cleanTitle,
        link,
        pubDate: pubDate ? new Date(pubDate).toISOString() : new Date().toISOString(),
        source,
      };
    });
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

function makeStableId(prefix: string, seed: string): string {
  const slug = seed
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return `${prefix}-${slug || 'item'}-${hash.toString(36)}`;
}

export function deduplicateArticles(items: RetailArticle[]): RetailArticle[] {
  const seenUrls = new Set<string>();
  const kept: RetailArticle[] = [];

  // Sort evergreen/newest higher so best canonical item survives deduplication
  const sorted = [...items].sort((a, b) => {
    if (Boolean(a.evergreen) !== Boolean(b.evergreen)) {
      return a.evergreen ? 1 : -1;
    }
    const ta = Date.parse(a.publishedAt) || 0;
    const tb = Date.parse(b.publishedAt) || 0;
    if (tb !== ta) return tb - ta;
    return (b.points || 0) - (a.points || 0);
  });

  for (const item of sorted) {
    if (!item.title || !item.url) continue;
    const cUrl = canonicalizeUrl(item.url);
    if (seenUrls.has(cUrl)) continue;
    if (kept.some((existing) => areTitlesSimilar(existing.title, item.title))) continue;

    seenUrls.add(cUrl);
    kept.push({
      ...item,
      ageLabel: formatAgeLabel(item.publishedAt, item.evergreen),
    });
  }

  // Keep fresh news first (up to 40) + up to 24 evergreen classics
  const freshNews = kept.filter((a) => a.kind === 'news').slice(0, 40);
  const classics = kept.filter((a) => a.kind === 'classic').slice(0, 24);
  return [...freshNews, ...classics];
}

export function deduplicateJobs(jobs: RetailJob[]): RetailJob[] {
  const seen = new Set<string>();
  const out: RetailJob[] = [];

  const sorted = [...jobs].sort(
    (a, b) => (Date.parse(b.publishedAt) || 0) - (Date.parse(a.publishedAt) || 0)
  );

  for (const job of sorted) {
    if (!job.title || !job.company) continue;
    const key = `${job.company.toLowerCase()}::${job.title.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 40)}`;
    if (seen.has(key)) continue;
    if (out.some((x) => x.company === job.company && areTitlesSimilar(x.title, job.title))) {
      continue;
    }
    seen.add(key);
    out.push(job);
  }
  return out.slice(0, 40);
}

export function deduplicateTools(tools: RetailTool[]): RetailTool[] {
  const seen = new Set<string>();
  const out: RetailTool[] = [];

  // Always keep StoreSync featured first if present
  const sorted = [...tools].sort((a, b) => {
    if (Boolean(a.isBrickNative) !== Boolean(b.isBrickNative)) {
      return a.isBrickNative ? -1 : 1;
    }
    return (Date.parse(b.addedAt) || 0) - (Date.parse(a.addedAt) || 0);
  });

  for (const tool of sorted) {
    if (!tool.name || !tool.url) continue;
    const key = tool.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const urlKey = canonicalizeUrl(tool.url);
    if (seen.has(key) || (urlKey && seen.has(`u:${urlKey}`))) continue;
    seen.add(key);
    if (urlKey && !tool.url.startsWith('/')) seen.add(`u:${urlKey}`);
    out.push(tool);
  }
  return out.slice(0, 50);
}

const STORESYNC_REPO_OWNER = 'pappater';
const STORESYNC_PRIMARY_REPO = 'StoreSync';
const STORESYNC_FALLBACK_REPO = 'StoreSync_One';

async function fetchGithubRepoAndCommits(
  repoName: string,
  headers: Record<string, string>,
  signal: AbortSignal
) {
  const [repoRes, commitsRes] = await Promise.all([
    fetch(`https://api.github.com/repos/${STORESYNC_REPO_OWNER}/${repoName}`, {
      headers,
      signal,
    }),
    fetch(
      `https://api.github.com/repos/${STORESYNC_REPO_OWNER}/${repoName}/commits?per_page=5`,
      {
        headers,
        signal,
      }
    ),
  ]);
  if (!repoRes.ok || !commitsRes.ok) return null;
  const repoData = (await repoRes.json()) as {
    html_url?: string;
    full_name?: string;
    default_branch?: string;
    description?: string;
  };
  const commitsData = (await commitsRes.json()) as {
    sha?: string;
    html_url?: string;
    commit?: {
      author?: { date?: string };
      message?: string;
    };
  }[];
  if (!Array.isArray(commitsData) || commitsData.length === 0) return null;
  return { repoData, commitsData };
}

async function fetchStoreSyncRepoSnapshot(
  fallback?: StoreSyncRepoSnapshot
): Promise<StoreSyncRepoSnapshot> {
  const base = fallback || BRICK_ENGINE_SEED.storesync!;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'BrickRetailEngine/1.0',
    };
    const token = (
      process.env.BRICK_GIST_TOKEN ||
      process.env.GITHUB_GIST_TOKEN ||
      process.env.GITHUB_TOKEN ||
      ''
    ).trim();
    if (token) headers.Authorization = `Bearer ${token}`;

    // Always try the user's primary repo (pappater/StoreSync) first.
    const primaryResult = await fetchGithubRepoAndCommits(
      STORESYNC_PRIMARY_REPO,
      headers,
      controller.signal
    );
    const usedFallback = !primaryResult;
    const result =
      primaryResult ||
      (await fetchGithubRepoAndCommits(STORESYNC_FALLBACK_REPO, headers, controller.signal));

    if (!result) {
      return {
        ...base,
        repoUrl: `https://github.com/${STORESYNC_REPO_OWNER}/${STORESYNC_PRIMARY_REPO}`,
        repoName: `${STORESYNC_REPO_OWNER}/${STORESYNC_PRIMARY_REPO}`,
        checkedAt: new Date().toISOString(),
      };
    }

    const activeRepoName = usedFallback ? STORESYNC_FALLBACK_REPO : STORESYNC_PRIMARY_REPO;
    const recentUpdates = result.commitsData.slice(0, 5).map((c) => {
      const sha = String(c.sha || '').slice(0, 7);
      const message = String(c.commit?.message || 'Repository update').split('\n')[0];
      return {
        sha,
        date: String(c.commit?.author?.date || new Date().toISOString()),
        message,
        url:
          c.html_url ||
          `https://github.com/${STORESYNC_REPO_OWNER}/${activeRepoName}/commit/${sha}`,
      };
    });

    const latest = recentUpdates[0];
    return {
      repoUrl: `https://github.com/${STORESYNC_REPO_OWNER}/${STORESYNC_PRIMARY_REPO}`,
      repoName: `${STORESYNC_REPO_OWNER}/${STORESYNC_PRIMARY_REPO}`,
      resolvedFromUrl: usedFallback
        ? `https://github.com/${STORESYNC_REPO_OWNER}/${STORESYNC_FALLBACK_REPO}`
        : undefined,
      defaultBranch: result.repoData.default_branch || base.defaultBranch,
      description: result.repoData.description || base.description,
      latestCommitSha: latest.sha,
      latestCommitDate: latest.date,
      latestCommitMessage: latest.message,
      checkedAt: new Date().toISOString(),
      recentUpdates,
      sourceMode: 'live-github',
    };
  } catch {
    return {
      ...base,
      repoUrl: `https://github.com/${STORESYNC_REPO_OWNER}/${STORESYNC_PRIMARY_REPO}`,
      repoName: `${STORESYNC_REPO_OWNER}/${STORESYNC_PRIMARY_REPO}`,
      checkedAt: new Date().toISOString(),
    };
  } finally {
    clearTimeout(timer);
  }
}

function classifyDiscoveredTool(title: string): {
  category: RetailToolCategory;
  scale: RetailToolScale;
  tags: string[];
} {
  const lower = title.toLowerCase();
  let category: RetailToolCategory = 'POS & Billing';
  let scale: RetailToolScale = 'All Sizes';
  const tags: string[] = ['Retail Tool'];

  if (lower.includes('whatsapp') || lower.includes('maps') || lower.includes('marketing')) {
    category = 'WhatsApp & Local Growth';
    tags.push('Growth');
  } else if (lower.includes('upi') || lower.includes('soundbox') || lower.includes('payment') || lower.includes('qr')) {
    category = 'UPI & Payments';
    tags.push('Payments');
  } else if (lower.includes('gst') || lower.includes('fssai') || lower.includes('tax') || lower.includes('compliance')) {
    category = 'GST & Compliance';
    tags.push('Compliance');
  } else if (lower.includes('inventory') || lower.includes('erp') || lower.includes('warehouse')) {
    category = 'Inventory & ERP';
    scale = 'Growing Store';
    tags.push('Inventory');
  } else if (lower.includes('udhar') || lower.includes('khata') || lower.includes('credit') || lower.includes('ledger')) {
    category = 'Credit & Ledger';
    scale = 'Small Shop';
    tags.push('Credit');
  } else if (lower.includes('accounting') || lower.includes('tally') || lower.includes('bookkeeping')) {
    category = 'Accounting & Tax';
    tags.push('Accounting');
  }

  return { category, scale, tags };
}

function classifyJobCompany(title: string): {
  company: string;
  roleType: RetailJobRole;
  stateFocus: RetailJob['stateFocus'];
  location: string;
} {
  const lower = title.toLowerCase();
  let company = 'Modern Retail Chain';
  if (lower.includes('dmart') || lower.includes('avenue supermarts')) company = 'DMart (Avenue Supermarts)';
  else if (lower.includes('reliance digital')) company = 'Reliance Digital';
  else if (lower.includes('jiomart') || lower.includes('reliance smart')) company = 'Reliance Smart / JioMart Retail';
  else if (lower.includes('reliance')) company = 'Reliance Retail';
  else if (lower.includes('spencer')) company = "Spencer's Retail";
  else if (lower.includes('more retail') || lower.includes('more supermarket')) company = 'More Retail';
  else if (lower.includes('lulu')) company = 'LuLu Hypermarket';
  else if (lower.includes('ratnadeep')) company = 'Ratnadeep Supermarket';
  else if (lower.includes('croma')) company = 'Croma (Tata)';
  else if (lower.includes('zudio') || lower.includes('trent') || lower.includes('westside')) company = 'Trent / Zudio';
  else if (lower.includes('bigbasket') || lower.includes('bbnow')) company = 'BigBasket (BBNow)';
  else if (lower.includes('instamart') || lower.includes('swiggy')) company = 'Swiggy Instamart';
  else if (lower.includes('blinkit')) company = 'Blinkit';
  else if (lower.includes('zepto')) company = 'Zepto';
  else if (lower.includes('metro')) company = 'Metro Wholesale';
  else if (lower.includes('nilgiris') || lower.includes('heritage')) company = 'Nilgiris / Heritage Fresh';

  let roleType: RetailJobRole = 'Floor & Inventory';
  if (lower.includes('manager') || lower.includes('lead') || lower.includes('supervisor')) {
    roleType = 'Store Manager';
  } else if (lower.includes('cashier') || lower.includes('billing') || lower.includes('pos')) {
    roleType = 'Cashier & Billing';
  } else if (lower.includes('warehouse') || lower.includes('picker') || lower.includes('hub') || lower.includes('supply')) {
    roleType = 'Warehouse & Ops';
  } else if (lower.includes('procurement') || lower.includes('buyer') || lower.includes('category')) {
    roleType = 'Procurement & Category';
  }

  let stateFocus: RetailJob['stateFocus'] = 'India';
  let location = 'Pan-India & Metro Hubs';
  if (lower.includes('chennai') || lower.includes('coimbatore') || lower.includes('madurai') || lower.includes('tamil nadu')) {
    stateFocus = 'Tamil Nadu';
    location = 'Tamil Nadu Stores';
  } else if (lower.includes('kochi') || lower.includes('trivandrum') || lower.includes('kerala') || lower.includes('kozhikode')) {
    stateFocus = 'Kerala';
    location = 'Kerala Stores';
  } else if (lower.includes('vijayawada') || lower.includes('vizag') || lower.includes('visakhapatnam') || lower.includes('andhra')) {
    stateFocus = 'Andhra Pradesh';
    location = 'Andhra Pradesh Stores';
  } else if (lower.includes('south') || lower.includes('bengaluru') || lower.includes('hyderabad')) {
    stateFocus = 'South India';
    location = 'South India Cluster';
  }

  return { company, roleType, stateFocus, location };
}

function synthesizeKnowledgeGrowth(
  articles: RetailArticle[],
  existingUpdates: BrickChapterUpdate[],
  existingSetup: BrickSetupGrowthItem[]
): {
  newUpdates: BrickChapterUpdate[];
  newSetupItems: BrickSetupGrowthItem[];
} {
  const newUpdates: BrickChapterUpdate[] = [];
  const newSetupItems: BrickSetupGrowthItem[] = [];
  const nowIso = new Date().toISOString();

  const patterns: {
    keywords: string[];
    chapterId: string;
    chapterNumber: string;
    title: string;
    takeaway: string;
    actionHint: string;
    setupField?: BrickSetupGrowthItem['field'];
    setupOption?: string;
    setupRationale?: string;
  }[] = [
    {
      keywords: ['gst', 'fssai', 'plastic', 'tax', 'compliance'],
      chapterId: 'ch-05-tn-compliance-gst',
      chapterNumber: '05',
      title: 'Loose Pre-Pack Date Stamps & Carry-Bag Compliance Check',
      takeaway: 'Recent municipal and food-safety drives prioritize clear packed-date labels on store-sealed staples and compliant non-plastic carry bags.',
      actionHint: 'Check all store-packed 500g/1kg dal pouches this week for shop name, weight, and packed-month stamp.',
      setupField: 'headaches',
      setupOption: 'FSSAI packaging / plastic compliance worries',
      setupRationale: 'Added automatically from regulatory retail news scanning.',
    },
    {
      keywords: ['quick commerce', 'blinkit', 'zepto', 'instamart', '10-minute', 'delivery'],
      chapterId: 'ch-18-delivery-packaging-recovery',
      chapterNumber: '18',
      title: 'Beat 10-Min Apps With Fixed Batch Windows & Loose-Gram Trust',
      takeaway: 'Neighborhood stores keep family orders by eliminating surge/handling fees and offering custom loose weights unavailable on dark-store apps.',
      actionHint: 'Pin a morning 11 AM & evening 6 PM zero-fee WhatsApp delivery notice at your billing desk.',
      setupField: 'competition',
      setupOption: 'Hyperlocal dark stores (Blinkit / Zepto / Instamart)',
      setupRationale: 'Evolved from Tier-1 & Tier-2 South India quick-commerce expansion news.',
    },
    {
      keywords: ['private label', 'dmart', 'reliance', 'margin', 'staples'],
      chapterId: 'ch-03-sourcing-wholesale',
      chapterNumber: '03',
      title: 'In-House Graded Staple Packs Lift Margin to 18–24%',
      takeaway: 'Organized chains grow gross profit on unbranded pulses, poha, and spices; single-store owners can mirror this with sieved, clean-sealed house packs.',
      actionHint: 'Display 3 house-graded staple pouches right beside national brands at eye level.',
      setupField: 'topGoals',
      setupOption: 'Launch store-brand 1kg staple packs',
      setupRationale: 'Evolved from modern-trade private label margin analysis.',
    },
    {
      keywords: ['upi', 'rbi', 'credit', 'digital payment', 'working capital'],
      chapterId: 'ch-11-cash-upi-udhar',
      chapterNumber: '11',
      title: 'Clean UPI Ledger Flows Unlock Lower-Cost Bank Credit',
      takeaway: 'Consolidating counter QR settlements into a primary business account replaces expensive informal borrowing during festival stocking.',
      actionHint: 'Reconcile UPI soundbox totals with drawer cash every night at closing.',
      setupField: 'digitalAssets',
      setupOption: 'Dedicated business current account + QR soundbox',
      setupRationale: 'Evolved from RBI & UPI merchant credit updates.',
    },
    {
      keywords: ['inflation', 'tomato', 'onion', 'dal', 'pulse', 'oil', 'mandi', 'wholesale'],
      chapterId: 'ch-04-pricing-offers',
      chapterNumber: '04',
      title: 'Weekly Mandi Price Swing Shield for Thin-Margin Staples',
      takeaway: 'Volatile edible oil and dal wholesale rates compress fixed-MRP cash flow unless buffer stock is bought on 7–10 day cycles.',
      actionHint: 'Track top 8 cooking staples every Monday morning and update loose-bin rate tags immediately.',
      setupField: 'topGoals',
      setupOption: 'Track weekly mandi rate swings on top 10 staples',
      setupRationale: 'Added from commodity & wholesale inflation market news.',
    },
    {
      keywords: ['fmcg', 'sachet', 'small pack', 'rural', 'urban', 'demand', 'shrinkage', 'expiry'],
      chapterId: 'ch-10-fifo-inventory',
      chapterNumber: '10',
      title: 'Balance ₹10 Trial Packs With Salary-Week Value Pouches',
      takeaway: 'Fresh demand cycles show shoppers buying smaller mid-month packs while saving larger family packs for 1st–7th salary week.',
      actionHint: 'Move 2-month slow-moving packs to front-counter combo clearance before expiry hits 30 days.',
      setupField: 'headaches',
      setupOption: 'Fast-moving vs slow-pack cash lockup',
      setupRationale: 'Added from FMCG pack-size & consumer demand tracking.',
    },
  ];

  const candidatePool = articles.slice(0, 18);

  for (const rule of patterns) {
    const matchedArticle = candidatePool.find((art) => {
      const text = `${art.title} ${art.summary}`.toLowerCase();
      return rule.keywords.some((kw) => text.includes(kw));
    });
    if (!matchedArticle) continue;

    const alreadyHasChapterUpdate = existingUpdates.some(
      (u) =>
        u.chapterId === rule.chapterId &&
        (areTitlesSimilar(u.title, rule.title) || u.title === rule.title)
    );
    if (!alreadyHasChapterUpdate) {
      newUpdates.push({
        id: makeStableId('upd', `${rule.chapterId}-${rule.title}`),
        chapterId: rule.chapterId,
        chapterNumber: rule.chapterNumber,
        title: rule.title,
        takeaway: rule.takeaway,
        actionHint: rule.actionHint,
        sourceArticleTitle: matchedArticle.title,
        sourceUrl: matchedArticle.url,
        addedAt: nowIso,
      });
    }

    if (rule.setupField && rule.setupOption) {
      const alreadyHasSetup = existingSetup.some(
        (s) =>
          s.field === rule.setupField &&
          s.optionLabel.toLowerCase() === rule.setupOption!.toLowerCase()
      );
      if (!alreadyHasSetup) {
        newSetupItems.push({
          id: makeStableId('sg', `${rule.setupField}-${rule.setupOption}`),
          field: rule.setupField,
          optionLabel: rule.setupOption,
          rationale: rule.setupRationale || 'Added by Brick Engine daily scan.',
          addedAt: nowIso,
        });
      }
    }
  }

  return { newUpdates, newSetupItems };
}

async function readSnapshotFromGist(): Promise<BrickEngineSnapshot | null> {
  const { gistId, token } = getGistConfig();
  if (!gistId) return null;
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'BrickRetailEngine/1.0',
    };
    if (token) headers.Authorization = `Bearer ${token}`;

    const res = await fetch(`https://api.github.com/gists/${gistId}`, { headers });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      files?: Record<string, { content?: string }>;
    };
    const raw = data.files?.['brick-engine.json']?.content;
    if (!raw) return null;
    const parsed = JSON.parse(raw) as BrickEngineSnapshot;
    if (!Array.isArray(parsed.articles) || !Array.isArray(parsed.jobs)) return null;
    return {
      ...parsed,
      sourceMode: 'gist',
      gistConfigured: true,
    };
  } catch {
    return null;
  }
}

async function writeSnapshotToGist(snapshot: BrickEngineSnapshot): Promise<boolean> {
  const { gistId, token } = getGistConfig();
  if (!gistId || !token) return false;

  const articlesMd = [
    `# Brick Retail Intelligence Digest (${snapshot.lastUpdatedAt.slice(0, 10)})`,
    '',
    ...snapshot.articles.slice(0, 30).map(
      (a, idx) =>
        `${idx + 1}. **[${a.region}]** [${a.title}](${a.url}) (${a.source}) — ${a.summary}`
    ),
  ].join('\n');

  const jobsMd = [
    `# Brick Retail Jobs Directory (${snapshot.lastUpdatedAt.slice(0, 10)})`,
    '',
    ...snapshot.jobs.map(
      (j, idx) =>
        `${idx + 1}. **${j.company}** — ${j.title} (${j.location}) · [Apply / Careers](${j.url})`
    ),
  ].join('\n');

  const toolsMd = [
    `# Brick Retail Tools Directory (${snapshot.lastUpdatedAt.slice(0, 10)})`,
    '',
    ...(snapshot.tools || []).map(
      (t, idx) =>
        `${idx + 1}. **${t.name}** (${t.category} · ${t.scale} · ${t.pricing}) — ${t.tagline} · [Open](${t.url})`
    ),
    '',
    ...(snapshot.storesync
      ? [
          `## StoreSync Repo Watch (${snapshot.storesync.repoName})`,
          `Latest commit: \`${snapshot.storesync.latestCommitSha}\` — ${snapshot.storesync.latestCommitMessage} (${snapshot.storesync.latestCommitDate.slice(0, 10)})`,
        ]
      : []),
  ].join('\n');

  try {
    const res = await fetch(`https://api.github.com/gists/${gistId}`, {
      method: 'PATCH',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'BrickRetailEngine/1.0',
      },
      body: JSON.stringify({
        description: `Brick Engine Daily Snapshot · Updated ${snapshot.lastUpdatedAt.slice(0, 10)}`,
        files: {
          'brick-engine.json': { content: JSON.stringify(snapshot, null, 2) },
          'brick-articles.md': { content: articlesMd },
          'brick-jobs.md': { content: jobsMd },
          'brick-tools.md': { content: toolsMd },
        },
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function readSnapshotFromDisk(): BrickEngineSnapshot {
  try {
    if (fs.existsSync(SNAPSHOT_FILE)) {
      const raw = fs.readFileSync(SNAPSHOT_FILE, 'utf8');
      const parsed = JSON.parse(raw) as BrickEngineSnapshot;
      if (Array.isArray(parsed.articles) && Array.isArray(parsed.jobs)) {
        return {
          ...BRICK_ENGINE_SEED,
          ...parsed,
          articles: deduplicateArticles(parsed.articles),
          jobs: deduplicateJobs(parsed.jobs),
          tools: deduplicateTools([
            ...(BRICK_ENGINE_SEED.tools || []),
            ...(Array.isArray(parsed.tools) ? parsed.tools : []),
          ]),
          storesync: parsed.storesync || BRICK_ENGINE_SEED.storesync,
        };
      }
    }
  } catch {
    // ignore corrupted file and fall back to seed
  }
  return { ...BRICK_ENGINE_SEED };
}

export function writeSnapshotToDisk(snapshot: BrickEngineSnapshot): void {
  try {
    fs.mkdirSync(path.dirname(SNAPSHOT_FILE), { recursive: true });
    fs.writeFileSync(SNAPSHOT_FILE, JSON.stringify(snapshot, null, 2), 'utf8');
  } catch (err) {
    console.warn('Unable to write brick-engine.json to disk:', err);
  }
}

async function fetchGeminiGroundedDigest(): Promise<{
  chapterUpdate?: BrickChapterUpdate;
  setupGrowth?: BrickSetupGrowthItem;
} | null> {
  const ai = getGeminiClient();
  if (!ai) return null;

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input:
        'Search recent Indian retail, kirana, supermarket, GST, and FMCG business news from Tamil Nadu, South India, and India. ' +
        'Return ONLY raw JSON (no markdown fences) with keys: ' +
        '{"chapterId":"ch-01..ch-18","chapterNumber":"01..18","title":"...","takeaway":"1-2 sentences for small shop owners","actionHint":"1 concrete counter step","setupField":"headaches|competition|topGoals|digitalAssets","setupOption":"short option label <= 55 chars","setupRationale":"short reason"}.',
      tools: [{ type: 'google_search' }],
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const raw = (interaction.output_text || '').trim();
    const cleaned = raw.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) return null;

    const parsed = JSON.parse(match[0]) as {
      chapterId?: string;
      chapterNumber?: string;
      title?: string;
      takeaway?: string;
      actionHint?: string;
      setupField?: BrickSetupGrowthItem['field'];
      setupOption?: string;
      setupRationale?: string;
    };

    const nowIso = new Date().toISOString();
    const chapterUpdate: BrickChapterUpdate | undefined =
      parsed.title && parsed.takeaway && parsed.actionHint
        ? {
            id: makeStableId('upd-ai', parsed.title),
            chapterId: /^ch-\d{2}$/.test(parsed.chapterId || '') ? parsed.chapterId! : 'ch-17',
            chapterNumber: /^\d{2}$/.test(parsed.chapterNumber || '') ? parsed.chapterNumber! : '17',
            title: parsed.title.slice(0, 120),
            takeaway: parsed.takeaway.slice(0, 320),
            actionHint: parsed.actionHint.slice(0, 240),
            sourceArticleTitle: 'Gemini Live Web Grounding Digest',
            sourceUrl: 'https://news.google.com/search?q=India+retail+kirana+FMCG+business',
            addedAt: nowIso,
          }
        : undefined;

    const validFields = new Set(['headaches', 'competition', 'topGoals', 'digitalAssets']);
    const setupGrowth: BrickSetupGrowthItem | undefined =
      parsed.setupField &&
      validFields.has(parsed.setupField) &&
      parsed.setupOption
        ? {
            id: makeStableId('sg-ai', `${parsed.setupField}-${parsed.setupOption}`),
            field: parsed.setupField,
            optionLabel: parsed.setupOption.slice(0, 72),
            rationale: (parsed.setupRationale || 'Distilled from live retail web search.').slice(0, 220),
            addedAt: nowIso,
          }
        : undefined;

    return { chapterUpdate, setupGrowth };
  } catch {
    return null;
  }
}

export async function runBrickEngineCycle(options?: {
  forceRefresh?: boolean;
  evolveChapters?: boolean;
}): Promise<BrickEngineSnapshot> {
  const gistConfigured = Boolean(getGistConfig().gistId);
  let base = (await readSnapshotFromGist()) || readSnapshotFromDisk();

  // Preserve curated seed classics & official chain jobs so lists are always useful even offline
  const baseClassics = BRICK_ENGINE_SEED.articles.filter((a) => a.kind === 'classic');
  const baseJobs = BRICK_ENGINE_SEED.jobs;

  const queries: { query: string; region: NewsRegionScope }[] = [
    {
      query: '"Tamil Nadu" (grocery OR kirana OR supermarket OR FMCG OR mandi OR retail) business',
      region: 'Tamil Nadu',
    },
    {
      query: '(Kerala OR "Andhra Pradesh" OR "South India") (retail OR supermarket OR grocery OR FMCG)',
      region: 'South India',
    },
    {
      query: 'India (retail OR kirana OR FMCG OR DMart OR "Reliance Retail" OR GST OR UPI) business news',
      region: 'India Business',
    },
    {
      query: 'global (grocery retail OR supermarket OR convenience store) trends strategy',
      region: 'Global',
    },
  ];

  const [rssBatches, jobRss, toolRss, nextStoreSync] = await Promise.all([
    Promise.all(queries.map((q) => fetchRssItems(q.query).then((items) => ({ region: q.region, items })))),
    fetchRssItems(
      '(DMart OR "Reliance Digital" OR "Reliance Retail" OR JioMart OR "More Retail" OR Blinkit OR Zepto) hiring retail store manager cashier jobs India'
    ),
    fetchRssItems(
      '(POS OR "billing software" OR "inventory app" OR "GST billing" OR "soundbox") (kirana OR supermarket OR retail) India launch update'
    ),
    fetchStoreSyncRepoSnapshot(base.storesync),
  ]);

  const fetchedArticles: RetailArticle[] = [];
  for (const batch of rssBatches) {
    for (const item of batch.items) {
      if (!item.cleanTitle || !item.link) continue;
      const enriched = inferTagsAndSummary(item.cleanTitle, batch.region, item.source);
      fetchedArticles.push({
        id: makeStableId('art', `${batch.region}-${item.cleanTitle}`),
        title: item.cleanTitle,
        url: item.link,
        domain: extractDomain(item.link, item.source),
        source: item.source,
        region: batch.region,
        kind: 'news',
        publishedAt: item.pubDate,
        ageLabel: formatAgeLabel(item.pubDate),
        summary: enriched.summary,
        points: enriched.points,
        tags: enriched.tags,
      });
    }
  }

  const fetchedJobs: RetailJob[] = jobRss
    .filter((item) => {
      const l = item.cleanTitle.toLowerCase();
      return (
        l.includes('job') ||
        l.includes('hiring') ||
        l.includes('recruit') ||
        l.includes('career') ||
        l.includes('manager') ||
        l.includes('cashier') ||
        l.includes('opening') ||
        l.includes('vacancy') ||
        l.includes('staff')
      );
    })
    .slice(0, 14)
    .map((item) => {
      const meta = classifyJobCompany(item.cleanTitle);
      return {
        id: makeStableId('job', `${meta.company}-${item.cleanTitle}`),
        title: item.cleanTitle.slice(0, 140),
        company: meta.company,
        location: meta.location,
        stateFocus: meta.stateFocus,
        roleType: meta.roleType,
        url: item.link,
        searchUrl: `https://www.google.com/search?q=${encodeURIComponent(`${meta.company} ${meta.roleType} jobs ${meta.stateFocus === 'India' ? 'India' : meta.stateFocus}`)}`,
        source: item.source,
        publishedAt: item.pubDate,
        summary: `Opening update surfaced via ${item.source}. Open link to check eligibility, location availability, and direct application portal.`,
      };
    });

  const mergedArticles = deduplicateArticles([
    ...fetchedArticles,
    ...base.articles.filter((a) => a.kind === 'news'),
    ...baseClassics,
  ]);

  const discoveredTools: RetailTool[] = toolRss
    .filter((item) => {
      const l = item.cleanTitle.toLowerCase();
      return (
        l.includes('launch') ||
        l.includes('app') ||
        l.includes('software') ||
        l.includes('pos') ||
        l.includes('soundbox') ||
        l.includes('tool') ||
        l.includes('platform') ||
        l.includes('billing')
      );
    })
    .slice(0, 6)
    .map((item) => {
      const meta = classifyDiscoveredTool(item.cleanTitle);
      return {
        id: makeStableId('tool', item.cleanTitle),
        name: item.cleanTitle.slice(0, 72),
        tagline: `Daily retail software update spotted via ${item.source}.`,
        category: meta.category,
        scale: meta.scale,
        pricing: 'Freemium',
        url: item.link,
        source: `${item.source} (Brick Engine)`,
        summary: `Newly surfaced tool/update from daily Brick Engine scanning. Verify pricing, GST readiness, and offline support before rolling out at your counter.`,
        bestFor: 'Store owners evaluating new retail software & hardware updates.',
        addedAt: item.pubDate,
        tags: [...meta.tags, 'New Discovery'].slice(0, 3),
      };
    });

  const mergedTools = deduplicateTools([
    ...(BRICK_ENGINE_SEED.tools || []),
    ...(Array.isArray(base.tools) ? base.tools : []),
    ...discoveredTools,
  ]);

  const mergedJobs = deduplicateJobs([...fetchedJobs, ...base.jobs, ...baseJobs]);

  let chapterUpdates = [...(base.chapterUpdates || [])];
  let setupGrowth = [...(base.setupGrowth || [])];
  let evolutionLog = [...(base.evolutionLog || [])];
  let lastChapterEvolutionAt = base.lastChapterEvolutionAt || new Date().toISOString();

  const shouldEvolve =
    Boolean(options?.evolveChapters) ||
    Date.now() - (Date.parse(lastChapterEvolutionAt) || 0) >= 24 * 60 * 60 * 1000;

  if (shouldEvolve) {
    const synth = synthesizeKnowledgeGrowth(mergedArticles, chapterUpdates, setupGrowth);
    const aiDigest = options?.evolveChapters ? await fetchGeminiGroundedDigest() : null;

    if (aiDigest?.chapterUpdate) {
      const dup = chapterUpdates.some((u) => areTitlesSimilar(u.title, aiDigest.chapterUpdate!.title));
      if (!dup) synth.newUpdates.unshift(aiDigest.chapterUpdate);
    }
    if (aiDigest?.setupGrowth) {
      const dup = setupGrowth.some(
        (s) =>
          s.field === aiDigest.setupGrowth!.field &&
          s.optionLabel.toLowerCase() === aiDigest.setupGrowth!.optionLabel.toLowerCase()
      );
      if (!dup) synth.newSetupItems.unshift(aiDigest.setupGrowth);
    }

    if (synth.newUpdates.length > 0) {
      chapterUpdates = [...synth.newUpdates, ...chapterUpdates].slice(0, 36);
    }
    if (synth.newSetupItems.length > 0) {
      setupGrowth = [...synth.newSetupItems, ...setupGrowth].slice(0, 24);
    }

    const updatesAdded = synth.newUpdates.length + synth.newSetupItems.length;
    lastChapterEvolutionAt = new Date().toISOString();
    evolutionLog = [
      {
        date: lastChapterEvolutionAt.slice(0, 10),
        summary:
          updatesAdded > 0
            ? `Scanned ${mergedArticles.length} briefs, ${mergedTools.length} tools & StoreSync (${nextStoreSync.latestCommitSha}); appended ${synth.newUpdates.length} chapter updates & ${synth.newSetupItems.length} Store Setup options.`
            : `Scanned ${mergedArticles.length} briefs, ${mergedJobs.length} jobs, ${mergedTools.length} tools & StoreSync (${nextStoreSync.latestCommitSha}).`,
        articlesScanned: mergedArticles.length,
        updatesAdded,
      },
      ...evolutionLog.filter((entry) => entry.date !== lastChapterEvolutionAt.slice(0, 10)),
    ].slice(0, 14);
  }

  const nextSnapshot: BrickEngineSnapshot = {
    version: (base.version || 1) + 1,
    lastUpdatedAt: new Date().toISOString(),
    lastChapterEvolutionAt,
    sourceMode: gistConfigured ? 'gist' : 'live-server',
    gistConfigured,
    articles: mergedArticles,
    jobs: mergedJobs,
    tools: mergedTools,
    storesync: nextStoreSync,
    chapterUpdates,
    setupGrowth,
    evolutionLog,
  };

  writeSnapshotToDisk(nextSnapshot);
  const gistSynced = await writeSnapshotToGist(nextSnapshot);
  if (gistSynced) {
    nextSnapshot.sourceMode = 'gist';
    nextSnapshot.gistConfigured = true;
  }

  memoryCache = { snapshot: nextSnapshot, loadedAt: Date.now() };
  return nextSnapshot;
}

export async function getBrickEngineFeed(): Promise<BrickEngineSnapshot> {
  if (memoryCache && Date.now() - memoryCache.loadedAt < AUTO_REFRESH_INTERVAL_MS) {
    return memoryCache.snapshot;
  }

  const diskOrGist = (await readSnapshotFromGist()) || readSnapshotFromDisk();
  memoryCache = { snapshot: diskOrGist, loadedAt: Date.now() };

  const staleAgeMs = Date.now() - (Date.parse(diskOrGist.lastUpdatedAt) || 0);
  if (staleAgeMs > AUTO_REFRESH_INTERVAL_MS) {
    try {
      return await runBrickEngineCycle({ forceRefresh: true, evolveChapters: false });
    } catch {
      return diskOrGist;
    }
  }

  return diskOrGist;
}
