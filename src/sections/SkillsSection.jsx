import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  BrainCircuit,
  Layout,
  Server,
  Database,
  Binary,
  Wrench,
  Cloud,
  ExternalLink,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/profileData';

const CATEGORY_ICONS = {
  languages: Code2,
  aiml: BrainCircuit,
  frontend: Layout,
  backend: Server,
  databases: Database,
  dsa: Binary,
  tools: Wrench,
  cloud: Cloud,
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredSkill, setHoveredSkill] = useState(
    SKILL_CATEGORIES[1].skills[0] // LangChain default evidence preview
  );

  const displayedCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 border-t border-[var(--line)]"
      style={{ background: 'var(--bg-elevated)' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-mono-code uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
              Verified Technical Stack
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
              Skills Backed by Real Code
            </h2>
            <p className="text-base text-[var(--muted)]">
              Every technology listed here is directly evidenced in my GitHub repositories or
              pull requests—hover or tap any skill to inspect its source proof.
            </p>
          </motion.div>

          {/* Evidence inspector banner */}
          <div
            className="rounded-2xl border px-4 py-3 max-w-md w-full"
            style={{ background: 'var(--bg)', borderColor: 'var(--line-strong)' }}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-mono-code uppercase text-[var(--accent)]">
                Evidence: {hoveredSkill.name}
              </span>
              <a
                href={hoveredSkill.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-mono-code text-[var(--muted)] hover:text-[var(--ink)]"
              >
                <span>Open</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              {hoveredSkill.evidence}
            </p>
          </div>
        </div>

        {/* Category filter bar */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="px-3.5 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer"
            style={{
              background: selectedCategory === 'all' ? 'var(--btn-bg)' : 'var(--chip-bg)',
              color: selectedCategory === 'all' ? 'var(--btn-fg)' : 'var(--muted)',
              borderColor: selectedCategory === 'all' ? 'transparent' : 'var(--line)',
            }}
          >
            All 8 Domains
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className="px-3.5 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer"
                style={{
                  background: active ? 'var(--btn-bg)' : 'var(--chip-bg)',
                  color: active ? 'var(--btn-fg)' : 'var(--muted)',
                  borderColor: active ? 'transparent' : 'var(--line)',
                }}
              >
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* 8-Domain Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {displayedCategories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id] || Code2;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="rounded-3xl border p-5 sm:p-6 flex flex-col justify-between"
                style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0"
                      style={{
                        background: 'var(--accent-soft)',
                        borderColor: 'var(--line)',
                        color: 'var(--accent)',
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-base tracking-tight">{cat.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => {
                      const isCurrent = hoveredSkill.name === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onMouseEnter={() => setHoveredSkill(skill)}
                          onClick={() => setHoveredSkill(skill)}
                          className="px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer text-left"
                          style={{
                            background: isCurrent ? 'var(--accent-soft)' : 'var(--chip-bg)',
                            borderColor: isCurrent ? 'var(--accent)' : 'var(--line)',
                            color: isCurrent ? 'var(--ink)' : 'var(--muted)',
                          }}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
