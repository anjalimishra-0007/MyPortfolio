import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export const DOORS_CONFIG = [
  {
    id: 'aiml',
    plate: 'AI & ML Lab',
    subtitle: 'RAG Pipelines, Edge-AI Computer Vision & Data Science',
    description:
      'Step inside to explore my grounded HR Policy RAG Assistant (LangChain + ChromaDB + Gemini), RAAHI Edge-AI (YOLO + ByteTrack + OpenCV), and Python EDA notebooks.',
    highlights: ['Enterprise HR Policy RAG', 'RAAHI Edge-AI Vision', 'Python Data Science EDA'],
    doorBg: 'linear-gradient(165deg, #22304a 0%, #1c2840 100%)',
    roomGlow:
      'radial-gradient(circle at 50% 65%, rgba(255, 220, 174, 0.9), rgba(201, 132, 71, 0.35) 60%, transparent 85%)',
    sillRgb: '255, 196, 128',
  },
  {
    id: 'fullstack',
    plate: 'Full-Stack',
    subtitle: 'MERN Platforms, MVC Commerce & TypeScript Web Tools',
    description:
      'Production-ready web engineering—FeeFlow institutional ledger, Eventify campus portal (Team Lead), LinkQR TypeScript scanner, and ApexStore MVC.',
    highlights: ['FeeFlow (MERN + JWT)', 'Eventify (Team Lead)', 'LinkQR (React 19 + TS)'],
    doorBg: 'linear-gradient(165deg, #4a3540 0%, #3f2d37 100%)',
    roomGlow:
      'radial-gradient(circle at 50% 65%, rgba(255, 220, 174, 0.9), rgba(201, 132, 71, 0.35) 60%, transparent 85%)',
    sillRgb: '255, 196, 128',
  },
  {
    id: 'opensource',
    plate: 'Open Source',
    subtitle: 'Merged Upstream PRs & Live GitHub Engineering',
    description:
      'Real production patches merged in Microsoft vscode-js-debug and CNCF layer5io/sistent, alongside active upstream PRs in SymPy and OpenTelemetry Python.',
    highlights: ['Microsoft vscode-js-debug', 'CNCF layer5io/sistent', 'SymPy & OpenTelemetry'],
    doorBg: 'linear-gradient(165deg, #7a8670 0%, #66705d 100%)',
    roomGlow:
      'radial-gradient(circle at 50% 65%, rgba(255, 220, 174, 0.9), rgba(201, 132, 71, 0.35) 60%, transparent 85%)',
    sillRgb: '255, 196, 128',
  },
  {
    id: 'skills',
    plate: 'DSA & Stack',
    subtitle: '120+ C++ LeetCode, 8 Tech Domains & Certifications',
    description:
      'Core computer science mastery—120+ C++ algorithmic challenges on LeetCode, CodeChef Bronze Badge (1029), MongoDB CRUD certification, and 8 verified technical domains.',
    highlights: ['120+ LeetCode C++', 'CodeChef 1029 (Bronze)', 'MongoDB & Microsoft Certs'],
    doorBg: 'linear-gradient(165deg, #a4552c 0%, #8c4826 100%)',
    roomGlow:
      'radial-gradient(circle at 50% 65%, rgba(255, 220, 174, 0.9), rgba(201, 132, 71, 0.35) 60%, transparent 85%)',
    sillRgb: '255, 196, 128',
  },
];

