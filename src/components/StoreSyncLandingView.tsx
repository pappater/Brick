import { useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink } from 'lucide-react';
import storesyncPosterBw from '../assets/images/storesync_poster_bw_1797739308877.jpg';
import type { StoreSyncRepoSnapshot } from '../types';
import { getShareUrl } from '../utils/router';

interface StoreSyncLandingViewProps {
  repoSnapshot?: StoreSyncRepoSnapshot;
  onOpenDocs: (slug?: string) => void;
  onBackToBrick: () => void;
  onOpenTools: () => void;
}

const MODULES = [
  {
    num: '01',
    title: 'Counter Billing & Loose-Weight POS',
    docSlug: 'pos-billing',
    detail:
      'USB/Bluetooth barcode wedge, camera scan on phones, F2 search, F8 Hold/Recall, F9 checkout, split payments, loose presets (100g–5kg), or type a rupee value (₹50) to compute exact weight automatically. Prints 80mm thermal and A4 GST tax invoices.',
  },
  {
    num: '02',
    title: 'Unlimited-SKU Inventory & FEFO Batches',
    docSlug: 'inventory-and-fefo',
    detail:
      'Server-indexed SQLite catalog with All / Low Stock / Out / Expiring / Loose tabs. Batches deduct strictly in First-Expired, First-Out (FEFO) order so near-expiry snacks and staples always leave the shelf first.',
  },
  {
    num: '03',
    title: 'Supplier Stock-In & Pack Size Math',
    docSlug: 'inventory-and-fefo',
    detail:
      'Log wholesale bills with batch numbers, expiry dates, and pack multipliers (e.g., 2 sacks × 25 kg = +50 kg automatically added). Partial payments roll straight into supplier payables.',
  },
  {
    num: '04',
    title: 'Bulk Catalog Import (Excel, PDF, Word)',
    docSlug: 'inventory-and-fefo',
    detail:
      'Upload .xlsx, .xls, .csv, .tsv, .pdf, .docx, .doc, or .txt distributor lists with automatic column mapping and safe duplicate rules (add stock, replace stock, or skip existing).',
  },
  {
    num: '05',
    title: 'Kadan Kanakku (கடன் கணக்கு) & UPI Reminders',
    docSlug: 'kadan-kanakku',
    detail:
      'Customer credit ledger with partial Cash/UPI/Card collections that automatically update expected drawer cash. Launch bilingual Tamil + English WhatsApp payment reminders with your store UPI details.',
  },
  {
    num: '06',
    title: 'Owner HQ, Central Hub & Hybrid Stock Matrix',
    docSlug: 'multi-branch-hq',
    detail:
      'Run a Central Warehouse Hub feeding Retail Store 1, Store 2, and Online Store channels using formal Transfer Slips (TRF-...) or adjust branch stock and prices inline inside the Consolidated Stock Matrix.',
  },
  {
    num: '07',
    title: 'Online Storefront, OTP & Festival Event Orders',
    docSlug: 'online-and-events',
    detail:
      'Public web catalog with pincode delivery rules, COD & UPI QR ordering, mobile OTP tracking, and an isolated Marriage & Temple Festival estimator with 100-guest presets across provisions, produce, leaf disposables, and pooja supplies.',
  },
  {
    num: '08',
    title: 'Day Close, SMS Gateway & Rolling Hot Backups',
    docSlug: 'backups-and-day-close',
    detail:
      'Register shift opening floats, petty expenses, over/short variance, Owner-only invoice voids, multi-mode SMS outbox (Android LAN SIM / Webhook / WhatsApp Cloud / Test OTP), and automatic 6-hour SQLite VACUUM INTO backups (last 14 kept).',
  },
];

const ROLE_ROWS = [
  { area: 'POS Counter (Billing, Scanner, Hold/Recall, Print)', owner: 'Full', cashier: 'Full', stock: 'Hidden' },
  { area: 'Inventory & Expiry (Lookup, Batches)', owner: 'Full', cashier: 'Read-only', stock: 'Full' },
  { area: 'Add / Edit Products & Stock Adjustments', owner: 'Yes', cashier: 'No', stock: 'Yes' },
  { area: 'Purchases & Suppliers (Stock-In, Dues)', owner: 'Full', cashier: 'Hidden', stock: 'Full' },
  { area: 'Kadan Kanakku & Tamil/English Reminders', owner: 'Full', cashier: 'Full', stock: 'Hidden' },
  { area: 'Day Close & Reports (Shifts, GST, Reprint)', owner: 'Full', cashier: 'Full', stock: 'Hidden' },
  { area: 'Void Completed Invoices', owner: 'Yes', cashier: 'No', stock: 'No' },
  { area: 'Owner HQ (Hub Transfers & Hybrid Matrix)', owner: 'Full', cashier: 'Hidden', stock: 'Hidden' },
  { area: 'Staff & Settings, LAN URL & DB Backups', owner: 'Full', cashier: 'Hidden', stock: 'Hidden' },
];

