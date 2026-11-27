import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { JOURNEY_MILESTONES } from '../data/profileData';

function ClockTunnelCanvas({ activeIndex }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let angle = 0;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = 460 * dpr;
      if (canvas.width !== size) {
        canvas.width = size;
        canvas.height = size;
      }
      ctx.clearRect(0, 0, size, size);

      const isDark = document.documentElement.getAttribute('data-mode') === 'dark';
      const cx = size / 2;
      const cy = size / 2;
      const rings = [0.28, 0.46, 0.64, 0.82, 0.96];

      rings.forEach((ratio, idx) => {
        const r = (size / 2) * ratio;
        const rot = angle * (idx % 2 === 0 ? 1 : -0.75) + idx * 0.45 + activeIndex * 0.18;

        ctx.strokeStyle = isDark
          ? `rgba(232, 228, 224, ${0.06 + idx * 0.015})`
          : `rgba(26, 24, 24, ${0.05 + idx * 0.015})`;
        ctx.lineWidth = 1 * dpr;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        // Clock tick marks around each dial ring (matching screenshot)
        const ticks = 36;
        for (let t = 0; t < ticks; t++) {
          const a = rot + (t / ticks) * Math.PI * 2;
          const isHour = t % 3 === 0;
          const inner = r - (isHour ? 7 : 3.5) * dpr;
          ctx.strokeStyle = isDark
            ? `rgba(232, 228, 224, ${isHour ? 0.16 : 0.07})`
            : `rgba(26, 24, 24, ${isHour ? 0.14 : 0.06})`;
          ctx.lineWidth = (isHour ? 1.3 : 0.8) * dpr;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
          ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
          ctx.stroke();
        }

        // Single rotating clock hand per ring
        const handA = rot * 1.4 + idx * 1.3;
        ctx.strokeStyle = isDark
          ? 'rgba(226, 132, 74, 0.18)'
          : 'rgba(164, 85, 44, 0.15)';
        ctx.lineWidth = 1.2 * dpr;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(handA) * (r * 0.88), cy + Math.sin(handA) * (r * 0.88));
        ctx.stroke();
      });

      if (!prefersReduced) {
        angle += 0.0028;
        raf = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(raf);
  }, [activeIndex]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute -left-24 sm:-left-20 -top-24 w-[24rem] h-[24rem] sm:w-[29rem] sm:h-[29rem] opacity-85"
    />
  );
}

export default function JourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-index'));
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0.1 }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const current = JOURNEY_MILESTONES[activeIndex] || JOURNEY_MILESTONES[0];
  const progressPct = ((activeIndex + 1) / JOURNEY_MILESTONES.length) * 100;

  return (
    <section
      id="journey"
      className="story-backdrop relative py-24 sm:py-32 overflow-x-clip"
    >
      {/* Sticky full-viewport burnt-orange + slate ambient glow just like therishithakor.com/my-story */}
      <div
        aria-hidden="true"
        className="story-amb-wash pointer-events-none sticky top-0 z-0 h-[100svh] -mb-[100svh] overflow-hidden"
      >
        <div
          className="absolute -inset-[8%] transition-all duration-1000"
          style={{
            background: `
              radial-gradient(50% 58% at 20% 42%, rgba(${current.accentRgb}, 0.42) 0%, rgba(164, 85, 44, 0.18) 38%, transparent 74%),
              radial-gradient(44% 50% at 84% 76%, rgba(${current.accentSecondaryRgb}, 0.24) 0%, transparent 72%)
            `,
          }}
        />
      </div>

      <div className="relative z-10 max-w-[88rem] mx-auto px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Year, Title & Clock Tunnel (matches uploaded screenshot) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 relative py-6">
            <ClockTunnelCanvas activeIndex={activeIndex} />

            <div className="relative z-10 space-y-3">
              <p
                className="inline-flex items-center gap-2 text-xs font-medium tracking-wide"
                style={{ color: 'var(--muted)' }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: 'var(--ink)', opacity: 0.5 }}
                />
                <span>My story</span>
              </p>

              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.025em] leading-[1.08]">
                Let&apos;s go back in time.
              </h2>

              {/* Oversized Rolling Year Display */}
              <div className="pt-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.year + activeIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="text-7xl sm:text-8xl font-bold tracking-[-0.04em] leading-none"
                    style={{ color: 'var(--ink)' }}
                  >
                    {current.year}
                  </motion.div>
                </AnimatePresence>
                <p
                  className="text-[11px] font-mono-code uppercase tracking-[0.18em] mt-4"
                  style={{ color: 'var(--muted)' }}
                >
                  {current.when}
                </p>
              </div>

              {/* Minimal Chapter Meter (01 / 05 ————) */}
              <div className="pt-3 flex items-center gap-3 max-w-xs">
                <span className="text-xs font-mono-code font-semibold tabular-nums">
                  0{activeIndex + 1}
                </span>
                <span className="text-xs font-mono-code" style={{ color: 'var(--muted)' }}>
                  / 0{JOURNEY_MILESTONES.length}
                </span>
                <div
                  className="flex-1 h-[2px] rounded-full overflow-hidden"
                  style={{ background: 'var(--line)' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${progressPct}%`,
                      background: 'var(--ink)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Open Editorial Timeline Rail (matching screenshot) */}
          <div className="lg:col-span-7 relative pl-8 sm:pl-12 pt-4 pb-12">
            {/* Vertical hairline */}
            <div
              aria-hidden="true"
              className="absolute left-2.5 top-2 bottom-2 w-[2px]"
              style={{ background: 'var(--line)' }}
            />

            <ol className="space-y-16 sm:space-y-20">
              {JOURNEY_MILESTONES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={item.title}
                    ref={(el) => (itemRefs.current[idx] = el)}
                    data-index={idx}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative cursor-pointer transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                    }`}
                  >
                    {/* Sage-Green Glowing Dot on the rail */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[2.05rem] sm:-left-[3.05rem] top-1.5 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                        isActive ? 'scale-125' : 'scale-90 opacity-60'
                      }`}
                      style={{
                        background: isActive ? '#8FBF7A' : 'var(--bg)',
                        borderColor: isActive ? '#8FBF7A' : 'var(--line-strong)',
                        boxShadow: isActive ? '0 0 0 6px rgba(143, 191, 122, 0.2)' : 'none',
                      }}
                    />

                    <p
                      className="text-[11px] font-mono-code uppercase tracking-[0.16em] mb-2"
                      style={{ color: 'var(--muted)' }}
                    >
                      {item.when}
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-1.5">
                      {item.title}
                    </h3>
                    <p
                      className="text-sm mb-4"
                      style={{ color: 'var(--muted)' }}
                    >
                      {item.org}
                    </p>
                    <ul className="space-y-2 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span className="opacity-60 select-none">–</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
