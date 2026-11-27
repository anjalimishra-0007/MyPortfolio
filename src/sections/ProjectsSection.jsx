import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/profileData';

const CATEGORIES = ['All', 'AI & ML', 'Full-Stack', 'Frontend & Tools'];

function StylizedPreview({ project }) {
  return (
    <div
      className="w-full h-full p-5 flex flex-col justify-between relative overflow-hidden"
      style={{
        background: `radial-gradient(110% 90% at 80% 10%, ${project.accent}33 0%, rgba(12,11,18,0.96) 72%)`,
      }}
    >
      <div className="flex items-center justify-between text-[11px] font-mono-code text-white/60">
        <span>{project.origin}</span>
        <span>{project.year}</span>
      </div>

      {/* Mini UI wireframe preview */}
      <div className="my-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 space-y-2.5 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/30" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
          </div>
          <span
            className="text-[10px] font-mono-code px-2 py-0.5 rounded-full"
            style={{ background: `${project.accent}28`, color: '#e9d5ff' }}
          >
            {project.category}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {project.metrics.map((m) => (
            <div key={m.label} className="rounded-lg bg-black/35 border border-white/10 p-2">
              <p className="text-[9px] uppercase tracking-wider text-white/50 truncate">
                {m.label}
              </p>
              <p className="text-xs font-semibold text-white truncate mt-0.5">{m.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {project.technologies.slice(0, 4).map((t) => (
          <span
            key={t}
            className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-white/10 text-white/80"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ProjectsSection({ onSelectProject, initialFilter = 'All' }) {
  const [filter, setFilter] = useState(initialFilter);

  const visibleProjects =
    filter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
              <Layers className="w-3.5 h-3.5" />
              <span>Selected Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
              Featured Projects
            </h2>
            <p className="text-base text-[var(--muted)]">
              Curated from 47 public repositories—clearly distinguishing original builds, team
              leadership, and collaborative AI/backend contributions.
            </p>
          </motion.div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className="px-4 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer"
                  style={{
                    background: active ? 'var(--btn-bg)' : 'var(--chip-bg)',
                    color: active ? 'var(--btn-fg)' : 'var(--muted)',
                    borderColor: active ? 'transparent' : 'var(--line)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group rounded-3xl border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--accent)]"
              style={{
                background: 'var(--bg-elevated)',
                borderColor: 'var(--line)',
              }}
            >
              <div>
                {/* Visual Preview Window */}
                <div
                  onClick={() => onSelectProject(project)}
                  className="relative h-52 overflow-hidden border-b border-[var(--line)] cursor-pointer bg-[#0f0e17]"
                >
                  {project.screenshotUrl ? (
                    <>
                      <img
                        src={project.screenshotUrl}
                        alt={`${project.title} screenshot`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono-code text-white/90">
                        <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15">
                          {project.origin}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#1A1818]/85 text-[#E8E4E0] border border-white/15 backdrop-blur-md">
                          {project.category}
                        </span>
                      </div>
                    </>
                  ) : (
                    <StylizedPreview project={project} />
                  )}

                  {/* Hover inspect pill */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-medium bg-black/75 text-white border border-white/20 backdrop-blur-md">
                      <Sparkles className="w-3 h-3 text-[#D6B26E]" />
                      Inspect
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight mb-2 group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[var(--muted)] leading-relaxed line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Key features preview */}
                  <ul className="space-y-1.5 text-xs text-[var(--muted)]">
                    {project.keyFeatures.slice(0, 2).map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full text-[11px] font-mono-code border"
                        style={{
                          background: 'var(--chip-bg)',
                          borderColor: 'var(--line)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-1 text-[11px] font-mono-code text-[var(--muted)]">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Actions */}
              <div className="px-6 py-4 border-t border-[var(--line)] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border hover:bg-[var(--surface)] transition-colors"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Code</span>
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} Live Demo`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-transform hover:scale-[1.03]"
                      style={{ background: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
                    >
                      <span>Live</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
