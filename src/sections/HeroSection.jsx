import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BrainCircuit,
  Eye,
  GitMerge,
  Code2,
  Github,
  FileText,
} from 'lucide-react';
import { PROFILE } from '../data/profileData';
import FlipCalendar from '../components/FlipCalendar';
import NeuralCanvas from '../components/NeuralCanvas';

const HERO_SLIDES = [
  {
    caption: 'Door 01 // AI & ML',
    title: 'HR Policy RAG System',
    doorId: 'aiml',
    icon: BrainCircuit,
  },
  {
    caption: 'Door 02 // Full-Stack',
    title: 'FeeFlow & Eventify',
    doorId: 'fullstack',
    icon: Eye,
  },
  {
    caption: 'Door 03 // Open Source',
    title: 'Microsoft & CNCF PRs',
    doorId: 'opensource',
    icon: GitMerge,
  },
  {
    caption: 'Door 04 // DSA & Stack',
    title: '120+ C++ LeetCode',
    doorId: 'skills',
    icon: Code2,
  },
];

const HERO_ECOSYSTEMS = [
  'Microsoft OSS',
  'CNCF / Layer5',
  'SymPy Python',
  'OpenTelemetry',
];

export default function HeroSection({ onOpenAbilityCard, onOpenResume, onOpenDoor }) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3600);
    return () => clearInterval(id);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const currentSlide = HERO_SLIDES[slideIdx];
  const SlideIcon = currentSlide.icon;

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate overflow-hidden rounded-b-[2rem] border-b border-[var(--line)] min-h-[100svh] flex flex-col justify-between"
      style={{ background: 'var(--hero-grad)' }}
    >
      <NeuralCanvas />

      {/* Subtle top/bottom vignette matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/20"
      />

      {/* Right-side Portrait Stage anchored onto the bottom status hairline (desktop) */}
      <div className="hidden lg:block absolute inset-0 z-[2] pointer-events-none">
        <div className="max-w-[88rem] mx-auto h-full relative px-14">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-14 bottom-14 w-[39%] max-w-[30rem] h-[min(78vh,46rem)] pointer-events-auto group"
          >
            {/* Large soft editorial watermark behind portrait */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -left-16 bottom-[22%] font-bold tracking-[-0.03em] leading-none text-white/[0.08] text-[9rem] whitespace-nowrap"
            >
              ANJALI
            </span>

            {/* Portrait Container */}
            <div className="relative w-full h-full rounded-t-[2rem] overflow-hidden border border-b-0 border-[var(--line-strong)] bg-[#141319] shadow-2xl">
              <img
                src={PROFILE.portraitUrl}
                alt={`${PROFILE.name} portrait`}
                className="w-full h-full object-cover object-[50%_22%] transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10 pointer-events-none"
              />

              {/* Signature "My ability card" pill positioned on portrait bottom-left */}
              <button
                type="button"
                onClick={onOpenAbilityCard}
                className="absolute left-5 bottom-6 z-10 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium text-white border border-white/25 bg-black/65 backdrop-blur-md hover:bg-black/85 hover:-translate-y-0.5 transition-all cursor-pointer shadow-lg"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D6B26E]" />
                <span>My ability card</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content Shell */}
      <div className="relative z-20 flex-1 flex flex-col justify-center max-w-[88rem] w-full mx-auto px-5 sm:px-10 lg:px-14 pt-24 pb-8 lg:py-24">
        <div className="lg:w-[58%] flex flex-col justify-between gap-10">
          {/* Top-Left Block: Eyebrow + Big Headline + Flip Calendar + CTAs */}
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="inline-flex items-center gap-2 text-sm font-medium"
              style={{ color: 'var(--muted)' }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: 'var(--ink)', opacity: 0.55 }}
              />
              <span>B.Tech CSE (AI &amp; ML) • Second Year</span>
            </motion.p>

            <h1 className="text-[2.65rem] sm:text-[3.75rem] md:text-[4.35rem] lg:text-[4.85rem] font-semibold tracking-[-0.025em] leading-[0.98]">
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22 }}
                className="block"
              >
                Hi, I&apos;m Anjali.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="block font-semibold mt-1"
                style={{ color: 'var(--muted)' }}
              >
                I am a
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.42 }}
                className="block mt-1"
              >
                <FlipCalendar roles={PROFILE.roles} />
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5 }}
              className="text-sm sm:text-base leading-relaxed max-w-xl"
              style={{ color: 'var(--muted)' }}
            >
              {PROFILE.heroIntro}
            </motion.p>

            {/* Primary & Secondary Pills matching reference .ctas */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.56 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full text-sm font-medium transition-transform hover:scale-[1.03] cursor-pointer"
                style={{ background: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
              >
                <span>Let&apos;s Connect</span>
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-0.5"
                  style={{ background: 'var(--bg)', color: 'var(--ink)' }}
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('works')}
                className="inline-flex items-center px-6 py-3 rounded-full text-sm font-medium border transition-colors hover:bg-[var(--chip-bg-h)] cursor-pointer"
                style={{ borderColor: 'var(--line)' }}
              >
                Explore My Work
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-sm font-medium border transition-colors hover:bg-[var(--chip-bg-h)]"
                style={{ borderColor: 'var(--line)' }}
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full text-sm font-medium border transition-colors hover:border-[var(--accent)] cursor-pointer"
                style={{ borderColor: 'var(--line)' }}
              >
                <FileText className="w-4 h-4 text-[var(--accent)]" />
                <span>Resume</span>
              </button>
            </motion.div>
          </div>

          {/* Mobile/Tablet Portrait (stacked cleanly before bottom card) */}
          <div className="lg:hidden relative rounded-3xl overflow-hidden border border-[var(--line-strong)] aspect-[4/4.4] max-w-sm bg-[#141319]">
            <img
              src={PROFILE.portraitUrl}
              alt={`${PROFILE.name} portrait`}
              className="w-full h-full object-cover object-[50%_24%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <button
              type="button"
              onClick={onOpenAbilityCard}
              className="absolute left-4 bottom-4 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-white border border-white/25 bg-black/65 backdrop-blur-md cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D6B26E]" />
              <span>My ability card</span>
            </button>
          </div>

          {/* Bottom-Left Row: Reference-style Mini Hero Carousel (.hcard) + Ecosystems (.partners) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.64 }}
            className="flex flex-col sm:flex-row sm:items-end gap-6 lg:gap-8 pt-2"
          >
            {/* Mini Hero Highlight Card (.hcard) */}
            <div
              className="w-full sm:w-[20rem] rounded-[1.25rem] p-2 border backdrop-blur-md shadow-sm"
              style={{
                background: 'var(--panel)',
                borderColor: 'var(--line)',
              }}
            >
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onOpenDoor(currentSlide.doorId)}
                  className="w-24 h-24 rounded-[0.875rem] shrink-0 flex items-center justify-center cursor-pointer transition-transform hover:scale-[1.03]"
                  style={{ background: 'var(--ink)', color: 'var(--accent)' }}
                  aria-label={`Open ${currentSlide.title}`}
                >
                  <SlideIcon className="w-8 h-8" />
                </button>

                <div
                  className="flex-1 min-w-0 rounded-[0.875rem] p-3 flex flex-col justify-between"
                  style={{ background: 'var(--chip-bg)' }}
                >
                  <div className="min-h-[3rem] cursor-pointer" onClick={() => onOpenDoor(currentSlide.doorId)}>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentSlide.title}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p
                          className="text-[10px] font-medium uppercase tracking-wider"
                          style={{ color: 'var(--muted)' }}
                        >
                          {currentSlide.caption}
                        </p>
                        <p className="text-sm font-medium leading-snug mt-0.5 truncate">
                          {currentSlide.title}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1">
                      {HERO_SLIDES.map((s, i) => (
                        <button
                          key={s.title}
                          type="button"
                          onClick={() => setSlideIdx(i)}
                          aria-label={`Show highlight ${i + 1}`}
                          className={`h-1 rounded-full transition-all cursor-pointer ${
                            i === slideIdx ? 'w-4 bg-[var(--ink)]' : 'w-1.5 bg-[var(--line-strong)]'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                        }
                        aria-label="Previous highlight"
                        className="w-7 h-7 rounded-full border flex items-center justify-center cursor-pointer hover:bg-[var(--chip-bg-h)]"
                        style={{ borderColor: 'var(--line)' }}
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                        aria-label="Next highlight"
                        className="w-7 h-7 rounded-full border flex items-center justify-center cursor-pointer hover:bg-[var(--chip-bg-h)]"
                        style={{ borderColor: 'var(--line)' }}
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Partners / Verified Ecosystems (.partners) */}
            <div className="pb-1">
              <p
                className="text-xs font-medium mb-2.5"
                style={{ color: 'var(--muted)' }}
              >
                Open-source &amp; engineering ecosystems
              </p>
              <ul className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 text-xs font-medium">
                {HERO_ECOSYSTEMS.map((eco) => (
                  <li key={eco} className="flex items-center gap-1.5 opacity-75">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                    <span className="whitespace-nowrap">{eco}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Reference-style Bottom Status Hairline (.hero__bar) */}
      <div className="relative z-20 border-t border-[var(--line)]">
        <div className="max-w-[88rem] mx-auto px-5 sm:px-10 lg:px-14 h-14 flex items-center justify-between gap-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.06em]" style={{ color: 'var(--muted)' }}>
          <span>Available for AI/ML &amp; SWE internships</span>
          <span className="hidden md:inline">
            Mirai School of Technology • 8.0 CGPA • Ghaziabad, India
          </span>
          <button
            type="button"
            onClick={() => scrollTo('works')}
            className="inline-flex items-center gap-1.5 hover:text-[var(--ink)] transition-colors cursor-pointer"
          >
            <span>Scroll to explore</span>
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
