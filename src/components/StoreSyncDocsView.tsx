import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, ExternalLink, Menu, X } from 'lucide-react';
import {
  STORESYNC_DOC_GROUPS,
  STORESYNC_DOCS,
  getStoreSyncDocBySlug,
  type DocCallout,
} from '../data/storesyncDocs';
import type { StoreSyncRepoSnapshot } from '../types';
import { getShareUrl } from '../utils/router';

interface StoreSyncDocsViewProps {
  activeSlug?: string | null;
  repoSnapshot?: StoreSyncRepoSnapshot;
  onSelectDoc: (slug: string) => void;
  onBackToStoreSync: () => void;
  onBackToBrick: () => void;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function round3(n: number): number {
  return Math.round((n + Number.EPSILON) * 1000) / 1000;
}

function LooseGstSandbox() {
  const [pricePerKg, setPricePerKg] = useState(160);
  const [rupeeBudget, setRupeeBudget] = useState(50);
  const [gstRate, setGstRate] = useState<0 | 5 | 12 | 18 | 28>(5);

  const safePrice = Math.max(1, pricePerKg || 1);
  const safeBudget = Math.max(0, rupeeBudget || 0);
  const computedKg = round3(safeBudget / safePrice);
  const computedGrams = Math.round(computedKg * 1000);

  const taxableValue = gstRate === 0 ? round2(safeBudget) : round2(safeBudget / (1 + gstRate / 100));
  const totalTax = round2(safeBudget - taxableValue);
  const cgst = round2(totalTax / 2);
  const sgst = round2(totalTax - cgst);

  return (
    <div className="my-6 border border-[#111111]/15 bg-[#F8F9FB] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#111111]/10 pb-3">
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#0018FF] font-semibold">
          Try It · Loose-Weight &amp; Inclusive GST Calculator
        </span>
        <span className="font-mono text-[11px] text-zinc-500">
          Formula from src/lib/gst.ts
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label className="space-y-1.5 block">
          <span className="font-mono text-xs text-zinc-600 block">Item MRP (₹ / kg)</span>
          <input
            type="number"
            min={1}
            value={pricePerKg}
            onChange={(e) => setPricePerKg(Number(e.target.value))}
            className="w-full bg-white border border-[#111111]/20 px-3 py-2 text-sm tabular-nums focus:outline-none focus:border-[#0018FF]"
          />
        </label>

        <label className="space-y-1.5 block">
          <span className="font-mono text-xs text-zinc-600 block">Customer asks for (₹)</span>
          <input
            type="number"
            min={0}
            value={rupeeBudget}
            onChange={(e) => setRupeeBudget(Number(e.target.value))}
            className="w-full bg-white border border-[#111111]/20 px-3 py-2 text-sm tabular-nums focus:outline-none focus:border-[#0018FF]"
          />
        </label>

        <label className="space-y-1.5 block">
          <span className="font-mono text-xs text-zinc-600 block">GST Slab (%)</span>
          <select
            value={gstRate}
            onChange={(e) => setGstRate(Number(e.target.value) as 0 | 5 | 12 | 18 | 28)}
            className="w-full bg-white border border-[#111111]/20 px-3 py-2 text-sm tabular-nums focus:outline-none focus:border-[#0018FF] cursor-pointer"
          >
            {[0, 5, 12, 18, 28].map((r) => (
              <option key={r} value={r}>
                {r}% GST
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-[#111111]/10 tabular-nums">
        <div>
          <div className="font-mono text-[11px] uppercase text-zinc-500">Exact Weight</div>
          <div className="text-lg font-semibold text-[#111111]">
            {computedKg} kg
          </div>
          <div className="font-mono text-xs text-zinc-500">{computedGrams} g</div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase text-zinc-500">Taxable Value</div>
          <div className="text-lg font-semibold text-[#111111]">₹{taxableValue.toFixed(2)}</div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase text-zinc-500">CGST ({gstRate / 2}%)</div>
          <div className="text-lg font-semibold text-[#0018FF]">₹{cgst.toFixed(2)}</div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase text-zinc-500">SGST ({gstRate / 2}%)</div>
          <div className="text-lg font-semibold text-[#0018FF]">₹{sgst.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}

function CalloutBox({ callout }: { callout: DocCallout }) {
  const styles =
    callout.kind === 'pitfall'
      ? {
          wrap: 'bg-[#FFF8F1] border-[#E7C8A0]',
          label: 'text-[#9A4B00]',
          kicker: 'Pitfall',
        }
      : callout.kind === 'deep-dive'
        ? {
            wrap: 'bg-[#F4F5FA] border-[#C9CFE8]',
            label: 'text-[#0018FF]',
            kicker: 'Deep Dive',
          }
        : {
            wrap: 'bg-[#F6F8F7] border-[#CBD5D0]',
            label: 'text-[#1F4E3D]',
            kicker: 'Note',
          };

  return (
    <aside className={`my-6 border p-5 space-y-1.5 ${styles.wrap}`}>
      <div className={`font-mono text-[11px] uppercase tracking-[0.12em] font-semibold ${styles.label}`}>
        {styles.kicker} · {callout.title}
      </div>
      <p className="text-sm sm:text-[15px] text-[#171717] leading-relaxed">{callout.body}</p>
    </aside>
  );
}

export function StoreSyncDocsView({
  activeSlug,
  repoSnapshot,
  onSelectDoc,
  onBackToStoreSync,
  onBackToBrick,
}: StoreSyncDocsViewProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const doc = getStoreSyncDocBySlug(activeSlug);
  const currentIndex = STORESYNC_DOCS.findIndex((d) => d.slug === doc.slug);
  const prevDoc = currentIndex > 0 ? STORESYNC_DOCS[currentIndex - 1] : null;
  const nextDoc =
    currentIndex >= 0 && currentIndex < STORESYNC_DOCS.length - 1
      ? STORESYNC_DOCS[currentIndex + 1]
      : null;

  const repoUrl = repoSnapshot?.repoUrl || 'https://github.com/pappater/StoreSync';

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const renderSidebarLinks = () => (
    <nav aria-label="StoreSync documentation pages" className="space-y-6">
      {STORESYNC_DOC_GROUPS.map((group) => {
        const items = STORESYNC_DOCS.filter((d) => d.group === group);
        return (
          <div key={group} className="space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
              {group}
            </div>
            <ul className="space-y-1">
              {items.map((item) => {
                const active = item.slug === doc.slug;
                return (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectDoc(item.slug);
                        setSidebarOpen(false);
                      }}
                      className={`w-full text-left py-1.5 px-2.5 text-sm transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#EEF0FF] text-[#0018FF] font-semibold'
                          : 'text-zinc-700 hover:bg-zinc-100 hover:text-[#111111]'
                      }`}
                    >
                      {item.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-white text-[#171717]">
      {/* Docs Top Navigation */}
      <div className="border-b border-[#111111]/12 bg-white sticky top-0 z-30 no-print">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Toggle documentation menu"
              className="lg:hidden p-1.5 -ml-1.5 text-[#111111] hover:text-[#0018FF] cursor-pointer"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={onBackToBrick}
              className="font-mono text-sm lowercase font-medium text-[#111111] hover:text-[#0018FF] cursor-pointer whitespace-nowrap shrink-0"
            >
              brick /
            </button>
            <span className="text-zinc-300" aria-hidden="true">/</span>
            <button
              type="button"
              onClick={onBackToStoreSync}
              className="font-poster uppercase text-lg font-bold tracking-tight text-[#0018FF] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              StoreSync
            </button>
            <span className="text-zinc-300 hidden sm:inline" aria-hidden="true">/</span>
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-zinc-500 hidden sm:inline whitespace-nowrap shrink-0">
              Docs
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <button
              type="button"
              onClick={() =>
                void copyText(
                  'page-url',
                  getShareUrl({ tab: 'storesync-docs', docSlug: doc.slug })
                )
              }
              className="inline-flex items-center gap-1.5 text-[#0018FF] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedKey === 'page-url' ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Link copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Link
                </>
              )}
            </button>
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 text-zinc-700 hover:text-[#111111] hover:underline whitespace-nowrap shrink-0"
            >
              GitHub
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="lg:hidden border-b border-[#111111]/15 bg-[#FAFAFA] px-5 py-6 no-print">
          {renderSidebarLinks()}
        </div>
      )}

      {/* Three-column react.dev docs layout */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] xl:grid-cols-[248px_minmax(0,1fr)_210px] gap-10 lg:gap-12 pt-8 pb-24">
        {/* Left Navigation Rail */}
        <aside className="hidden lg:block no-print">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
            {renderSidebarLinks()}
          </div>
        </aside>

        {/* Center Article Column */}
        <article className="max-w-[72ch] min-w-0">
          <div className="font-mono text-xs uppercase tracking-[0.12em] text-[#0018FF] mb-3">
            {doc.group} · {doc.readMinutes} min read
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#111111] leading-[1.08] mb-5">
            {doc.title}
          </h1>

          <p className="text-lg sm:text-[19px] text-zinc-700 leading-[1.65] mb-8">
            {doc.summary}
          </p>

          {/* react.dev "You will learn" summary card */}
          <section
            aria-label="You will learn"
            className="border border-[#111111]/12 bg-[#F8F9FB] p-5 sm:p-6 mb-10 space-y-3"
          >
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#111111] font-semibold">
              You will learn
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-zinc-800 leading-relaxed">
              {doc.youWillLearn.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>

          {/* Sections */}
          <div className="space-y-12">
            {doc.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-[#111111] pt-2">
                  <a href={`#${section.id}`} className="hover:text-[#0018FF] transition-colors">
                    {section.heading}
                  </a>
                </h2>

                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[16px] sm:text-[17px] text-[#222222] leading-[1.78]">
                    {p}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="list-disc pl-5 space-y-2 text-[16px] text-[#222222] leading-[1.7]">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="overflow-x-auto border-t border-b border-[#111111]/15 my-5">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-[#111111]/15 font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">
                          {section.table.headers.map((h) => (
                            <th key={h} className="py-3 pr-4">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#111111]/10">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`py-3 pr-4 leading-relaxed ${
                                  cIdx === 0 ? 'font-medium text-[#111111]' : 'text-zinc-700'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.code && (
                  <div className="my-5 border border-[#111111]/15 bg-[#12141A] text-[#F1F5F9] overflow-hidden">
                    <div className="px-4 py-2 border-b border-white/10 flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-400">
                      <span>{section.code.label}</span>
                      <button
                        type="button"
                        onClick={() => void copyText(section.id, section.code!.code)}
                        className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
                      >
                        {copiedKey === section.id ? (
                          <>
                            <Check className="w-3 h-3" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copy
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 text-[13px] font-mono leading-relaxed overflow-x-auto">
                      <code>{section.code.code}</code>
                    </pre>
                  </div>
                )}

                {section.widget === 'loose-gst-sandbox' && <LooseGstSandbox />}

                {section.callout && <CalloutBox callout={section.callout} />}
              </section>
            ))}
          </div>

          {/* Synced Repo Note on Overview page */}
          {doc.slug === 'overview' && repoSnapshot && (
            <section className="mt-12 pt-6 border-t border-[#111111]/15 space-y-2 text-sm text-zinc-600">
              <div className="font-mono text-xs uppercase tracking-[0.12em] text-zinc-500">
                Documentation Source &amp; Engine Watch
              </div>
              <p className="leading-relaxed">
                Grounded in{' '}
                <a
                  href={repoSnapshot.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0018FF] hover:underline"
                >
                  {repoSnapshot.repoName}
                </a>{' '}
                (latest tracked commit{' '}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 tabular-nums">
                  {repoSnapshot.latestCommitSha}
                </code>{' '}
                on {repoSnapshot.latestCommitDate.slice(0, 10)} — “{repoSnapshot.latestCommitMessage}”).
                Brick Engine checks this repo daily so updates surface automatically.
              </p>
            </section>
          )}

          {/* Previous / Next Page Navigation */}
          <nav
            aria-label="Previous and next documentation pages"
            className="mt-14 pt-8 border-t border-[#111111]/15 grid grid-cols-1 sm:grid-cols-2 gap-4 no-print"
          >
            {prevDoc ? (
              <button
                type="button"
                onClick={() => onSelectDoc(prevDoc.slug)}
                className="text-left border border-[#111111]/15 hover:border-[#0018FF] p-4 space-y-1 transition-colors cursor-pointer"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500 inline-flex items-center gap-1">
                  <ArrowLeft className="w-3 h-3" /> Previous
                </div>
                <div className="text-base font-semibold text-[#0018FF]">{prevDoc.title}</div>
              </button>
            ) : (
              <div />
            )}

            {nextDoc && (
              <button
                type="button"
                onClick={() => onSelectDoc(nextDoc.slug)}
                className="text-left sm:text-right border border-[#111111]/15 hover:border-[#0018FF] p-4 space-y-1 transition-colors cursor-pointer"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500 inline-flex items-center gap-1 sm:justify-end">
                  Next <ArrowRight className="w-3 h-3" />
                </div>
                <div className="text-base font-semibold text-[#0018FF]">{nextDoc.title}</div>
              </button>
            )}
          </nav>
        </article>

        {/* Right "On this page" Anchor Rail */}
        <aside className="hidden xl:block no-print">
          <div className="sticky top-24 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-500">
              On this page
            </div>
            <ul className="space-y-2 text-[13px] text-zinc-600">
              {doc.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="hover:text-[#0018FF] transition-colors leading-snug block"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-[#111111]/12 space-y-2 text-xs font-mono">
              <button
                type="button"
                onClick={onBackToStoreSync}
                className="text-[#0018FF] hover:underline block cursor-pointer"
              >
                ← Product Page
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
