import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Layers, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          style={{ background: 'var(--scrim)', backdropFilter: 'blur(14px)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-3xl border overflow-hidden shadow-2xl my-auto"
            style={{ background: 'var(--bg-elevated)', borderColor: 'var(--line-strong)' }}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 p-6 sm:p-8 border-b border-[var(--line)]">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-mono-code"
                    style={{
                      background: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    {project.category}
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs border"
                    style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
                  >
                    {project.origin}
                  </span>
                  <span className="text-xs font-mono-code text-[var(--muted)]">
                    {project.year}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-10 h-10 rounded-full border flex items-center justify-center shrink-0 cursor-pointer hover:bg-[var(--surface)]"
                style={{ borderColor: 'var(--line)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
              {project.screenshotUrl && (
                <div className="rounded-2xl overflow-hidden border border-[var(--line)] bg-black/40">
                  <img
                    src={project.screenshotUrl}
                    alt={`${project.title} preview`}
                    className="w-full max-h-72 object-cover object-top"
                  />
                </div>
              )}

              <p className="text-base leading-relaxed text-[var(--muted)]">
                {project.shortDescription}
              </p>

              <div
                className="rounded-2xl p-4 sm:p-5 border"
                style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[var(--accent)] mb-2">
                  <Layers className="w-4 h-4" />
                  <span>Architecture &amp; Engineering Notes</span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ink)]">
                  {project.architectureSummary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono-code uppercase tracking-wider text-[var(--muted)] mb-3">
                  Verified Key Features
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm p-3 rounded-xl border"
                      style={{ background: 'var(--chip-bg)', borderColor: 'var(--line)' }}
                    >
                      <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono-code uppercase tracking-wider text-[var(--muted)] mb-2.5">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-mono-code border"
                      style={{
                        background: 'var(--chip-bg)',
                        borderColor: 'var(--line)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-end gap-3 p-6 border-t border-[var(--line)]">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border transition-colors hover:bg-[var(--surface)]"
                style={{ borderColor: 'var(--line-strong)' }}
              >
                <Github className="w-4 h-4" />
                <span>View GitHub Repo</span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-transform hover:scale-[1.02]"
                  style={{ background: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
