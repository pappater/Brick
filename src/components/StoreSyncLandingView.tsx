import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import storesyncPosterBw from '../assets/images/storesync_poster_bw_1797739308877.jpg';
import { getShareUrl } from '../utils/router';

interface StoreSyncLandingViewProps {
  onOpenDocs: (slug?: string) => void;
  onBackToBrick: () => void;
  onOpenTools: () => void;
}

const MODULES = [
  {
    num: '01',
    title: 'Fast Billing Counter & GST Receipts',
    docSlug: 'pos-billing',
    detail:
      'Works with barcode scanners and phone cameras. Includes a distraction-free billing view, quick keyboard shortcuts, hold and recall bills, split payments (cash, UPI, card, credit), loose-weight pricing (by grams or ₹ amount), per-item discounts, automatic GST breakup, and 80mm thermal or A4 invoice printing.',
  },
  {
    num: '02',
    title: 'Inventory & Earliest-Expiry Stock Tracking',
    docSlug: 'inventory-and-fefo',
    detail:
      'Manage any number of items with quick filters for All, Low Stock, Out of Stock, Expiring Soon, and Loose Items. Track multiple barcodes and expiry dates under one product, sell the earliest-expiring batch first, record damaged or found stock, and share products across your branches.',
  },
  {
    num: '03',
    title: 'Suppliers, Purchases & Bulk Product Upload',
    docSlug: 'purchases-and-import',
    detail:
      'Record supplier bills with pack conversions (for example, 2 sacks × 25 kg = 50 kg), batch barcodes, expiry dates, and pending supplier payments. Upload large product lists from Excel, CSV, PDF, Word, or text files — and download a complete two-sheet Excel backup anytime.',
  },
  {
    num: '04',
    title: 'Kadan Kanakku (கடன் கணக்கு) & UPI Reminders',
    docSlug: 'kadan-kanakku',
    detail:
      'Keep clean customer records with GSTIN, notes, duplicate-phone protection, and full bill history. Collect dues by cash, UPI, or card (cash collections automatically update your drawer balance) and send one-tap Tamil or English WhatsApp reminders with a UPI payment link.',
  },
  {
    num: '05',
    title: 'Day Close, Cash Drawer & Sales Reports',
    docSlug: 'backups-and-day-close',
    detail:
      'Start the day with your opening cash float and see live totals for cash, UPI, card, credit collections, and expected drawer cash. Enter petty expenses, count closing cash to check any shortage or excess, export GST summaries to Excel/CSV, reprint bills, and let Owners cancel mistaken invoices cleanly.',
  },
  {
    num: '06',
    title: 'Owner HQ & Multi-Branch Stock Control',
    docSlug: 'multi-branch-hq',
    detail:
      'Run one shop or connect multiple branches with a central warehouse. Send formal stock transfer slips from godown to branch (request, dispatch, receive), or adjust stock and branch-specific selling prices from a single combined screen.',
  },
  {
    num: '07',
    title: 'Staff Access, Attendance & Shifts',
    docSlug: 'attendance-and-roles',
    detail:
      'Separate permissions for Owner, Cashier, and Stock Manager. Built-in attendance lets staff punch in, log tea or lunch breaks, and punch out — with shift schedules (Morning, Evening, Full Day), late and overtime tracking, leave requests, and easy step-by-step staff guides.',
  },
  {
    num: '08',
    title: 'Automatic Backups, Google Drive & One-Click Start',
    docSlug: 'desktop-launchers',
    detail:
      'Saves automatic backup copies every 6 hours, lets you save or restore copies directly in your own Google Drive, and includes simple double-click desktop icons for Windows and Mac with easy recovery options if a computer restarts or goes to sleep.',
  },
];

const ROLE_ROWS = [
  { area: 'POS Counter (Billing, Scanner, Hold/Recall, Print)', owner: 'Full', cashier: 'Full', stock: 'Hidden' },
  { area: 'Inventory & Expiry (Lookup, Barcodes, Batches)', owner: 'Full', cashier: 'View only', stock: 'Full' },
  { area: 'Add / Edit Products & Stock Adjustments', owner: 'Yes', cashier: 'No', stock: 'Yes' },
  { area: 'Purchases, Pack Sizes & Supplier Dues', owner: 'Full', cashier: 'Hidden', stock: 'Full' },
  { area: 'Kadan Kanakku & Tamil/English UPI Reminders', owner: 'Full', cashier: 'Full', stock: 'Hidden' },
  { area: 'Day Close & Reports (Shifts, GST Export, Reprint)', owner: 'Full', cashier: 'Full', stock: 'Hidden' },
  { area: 'Cancel Mistaken Bills', owner: 'Yes', cashier: 'No', stock: 'No' },
  { area: 'Staff Attendance, Shifts & Leave Requests', owner: 'Manage All', cashier: 'Self', stock: 'Self' },
  { area: 'Owner HQ (Warehouse Transfers & Multi-Branch Prices)', owner: 'Full', cashier: 'Hidden', stock: 'Hidden' },
  { area: 'Staff, Settings, Shop Wi-Fi & Backups', owner: 'Full', cashier: 'Hidden', stock: 'Hidden' },
];

