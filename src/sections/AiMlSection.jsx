import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, ExternalLink, Terminal, CheckCircle2 } from 'lucide-react';
import { AIML_FOCUS_PILLARS } from '../data/profileData';

export default function AiMlSection() {
  const [activeId, setActiveId] = useState(AIML_FOCUS_PILLARS[0].id);
  const active = AIML_FOCUS_PILLARS.find((p) => p.id === activeId) || AIML_FOCUS_PILLARS[0];

  return (
    <section
      id="aiml"
      className="relative py-20 sm:py-28 border-y border-[var(--line)] overflow-hidden"
      style={{ background: 'var(--bg-elevated)' }}
    >
      {/* Subtle warm editorial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 w-[32rem] h-[32rem] rounded-full blur-3xl opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(196, 176, 176, 0.45) 0%, rgba(164, 85, 44, 0.16) 55%, transparent 80%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI &amp; Machine Learning Core</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Exploring the World of Artificial Intelligence
          </h2>
          <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
            A grounded look at my actual AI/ML experiments, Python data science notebooks,
            Retrieval-Augmented Generation architecture, and open-source Python engineering.
          </p>
        </motion.div>

        {/* Interactive Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {AIML_FOCUS_PILLARS.map((pillar) => {
            const selected = pillar.id === activeId;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveId(pillar.id)}
                className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer"
                style={{
                  background: selected ? 'var(--btn-bg)' : 'var(--chip-bg)',
                  color: selected ? 'var(--btn-fg)' : 'var(--muted)',
                  borderColor: selected ? 'transparent' : 'var(--line)',
                }}
              >
                {pillar.tab}
              </button>
            );
          })}
        </div>

        {/* Active Explorer Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl border p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
            style={{ background: 'var(--bg)', borderColor: 'var(--line-strong)' }}
          >
            {/* Left info + pipeline */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className="px-3 py-1 rounded-full text-xs font-mono-code border"
                  style={{
                    background: 'var(--accent-soft)',
                    borderColor: 'var(--line)',
                    color: 'var(--accent)',
                  }}
                >
                  {active.badge}
                </span>
                <a
                  href={active.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline text-[var(--accent)]"
                >
                  <span>Inspect Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                  {active.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--muted)]">
                  {active.summary}
                </p>
              </div>

              {/* Pipeline steps */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {active.pipeline.map((node, i) => (
                  <div
                    key={node.step}
                    className="relative rounded-2xl border p-4 transition-colors hover:border-[var(--accent)]"
                    style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono-code text-[11px] text-[var(--accent)]">
                        STAGE {node.step}
                      </span>
                      {i < active.pipeline.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--muted)] hidden sm:block" />
                      )}
                    </div>
                    <p className="font-semibold text-sm mb-1">{node.name}</p>
                    <p className="text-xs text-[var(--muted)] leading-relaxed">{node.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right verified output / evaluation console */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border p-5 sm:p-6 bg-[#1A1818] text-[#E8E4E0] border-[rgba(196,176,176,0.2)]">
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-2 text-xs font-mono-code text-[#D6B26E]">
                    <Terminal className="w-4 h-4" />
                    <span>VERIFIED EVIDENCE LOG</span>
                  </div>
                  <span className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  </span>
                </div>

                <div className="space-y-4">
                  {active.sampleEvaluations.map((ev) => (
                    <div
                      key={ev.q}
                      className="rounded-xl bg-white/[0.04] border border-white/10 p-4 space-y-2"
                    >
                      <p className="text-xs font-mono-code text-sky-300">&gt; {ev.q}</p>
                      <p className="text-sm text-white/95 leading-relaxed">{ev.a}</p>
                      <div className="flex items-center gap-1.5 pt-1 text-[11px] font-mono-code text-emerald-300/90">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{ev.cite}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-[11px] font-mono-code text-white/45 mt-5 pt-3 border-t border-white/10">
                100% grounded in verified repository files &amp; evaluation logs.
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