export default function DoorsSection({ onOpenDoor }) {
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const [enteringId, setEnteringId] = useState(null);
  const activeDoor = DOORS_CONFIG[hoveredIndex];

  const handleEnter = (doorId) => {
    setEnteringId(doorId);
    setTimeout(() => {
      onOpenDoor(doorId);
      setTimeout(() => setEnteringId(null), 350);
    }, 340);
  };

  return (
    <section
      id="works"
      aria-labelledby="doors-title"
      className="doors-wall relative py-20 sm:py-28 border-b border-[var(--line)] overflow-hidden"
    >
      <div className="max-w-[88rem] mx-auto px-5 sm:px-10 lg:px-14">
        {/* Top Wall Typography + Dynamic Wall Plaque */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>My Work — One Door Per Field</span>
            </div>
            <h2
              id="doors-title"
              className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-[-0.035em] leading-[1.05]"
            >
              Intelligence happens{' '}
              <span className="text-[var(--muted)] font-normal">behind the doors.</span>
            </h2>
          </motion.div>

          {/* Dynamic Wall Plaque describing the hovered door */}
          <div
            className="lg:col-span-6 rounded-2xl border p-5 transition-all duration-300"
            style={{ background: 'var(--panel)', borderColor: 'var(--line)' }}
            aria-live="polite"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-mono-code uppercase tracking-[0.16em] text-[var(--accent)]">
                Door 0{hoveredIndex + 1} — {activeDoor.plate}
              </span>
              <button
                type="button"
                onClick={() => handleEnter(activeDoor.id)}
                className="inline-flex items-center gap-1 text-xs font-semibold hover:text-[var(--accent)] cursor-pointer"
              >
                <span>Click door to open</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-sm text-[var(--muted)] leading-relaxed mb-3">
              {activeDoor.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {activeDoor.highlights.map((h) => (
                <span
                  key={h}
                  className="px-2.5 py-1 rounded-full text-[11px] font-mono-code border"
                  style={{ background: 'var(--chip-bg)', borderColor: 'var(--line)' }}
                >
                  {h}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Arched Doors Gallery */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 lg:gap-10 items-end pt-4 pb-6">
          {DOORS_CONFIG.map((door, idx) => {
            const isHovered = hoveredIndex === idx;
            const isEntering = enteringId === door.id;
            const isDimmed = enteringId && !isEntering;

            return (
              <motion.div
                key={door.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                animate={{
                  scale: isEntering ? 1.14 : 1,
                  opacity: isDimmed ? 0.15 : 1,
                }}
                className={`door-unit relative group transition-opacity duration-500 ${
                  isHovered || isEntering
                    ? 'is-active opacity-100'
                    : 'opacity-85 hover:opacity-100'
                }`}
                onMouseEnter={() => setHoveredIndex(idx)}
              >
                <button
                  type="button"
                  onClick={() => handleEnter(door.id)}
                  onFocus={() => setHoveredIndex(idx)}
                  aria-label={`Open the ${door.plate} door`}
                  className="w-full text-left cursor-pointer focus:outline-none relative"
                >
                  <div className="door-casing">
                    <div className="door-opening">
                      {/* Light inside room behind door */}
                      <div
                        className="door-room-glow"
                        style={{
                          background: door.roomGlow,
                          opacity: isEntering ? 1 : undefined,
                        }}
                      />

                      {/* Swinging 3D door leaf */}
                      <div
                        className="door-leaf"
                        style={{
                          background: door.doorBg,
                          transform: isEntering ? 'rotateY(-68deg)' : undefined,
                        }}
                      >
                        <div className="door-flute" />
                        <div className="door-plate">{door.plate}</div>
                        <div className="door-handle" />
                      </div>
                    </div>
                  </div>

                  {/* Click to enter floating pill on hover */}
                  <span
                    className={`pointer-events-none absolute left-1/2 bottom-6 -translate-x-1/2 px-3.5 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap border shadow-lg transition-all duration-300 ${
                      isHovered
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-2'
                    }`}
                    style={{
                      background: 'var(--btn-bg)',
                      color: 'var(--btn-fg)',
                      borderColor: 'var(--line-strong)',
                    }}
                  >
                    Click to enter →
                  </span>
                </button>

                {/* Light spilling under sill */}
                <div
                  className="door-sill-light"
                  style={{
                    background: `rgba(${door.sillRgb}, 0.85)`,
                  }}
                />

                <div className="mt-4 text-center">
                  <p className="text-xs font-mono-code uppercase tracking-[0.14em] text-[var(--muted)]">
                    0{idx + 1} / {door.plate}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
