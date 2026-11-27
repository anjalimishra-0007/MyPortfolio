import { useState } from 'react';
import { motion } from 'framer-motion';
import { GitMerge, GitPullRequest, ExternalLink, Sparkles } from 'lucide-react';
import { OPEN_SOURCE_DATA } from '../data/profileData';

const TABS = [
  { id: 'merged', label: `Merged PRs (${OPEN_SOURCE_DATA.mergedPRs.length})` },
  { id: 'open', label: `Open / Under Review (${OPEN_SOURCE_DATA.openPRs.length})` },
  { id: 'all', label: 'All Highlighted PRs' },
];

export default function OpenSourceSection() {
  const [tab, setTab] = useState('merged');

  const items =
    tab === 'merged'
      ? OPEN_SOURCE_DATA.mergedPRs.map((p) => ({ ...p, status: 'merged' }))
      : tab === 'open'
      ? OPEN_SOURCE_DATA.openPRs.map((p) => ({ ...p, status: 'open' }))
      : [
          ...OPEN_SOURCE_DATA.mergedPRs.map((p) => ({ ...p, status: 'merged' })),
          ...OPEN_SOURCE_DATA.openPRs.map((p) => ({ ...p, status: 'open' })),
        ];

  return (
    <section id="opensource" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
              <GitMerge className="w-3.5 h-3.5" />
              <span>Open Source Journey</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
              Upstream Contributions &amp; PRs
            </h2>
            <p className="text-base text-[var(--muted)]">
              Verified pull requests authored across Python scientific computing, observability,
              developer tools, and web ecosystems—clearly distinguishing merged PRs from open
              submissions under review.
            </p>
          </motion.div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className="px-4 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer"
                  style={{
                    background: active ? 'var(--btn-bg)' : 'var(--chip-bg)',
                    color: active ? 'var(--btn-fg)' : 'var(--muted)',
                    borderColor: active ? 'transparent' : 'var(--line)',
                  }}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* PR Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {items.map((pr, idx) => {
            const isMerged = pr.status === 'merged';
            return (
              <motion.a
                key={pr.url}
                href={pr.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25) }}
                className="group rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-1 hover:border-[var(--accent)]"
                style={{ background: 'var(--bg-elevated)', borderColor: 'var(--line)' }}
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-semibold text-[var(--ink)]">
                      {pr.repo}{' '}
                      <span className="text-[var(--muted)] font-normal">{pr.number}</span>
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono-code ${
                        isMerged
                          ? 'bg-[#8FBF7A]/15 text-[#8FBF7A] border border-[#8FBF7A]/35'
                          : 'bg-[#D6B26E]/15 text-[#D6B26E] border border-[#D6B26E]/35'
                      }`}
                    >
                      {isMerged ? (
                        <GitMerge className="w-3 h-3" />
                      ) : (
                        <GitPullRequest className="w-3 h-3" />
                      )}
                      {isMerged ? 'Merged' : 'Open'}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base font-medium leading-snug group-hover:text-[var(--accent)] transition-colors">
                    {pr.title}
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs text-[var(--muted)] pt-2 border-t border-[var(--line)]">
                  <span>{pr.area}</span>
                  <span className="inline-flex items-center gap-1 font-mono-code">
                    {pr.date}
                    <ExternalLink className="w-3 h-3 opacity-70 group-hover:opacity-100" />
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Ecosystems Explored */}
        <div
          className="rounded-3xl border p-6"
          style={{ background: 'var(--bg-elevated)', borderColor: 'var(--line)' }}
        >
          <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.18em] text-[var(--muted)] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Open-Source Repositories Studied &amp; Forked</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {OPEN_SOURCE_DATA.exploredEcosystems.map((eco) => (
              <span
                key={eco}
                className="px-3 py-1.5 rounded-full text-xs font-medium border"
                style={{
                  background: 'var(--chip-bg)',
                  borderColor: 'var(--line)',
                  color: 'var(--muted)',
                }}
              >
                {eco}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