const DOC_JUMP_LINKS = [
  { slug: 'overview', label: 'Welcome & Version 1 Guide' },
  { slug: 'quick-start', label: 'Getting Started & Shop Wi-Fi' },
  { slug: 'desktop-launchers', label: 'Windows & Mac Shortcuts' },
  { slug: 'pos-billing', label: 'Billing & GST Calculator' },
  { slug: 'purchases-and-import', label: 'Suppliers & Excel Upload' },
  { slug: 'kadan-kanakku', label: 'Kadan Kanakku & UPI Links' },
  { slug: 'multi-branch-hq', label: 'Owner HQ & Branch Transfers' },
  { slug: 'attendance-and-roles', label: 'Roles & Staff Attendance' },
  { slug: 'backups-and-day-close', label: 'Day Close & Drive Backups' },
];

export function StoreSyncLandingView({
  onOpenDocs,
  onBackToBrick,
  onOpenTools,
}: StoreSyncLandingViewProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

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
    <div className="min-h-screen bg-[#ECECE6] text-[#171717]">
      {/* Quiet Minimal Return Strip */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-10 pt-6 sm:pt-8 pb-4 flex items-center justify-between gap-4 border-b border-[#171717]/15">
        <div className="flex items-center gap-3 sm:gap-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em]">
          <button
            type="button"
            onClick={onBackToBrick}
            className="text-[#171717] lowercase tracking-tight text-base font-medium hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
          >
            brick /
          </button>
          <span className="text-zinc-500" aria-hidden="true">/</span>
          <span className="text-[#1E40AF] font-medium whitespace-nowrap shrink-0">
            StoreSync v1.0
          </span>
        </div>

        <nav aria-label="StoreSync navigation" className="flex items-center gap-4 sm:gap-6 text-[11px] sm:text-xs font-mono uppercase tracking-[0.12em]">
          <button
            type="button"
            onClick={onOpenTools}
            className="text-zinc-600 hover:text-[#171717] hover:underline cursor-pointer whitespace-nowrap shrink-0"
          >
            Tools
          </button>
          <button
            type="button"
            onClick={() => onOpenDocs('overview')}
            className="text-[#1E40AF] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
          >
            Guide
          </button>
        </nav>
      </div>

      {/* Poster Hero — kept in Brick's archival paper, blue ink, and display typography */}
      <section aria-label="StoreSync Poster Hero" className="max-w-[1160px] mx-auto px-5 sm:px-10 pt-6 sm:pt-10 pb-12">
        <div className="relative bg-[#ECECE6] max-w-[920px] mx-auto pt-2 sm:pt-4 pb-6 sm:pb-10">
          {/* Upper-right lockup */}
          <div className="relative z-20 flex justify-end mb-[-0.85rem] sm:mb-[-1.8rem] md:mb-[-2.4rem] pr-1 sm:pr-4 pointer-events-none select-none">
            <div className="font-display uppercase text-[#1E40AF] text-right leading-[0.98] tracking-[-0.03em] font-semibold text-[clamp(1.15rem,2.9vw,2.35rem)]">
              <div>STORESYNC v1.0</div>
              <div className="tabular-nums">SHOP BILLING &amp; OPS</div>
            </div>
          </div>

          {/* Central B&W archival documentary photo frame */}
          <div className="relative z-10 w-[88%] sm:w-[82%] md:w-[78%] aspect-[4/3] bg-[#DCDCD4] overflow-hidden">
            {!photoFailed ? (
              <img
                src={storesyncPosterBw}
                alt="High-contrast black and white photograph of an Indian neighborhood superstore checkout counter and tidy provision shelves"
                referrerPolicy="no-referrer"
                onError={() => setPhotoFailed(true)}
                className="w-full h-full object-cover grayscale contrast-[1.08]"
              />
            ) : (
              <div className="w-full h-full flex items-end p-6 bg-[#171717] text-[#ECECE6] font-display uppercase text-2xl sm:text-3xl tracking-tight">
                Neighborhood Store Counter · Simple Shop POS
              </div>
            )}
          </div>

          {/* Overlapping poster title + 2-column subheads */}
          <div className="relative z-20 -mt-[24%] sm:-mt-[23%] md:-mt-[21%] grid grid-cols-1 sm:grid-cols-[auto_1fr] items-end gap-5 sm:gap-8">
            <h1 className="font-display uppercase font-bold text-[#1E40AF] leading-[0.86] tracking-[-0.04em] text-[clamp(3.3rem,9.8vw,7.4rem)] select-none">
              <span className="block">STORE</span>
              <span className="block">SYNC</span>
              <span className="block tabular-nums">’POS</span>
            </h1>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 pb-1 sm:pb-2 md:pb-4 pl-0.5 sm:pl-2 max-w-[440px]">
              <div className="font-display uppercase font-semibold text-[#1E40AF] leading-[1.04] tracking-[-0.025em] text-[clamp(0.98rem,2vw,1.5rem)]">
                <div>GST BILLING</div>
                <div>EXPIRY TRACK</div>
                <div>DRIVE BACKUP</div>
              </div>
              <div className="font-display uppercase font-semibold text-[#1E40AF] leading-[1.04] tracking-[-0.025em] text-[clamp(0.98rem,2vw,1.5rem)]">
                <div>KADAN</div>
                <div>KANAKKU</div>
                <div>MULTI-SHOP</div>
              </div>
            </div>
          </div>

          {/* Poster footline rule */}
          <div className="mt-8 sm:mt-10 pt-3 border-t border-[#1E40AF]/25 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono uppercase font-medium tracking-[0.08em] text-[11px] sm:text-xs text-[#1E40AF] text-center">
            <span>WORKS OFFLINE</span>
            <span aria-hidden="true">/</span>
            <span>SYNC ACROSS SHOP WI-FI</span>
            <span aria-hidden="true">/</span>
            <span>WINDOWS &amp; MAC · VERSION 1.0</span>
          </div>
        </div>

        {/* Primary Actions Below the Poster */}
        <div className="max-w-[920px] mx-auto pt-8 border-t border-[#171717]/15 flex flex-wrap items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenDocs('overview')}
              className="bg-[#1E40AF] text-[#ECECE6] px-6 py-3 text-sm font-mono uppercase tracking-[0.08em] hover:bg-[#1E3A8A] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              Read User Guide
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenDocs('desktop-launchers')}
              className="border border-[#171717]/30 px-5 py-3 text-sm font-mono uppercase tracking-[0.08em] text-[#171717] hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Win / Mac Setup
            </button>
          </div>

          <button
            type="button"
            onClick={() => void handleCopyLink()}
            className="font-mono text-xs uppercase tracking-[0.08em] text-zinc-600 hover:text-[#171717] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            {copiedUrl ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1E40AF]" />
                Link copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Share Page
              </>
            )}
          </button>
        </div>

        <p className="max-w-[920px] mx-auto pt-4 font-mono text-xs text-zinc-600">
          What’s covered here: <strong>Version 1.0</strong> — in-store billing, stock and expiry tracking, credit ledger, multi-branch operations, staff attendance, backups, Google Drive saving, and simple Windows &amp; Mac startup. Online delivery features are planned for Version 2.
        </p>
      </section>

      {/* Main Content Sections */}
      <div className="max-w-[920px] mx-auto px-5 sm:px-10 pb-24 space-y-20">
        {/* 01: Built for Real Shops */}
        <section aria-labelledby="why-offline-first" className="space-y-8 border-t border-[#171717]/20 pt-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1E40AF]">
              01 · Why Store Owners Love It
            </p>
            <h2 id="why-offline-first" className="font-display text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[#171717]">
              Billing Never Stops When Internet Drops
            </h2>
          </div>

          <p className="text-base sm:text-lg text-zinc-700 max-w-[68ch] leading-relaxed">
            During evening rush hour, a slow broadband line should never freeze your checkout queue. StoreSync saves every product, bill, and customer balance right on your shop computer — and keeps all your billing counters and staff phones updated live over shop Wi-Fi.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4 border-t border-[#171717]/15">
            <div className="space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#171717] font-semibold">
                Saved Right in Your Shop
              </h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                Your products, expiry dates, supplier bills, credit balances, daily sales, and staff attendance stay safely stored on your own main billing computer — private to your business.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#171717] font-semibold">
                Live Across Shop Wi-Fi
              </h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                Add a second billing counter, stock tablet, or owner mobile on the same Wi-Fi. The moment one bill is saved, every other screen shows the updated stock right away.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#171717] font-semibold">
                Simple Google Sign-In
              </h3>
              <p className="text-sm text-zinc-700 leading-relaxed">
                Staff sign in with their Google account using only the permissions you give them. Your shop records stay under your control, with optional backups to your own Google Drive.
              </p>
            </div>
          </div>
        </section>

        {/* 02: Complete Version 1.0 Features */}
        <section aria-labelledby="v1-features" className="space-y-8 border-t border-[#171717]/20 pt-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1E40AF]">
              02 · Version 1.0 Features
            </p>
            <h2 id="v1-features" className="font-display text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[#171717]">
              Everything Included in Version 1
            </h2>
          </div>

          <div className="divide-y divide-[#171717]/15 border-t border-b border-[#171717]/20">
            {MODULES.map((mod) => (
              <div
                key={mod.num}
                className="py-6 grid grid-cols-[32px_1fr] sm:grid-cols-[44px_1fr_auto] gap-x-4 gap-y-2 items-baseline"
              >
                <span className="font-mono text-xs text-[#1E40AF] tabular-nums">
                  {mod.num}
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-medium text-[#171717]">
                    {mod.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-700 leading-relaxed max-w-[64ch]">
                    {mod.detail}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenDocs(mod.docSlug)}
                  className="col-start-2 sm:col-start-3 font-mono text-xs text-[#1E40AF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Read guide ↘
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 03: Role Access Matrix */}
        <section aria-labelledby="roles-matrix" className="space-y-8 border-t border-[#171717]/20 pt-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1E40AF]">
              03 · Staff Access
            </p>
            <h2 id="roles-matrix" className="font-display text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[#171717]">
              Three Roles, Zero Confusion
            </h2>
            <p className="text-base text-zinc-700 max-w-[64ch]">
              Each staff member only sees the screens they need — so cashiers can bill quickly without accidentally changing GST settings, backups, or purchase rates.
            </p>
          </div>

          <div className="overflow-x-auto border-t border-b border-[#171717]/20">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#171717]/20 font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-600">
                  <th className="py-3 pr-4">Area</th>
                  <th className="py-3 px-3">Owner</th>
                  <th className="py-3 px-3">Cashier</th>
                  <th className="py-3 pl-3">Stock Manager</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171717]/12">
                {ROLE_ROWS.map((row) => (
                  <tr key={row.area}>
                    <td className="py-3 pr-4 text-[#171717]">{row.area}</td>
                    <td className="py-3 px-3 font-mono text-xs text-[#1E40AF]">{row.owner}</td>
                    <td className="py-3 px-3 font-mono text-xs text-zinc-700">{row.cashier}</td>
                    <td className="py-3 pl-3 font-mono text-xs text-zinc-700">{row.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 04: User Guide Index */}
        <section aria-labelledby="docs-entry" className="space-y-6 border-t border-[#171717]/20 pt-10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1E40AF]">
              04 · User Guide
            </p>
            <h2 id="docs-entry" className="font-display text-3xl sm:text-4xl font-normal tracking-[-0.03em] text-[#171717]">
              Learn StoreSync v1.0 Step by Step
            </h2>
            <p className="text-base text-zinc-700 max-w-[62ch]">
              Written in plain language for shop owners and staff — everyday grocery examples, a live GST &amp; loose-weight calculator, and direct links you can share on WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-4 pt-2 border-t border-[#171717]/15">
            {DOC_JUMP_LINKS.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => onOpenDocs(item.slug)}
                className="text-left py-2 border-b border-[#171717]/15 hover:border-[#1E40AF] text-sm font-medium text-[#171717] hover:text-[#1E40AF] transition-colors flex items-center justify-between gap-2 cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs">↘</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Matching quiet editorial footer */}
      <footer className="bg-[#E4E8EE] border-t border-[#171717]/15 text-[#171717] no-print">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-10 py-8 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-600">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBackToBrick}
              className="text-[#171717] lowercase font-medium text-sm hover:opacity-70 cursor-pointer"
            >
              brick /
            </button>
            <button
              type="button"
              onClick={onOpenTools}
              className="text-[#1E40AF] hover:underline cursor-pointer"
            >
              ↘ Retail Tools
            </button>
            <button
              type="button"
              onClick={() => onOpenDocs('overview')}
              className="text-[#1E40AF] hover:underline cursor-pointer"
            >
              ↘ User Guide
            </button>
          </div>
          <div>© Brick · StoreSync v1.0 Guide</div>
        </div>
      </footer>
    </div>
  );
}
