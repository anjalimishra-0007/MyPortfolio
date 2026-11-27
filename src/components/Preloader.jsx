import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BANDS = [
  { color: '#22304a', delay: 0 },
  { color: '#4a3540', delay: 0.06 },
  { color: '#7a8670', delay: 0.12 },
  { color: '#a4552c', delay: 0.18 },
];

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setVisible(false), 820);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[120] overflow-hidden bg-[#1A1818] flex flex-col justify-between p-6 sm:p-10 pointer-events-none"
        >
          <div className="absolute inset-0 flex flex-col">
            {BANDS.map((band, idx) => (
              <motion.div
                key={idx}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.45, delay: band.delay, ease: [0.22, 1, 0.36, 1] }}
                style={{ backgroundColor: band.color, transformOrigin: 'bottom' }}
                className="flex-1 w-full opacity-45"
              />
            ))}
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs font-mono-code uppercase tracking-[0.22em] text-[#E8E4E0]/70">
            <span>ANJALI MISHRA // PORTFOLIO</span>
            <span>AI &amp; ML</span>
          </div>

          <div className="relative z-10 flex items-end justify-between">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-xs uppercase tracking-[0.24em] text-[#C4B0B0] mb-2">
                Initializing Experience
              </p>
              <p className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#E8E4E0]">
                Exploring Intelligence.
              </p>
            </motion.div>
            <span className="font-mono-code text-xs text-[#D6B26E]">100%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