const DOC_JUMP_LINKS = [
  { slug: 'overview', label: 'Welcome & Mental Model' },
  { slug: 'quick-start', label: 'Quick Start in 10 Minutes' },
  { slug: 'pos-billing', label: 'Counter Billing & Loose Math' },
  { slug: 'inventory-and-fefo', label: 'FEFO Inventory & Bulk Import' },
  { slug: 'kadan-kanakku', label: 'Kadan Kanakku & Reminders' },
  { slug: 'backups-and-day-close', label: 'Day Close & Backups' },
];

export function StoreSyncLandingView({
  repoSnapshot,
  onOpenDocs,
  onBackToBrick,
  onOpenTools,
}: StoreSyncLandingViewProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  const repoUrl = repoSnapshot?.repoUrl || 'https://github.com/pappater/StoreSync';
  const repoName = repoSnapshot?.repoName || 'pappater/StoreSync';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(getShareUrl({ tab: 'storesync' }));
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* Quiet Minimal Return Strip */}
      <div className="max-w-[1160px] mx-auto px-5 sm:px-10 pt-6 pb-4 flex items-center justify-between gap-4 border-b border-[#111111]/10">
        <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-[0.12em]">
          <button
            type="button"
            onClick={onBackToBrick}
            className="text-[#111111] lowercase tracking-tight text-base font-medium hover:text-[#0018FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            brick /
          </button>
          <span className="text-zinc-400" aria-hidden="true">/</span>
          <span className="text-[#0018FF] font-medium whitespace-nowrap shrink-0">
            StoreSync
          </span>
        </div>

        <nav aria-label="StoreSync navigation" className="flex items-center gap-4 sm:gap-6 text-xs font-mono uppercase tracking-[0.12em]">
          <button
            type="button"
            onClick={onOpenTools}
            className="hidden sm:inline-block text-zinc-600 hover:text-[#111111] hover:underline cursor-pointer whitespace-nowrap shrink-0"
          >
            Tools
          </button>
          <button
            type="button"
            onClick={() => onOpenDocs('overview')}
            className="text-[#0018FF] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            Docs
          </button>
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#111111] hover:text-[#0018FF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            GitHub
            <ExternalLink className="w-3 h-3" />
          </a>
        </nav>
      </div>

      {/* Swiss Poster Hero — Direct Homage to Zeeuws Museum "DE RAMP '53" */}
      <section aria-label="StoreSync Poster Hero" className="max-w-[1160px] mx-auto px-5 sm:px-10 pt-6 sm:pt-10 pb-12">
        <div className="relative bg-white max-w-[920px] mx-auto pt-2 sm:pt-4 pb-6 sm:pb-10">
          {/* Upper-right cobalt institutional lockup */}
          <div className="relative z-20 flex justify-end mb-[-1.1rem] sm:mb-[-2.4rem] md:mb-[-3.2rem] pr-1 sm:pr-4 pointer-events-none select-none">
            <div className="font-poster uppercase text-[#0018FF] text-right leading-[0.88] tracking-[-0.01em] font-extrabold text-[clamp(1.6rem,4.4vw,3.85rem)]">
              <div>STORESYNC HUB</div>
              <div className="tabular-nums">GST · SQLITE · LAN</div>
            </div>
          </div>

          {/* Central B&W archival documentary photo frame */}
          <div className="relative z-10 w-[88%] sm:w-[82%] md:w-[78%] aspect-[4/3] bg-zinc-200 overflow-hidden">
            {!photoFailed ? (
              <img
                src={storesyncPosterBw}
                alt="High-contrast black and white documentary photograph of an Indian neighborhood superstore checkout counter and tidy provision shelves"
                referrerPolicy="no-referrer"
                onError={() => setPhotoFailed(true)}
                className="w-full h-full object-cover grayscale contrast-[1.12]"
              />
            ) : (
              <div className="w-full h-full flex items-end p-6 bg-zinc-900 text-white font-poster uppercase text-3xl tracking-tight">
                Neighborhood Store Counter · Local-First POS
              </div>
            )}
          </div>

          {/* Giant cobalt overlapping poster title + 2-column subheads */}
          <div className="relative z-20 -mt-[28%] sm:-mt-[27%] md:-mt-[24%] grid grid-cols-1 sm:grid-cols-[auto_1fr] items-end gap-6 sm:gap-8">
            <h1 className="font-poster uppercase font-extrabold text-[#0018FF] leading-[0.82] tracking-[-0.025em] text-[clamp(4.4rem,13.5vw,9.8rem)] select-none">
              <span className="block">STORE</span>
              <span className="block">SYNC</span>
              <span className="block tabular-nums">’POS</span>
            </h1>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 pb-1 sm:pb-3 md:pb-5 pl-1 sm:pl-2 max-w-[440px]">
              <div className="font-poster uppercase font-bold text-[#0018FF] leading-[0.9] tracking-[-0.01em] text-[clamp(1.25rem,2.7vw,2.15rem)]">
                <div>LOCAL-FIRST</div>
                <div>80MM &amp; A4</div>
                <div>GST BILLING</div>
              </div>
              <div className="font-poster uppercase font-bold text-[#0018FF] leading-[0.9] tracking-[-0.01em] text-[clamp(1.25rem,2.7vw,2.15rem)]">
                <div>KADAN</div>
                <div>KANAKKU</div>
                <div>MULTI-HUB</div>
              </div>
            </div>
          </div>

          {/* Poster footline rule matching museum exhibition print */}
          <div className="mt-8 sm:mt-10 pt-3 border-t border-[#0018FF]/20 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-poster uppercase font-bold tracking-[0.06em] text-[11px] sm:text-xs text-[#0018FF] text-center">
            <span>{repoName}</span>
            <span aria-hidden="true">/</span>
            <span>NODE.JS 22 · SQLITE WAL · WEBSOCKET /WS</span>
            <span aria-hidden="true">/</span>
            <span>INR ₹ · CGST + SGST</span>
          </div>
        </div>

        {/* Crisp Primary Actions Below the Poster */}
        <div className="max-w-[920px] mx-auto pt-8 border-t border-[#111111]/15 flex flex-wrap items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenDocs('overview')}
              className="bg-[#0018FF] text-white px-6 py-3 text-sm font-mono uppercase tracking-[0.08em] hover:bg-[#0012C7] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              Read the Docs
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenDocs('quick-start')}
              className="border border-[#111111]/30 px-5 py-3 text-sm font-mono uppercase tracking-[0.08em] text-[#111111] hover:border-[#0018FF] hover:text-[#0018FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Quick Start
            </button>
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 text-sm font-mono text-[#0018FF] hover:underline underline-offset-4 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              Source Code
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => void handleCopyLink()}
            className="font-mono text-xs uppercase tracking-[0.08em] text-zinc-600 hover:text-[#111111] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            {copiedUrl ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#0018FF]" />
                Link copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Share /StoreSync
              </>
            )}
          </button>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="max-w-[920px] mx-auto px-5 sm:px-10 pb-24 space-y-20">
        {/* 01: Local-First Architecture */}
        <section aria-labelledby="why-local-first" className="space-y-8 border-t border-[#111111]/20 pt-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0018FF]">
              01 · Architecture
            </p>
            <h2 id="why-local-first" className="font-poster uppercase text-4xl sm:text-5xl font-bold tracking-tight text-[#111111]">
              Why Local-First Wins at Checkout
            </h2>
          </div>

          <p className="text-base sm:text-lg text-zinc-700 max-w-[68ch] leading-relaxed">
            When the evening rush hits a provision store or supermarket, broadband drops cannot freeze the billing counter. StoreSync keeps every product, batch, sale, and customer due directly on your shop computer — and shares live updates across your Wi-Fi instantly.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2 border-t border-[#111111]/12">
            <div className="space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#111111] font-semibold">
                100% Local SQLite (WAL)
              </h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                Products, expiry batches, hub transfers, supplier bills, Kadan Kanakku ledgers, sales, and shifts stay inside isolated Business Group databases using Node.js 22 <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5">node:sqlite</code>.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#111111] font-semibold">
                Real-Time LAN WebSocket
              </h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                Express broadcasts <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5">store:updated</code> over <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5">/ws</code>. Second billing PCs, tablets, and phones on the same Wi-Fi stay synchronized in real time.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#111111] font-semibold">
                Lightweight Cloud Metadata
              </h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                Only store GST/UPI settings, Business Group records, staff accounts, and role invites mirror with Firebase Firestore — keeping <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5">data/</code> private and fast on disk.
              </p>
            </div>
          </div>
        </section>

        {/* 02: Shipped Modules */}
        <section aria-labelledby="shipped-modules" className="space-y-8 border-t border-[#111111]/20 pt-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0018FF]">
              02 · Modules Verified From Code
            </p>
            <h2 id="shipped-modules" className="font-poster uppercase text-4xl sm:text-5xl font-bold tracking-tight text-[#111111]">
              Built For Real Indian Shop Floors
            </h2>
          </div>

          <div className="divide-y divide-[#111111]/12 border-t border-b border-[#111111]/15">
            {MODULES.map((mod) => (
              <div
                key={mod.num}
                className="py-6 grid grid-cols-[32px_1fr] sm:grid-cols-[44px_1fr_auto] gap-x-4 gap-y-2 items-baseline"
              >
                <span className="font-mono text-xs text-[#0018FF] tabular-nums">
                  {mod.num}
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-semibold text-[#111111]">
                    {mod.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-700 leading-relaxed max-w-[62ch]">
                    {mod.detail}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenDocs(mod.docSlug)}
                  className="col-start-2 sm:col-start-3 font-mono text-xs text-[#0018FF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Read guide ↘
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 03: Role Access Matrix */}
        <section aria-labelledby="roles-matrix" className="space-y-8 border-t border-[#111111]/20 pt-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0018FF]">
              03 · Access Control
            </p>
            <h2 id="roles-matrix" className="font-poster uppercase text-4xl sm:text-5xl font-bold tracking-tight text-[#111111]">
              Three Roles, Zero Confusion
            </h2>
            <p className="text-base text-zinc-700 max-w-[64ch]">
              Enforced in both the interface and local Express API endpoints so cashiers bill fast without accidentally editing GST settings or purchase costs.
            </p>
          </div>

          <div className="overflow-x-auto border-t border-b border-[#111111]/20">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#111111]/20 font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">
                  <th className="py-3 pr-4">Capability</th>
                  <th className="py-3 px-3">Owner</th>
                  <th className="py-3 px-3">Cashier</th>
                  <th className="py-3 pl-3">Stock Manager</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#111111]/10">
                {ROLE_ROWS.map((row) => (
                  <tr key={row.area}>
                    <td className="py-3 pr-4 text-[#111111]">{row.area}</td>
                    <td className="py-3 px-3 font-mono text-xs text-[#0018FF]">{row.owner}</td>
                    <td className="py-3 px-3 font-mono text-xs text-zinc-700">{row.cashier}</td>
                    <td className="py-3 pl-3 font-mono text-xs text-zinc-700">{row.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 04: Live Updates From GitHub */}
        {repoSnapshot && (
          <section aria-labelledby="repo-updates" className="space-y-6 border-t border-[#111111]/20 pt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div className="space-y-1.5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0018FF]">
                  04 · Brick Engine Watchlist
                </p>
                <h2 id="repo-updates" className="font-poster uppercase text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
                  Recent Repository Updates
                </h2>
              </div>
              <a
                href={repoSnapshot.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#0018FF] hover:underline inline-flex items-center gap-1"
              >
                {repoSnapshot.repoName}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <p className="text-sm text-zinc-600 max-w-[66ch]">
              Brick Engine checks <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5">{repoSnapshot.repoName}</code> daily so this product page and its documentation stay current as code evolves.
              {repoSnapshot.resolvedFromUrl && (
                <span>
                  {' '}
                  (While <code className="font-mono text-xs">{repoSnapshot.repoName}</code> is private or requires authentication, recent public commit history is mirrored from <code className="font-mono text-xs">{repoSnapshot.resolvedFromUrl.replace('https://github.com/', '')}</code>.)
                </span>
              )}
            </p>

            <ul className="divide-y divide-[#111111]/12 border-t border-b border-[#111111]/15">
              {repoSnapshot.recentUpdates.slice(0, 5).map((commit) => (
                <li key={commit.sha} className="py-3.5 flex flex-wrap items-baseline justify-between gap-3 text-sm">
                  <div className="flex items-baseline gap-3 min-w-0">
                    <a
                      href={commit.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#0018FF] hover:underline shrink-0 tabular-nums"
                    >
                      {commit.sha}
                    </a>
                    <span className="text-[#111111] break-words">{commit.message}</span>
                  </div>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                    {commit.date.slice(0, 10)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 05: Docs Entry Index */}
        <section aria-labelledby="docs-entry" className="space-y-6 border-t border-[#111111]/20 pt-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#0018FF]">
              05 · Documentation
            </p>
            <h2 id="docs-entry" className="font-poster uppercase text-4xl sm:text-5xl font-bold tracking-tight text-[#111111]">
              Learn StoreSync Step by Step
            </h2>
            <p className="text-base text-zinc-700 max-w-[62ch]">
              Written like a calm teaching handbook — clear mental models, everyday grocery examples, interactive GST &amp; loose-weight math, and shareable URLs for every single lesson.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4 pt-2 border-t border-[#111111]/12">
            {DOC_JUMP_LINKS.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => onOpenDocs(item.slug)}
                className="text-left py-2 border-b border-[#111111]/12 hover:border-[#0018FF] text-sm font-medium text-[#111111] hover:text-[#0018FF] transition-colors flex items-center justify-between gap-2 cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs">↘</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
