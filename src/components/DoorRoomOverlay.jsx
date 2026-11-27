import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Award,
  Trophy,
  BadgeCheck,
  ExternalLink,
} from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { DOORS_CONFIG } from '../sections/DoorsSection';
import AiMlSection from '../sections/AiMlSection';
import ProjectsSection from '../sections/ProjectsSection';
import OpenSourceSection from '../sections/OpenSourceSection';
import GitHubSection from '../sections/GitHubSection';
import SkillsSection from '../sections/SkillsSection';

const ROOM_META = {
  aiml: {
    eyebrow: 'Door 01 // Artificial Intelligence & Machine Learning',
    title: 'AI & ML Systems Lab',
    intro:
      'Context-grounded RAG systems, Edge-AI computer vision with YOLO & ByteTrack, and Python data science notebooks.',
  },
  fullstack: {
    eyebrow: 'Door 02 // Full-Stack & Frontend Engineering',
    title: 'Web Applications & Case Studies',
    intro:
      'Production MERN platforms, clean MVC commerce, TypeScript tools, and verified live deployments.',
  },
  opensource: {
    eyebrow: 'Door 03 // Upstream & Community Code',
    title: 'Open Source & GitHub Telemetry',
    intro:
      'Merged pull requests in Microsoft & CNCF ecosystems, active Python PRs in SymPy & OpenTelemetry, and live repository metrics.',
  },
  skills: {
    eyebrow: 'Door 04 // Computer Science Core',
    title: 'Technical Stack, DSA & Certifications',
    intro:
      'Eight evidence-backed technical domains, 120+ C++ LeetCode challenges, CodeChef Bronze rating, and industry certifications.',
  },
};

export default function DoorRoomOverlay({
  doorId,
  onClose,
  onSwitchDoor,
  onSelectProject,
}) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!doorId) return;
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doorId, onClose]);

  const meta = doorId ? ROOM_META[doorId] : null;
  const currentIdx = DOORS_CONFIG.findIndex((d) => d.id === doorId);
  const prevDoor =
    currentIdx >= 0
      ? DOORS_CONFIG[(currentIdx - 1 + DOORS_CONFIG.length) % DOORS_CONFIG.length]
      : null;
  const nextDoor =
    currentIdx >= 0 ? DOORS_CONFIG[(currentIdx + 1) % DOORS_CONFIG.length] : null;

  return (
    <AnimatePresence>
      {doorId && meta && (
        <motion.div
          ref={scrollRef}
          initial={{ clipPath: 'inset(14% 24% 14% 24% round 2rem)', opacity: 0.4 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0% round 0rem)', opacity: 1 }}
          exit={{ clipPath: 'inset(14% 24% 14% 24% round 2rem)', opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[105] overflow-y-auto"
          style={{ background: 'var(--bg)', color: 'var(--ink)' }}
        >
          {/* Sticky Room Bar */}
          <div className="sticky top-0 z-20 glass-panel border-x-0 border-t-0">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border cursor-pointer hover:bg-[var(--surface)]"
                style={{ borderColor: 'var(--line-strong)' }}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Doors</span>
              </button>

              {/* Quick Door Switcher Tabs inside Room */}
              <div className="hidden md:flex items-center gap-1.5">
                {DOORS_CONFIG.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => onSwitchDoor(d.id)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer"
                    style={{
                      background: d.id === doorId ? 'var(--btn-bg)' : 'transparent',
                      color: d.id === doorId ? 'var(--btn-fg)' : 'var(--muted)',
                    }}
                  >
                    {d.plate}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close room"
                className="w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer"
                style={{ borderColor: 'var(--line)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Room Banner */}
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-6 border-b border-[var(--line)]">
            <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
              {meta.eyebrow}
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-3">
              {meta.title}
            </h1>
            <p className="text-base text-[var(--muted)] max-w-2xl">{meta.intro}</p>
          </div>

          {/* Room Body */}
          <div className="pb-12">
            {doorId === 'aiml' && (
              <>
                <AiMlSection />
                <ProjectsSection onSelectProject={onSelectProject} initialFilter="AI & ML" />
              </>
            )}

            {doorId === 'fullstack' && (
              <ProjectsSection onSelectProject={onSelectProject} initialFilter="All" />
            )}

            {doorId === 'opensource' && (
              <>
                <OpenSourceSection />
                <GitHubSection />
              </>
            )}

            {doorId === 'skills' && (
              <>
                <SkillsSection />
                <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div>
                      <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-[var(--accent)] mb-1">
                        Competitive Programming &amp; Honors
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        Certifications &amp; Achievements
                      </h2>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={PROFILE.leetcode}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border hover:bg-[var(--surface)]"
                        style={{ borderColor: 'var(--line-strong)' }}
                      >
                        <span>LeetCode Profile</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={PROFILE.codechef}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border hover:bg-[var(--surface)]"
                        style={{ borderColor: 'var(--line-strong)' }}
                      >
                        <span>CodeChef Profile</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {PROFILE.achievements.map((ach, i) => {
                      const Icons = [Trophy, Award, BadgeCheck, BadgeCheck];
                      const Icon = Icons[i % Icons.length];
                      return (
                        <div
                          key={ach.label}
                          className="rounded-3xl border p-6"
                          style={{
                            background: 'var(--bg-elevated)',
                            borderColor: 'var(--line)',
                          }}
                        >
                          <Icon className="w-5 h-5 text-[var(--accent)] mb-3" />
                          <h3 className="font-semibold text-base mb-1.5">{ach.label}</h3>
                          <p className="text-xs text-[var(--muted)] leading-relaxed">
                            {ach.detail}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </>
            )}
          </div>

          {/* Room Footer Switcher (Walk between Doors) */}
          {prevDoor && nextDoor && (
            <div className="border-t border-[var(--line)] bg-[var(--bg-elevated)]">
              <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSwitchDoor(prevDoor.id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium border cursor-pointer hover:bg-[var(--surface)]"
                  style={{ borderColor: 'var(--line-strong)' }}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{prevDoor.plate}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-mono-code uppercase tracking-[0.16em] text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  Return to Hallway
                </button>

                <button
                  type="button"
                  onClick={() => onSwitchDoor(nextDoor.id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold cursor-pointer"
                  style={{ background: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
                >
                  <span>Next: {nextDoor.plate}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
