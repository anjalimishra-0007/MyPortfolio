import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FlipCalendar({ roles }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(id);
  }, [roles.length]);

  const currentRole = roles[index];
  const nextRole = roles[(index + 1) % roles.length];

  return (
    <span className="inline-block cal-perspective pt-2 pb-3 select-none align-top">
      <span
        className="relative inline-block"
        style={{
          transform: 'rotateX(10deg) rotateY(-8deg)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Dark desk stand behind stack */}
        <span
          aria-hidden="true"
          className="absolute left-1.5 -right-1 top-2 -bottom-2.5 rounded-xl pointer-events-none"
          style={{
            background: 'linear-gradient(165deg, #3a3a3a 0%, #141414 45%, #050505 100%)',
            boxShadow: '0 18px 34px -10px rgba(0, 0, 0, 0.55)',
            transform: 'translateZ(-14px)',
          }}
        />

        {/* Metallic binder rings along top */}
        <span
          aria-hidden="true"
          className="absolute -top-2.5 left-4 right-4 z-30 flex justify-between pointer-events-none"
        >
          {[0, 1, 2, 3, 4].map((ring) => (
            <span
              key={ring}
              className="w-2 h-4 rounded-full border-2 shadow-sm"
              style={{
                borderColor: '#d4d4d8',
                borderRightColor: '#71717a',
                borderBottomColor: '#71717a',
                background: 'transparent',
              }}
            />
          ))}
        </span>

        {/* Layered paper stack underneath */}
        <span
          className="relative block rounded-xl px-4 sm:px-7 pt-4 pb-3 max-w-[calc(100vw-3.25rem)]"
          style={{
            background: 'linear-gradient(180deg, #fbfaf7 0%, #f2f0eb 100%)',
            boxShadow:
              '0 2px 0 #d8d4cb, 0 4px 0 #f6f4ef, 0 6px 0 #d0cbc1, 0 8px 0 #f2f0ea, 0 10px 0 #aaa498, 0 18px 28px -8px rgba(0,0,0,0.4)',
          }}
        >
          {/* Punched holes */}
          <span
            aria-hidden="true"
            className="absolute top-1.5 left-4 right-4 flex justify-between pointer-events-none"
          >
            {[0, 1, 2, 3, 4].map((hole) => (
              <span
                key={hole}
                className="w-2 h-2 rounded-full bg-[#1b1b1b]"
                style={{ boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.25)' }}
              />
            ))}
          </span>

          {/* Under-page faint preview */}
          <span className="sr-only">{nextRole}</span>

          {/* Animated flipping paper leaf */}
          <AnimatePresence mode="wait">
            <motion.span
              key={currentRole}
              initial={{ rotateX: -78, opacity: 0.25 }}
              animate={{ rotateX: 0, opacity: 1 }}
              exit={{ rotateX: 72, opacity: 0 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '50% 0%' }}
              className="flex items-baseline justify-between gap-4 text-[#0b0b0d]"
            >
              <span className="text-lg sm:text-3xl lg:text-[2.55rem] font-bold tracking-[-0.035em] leading-[1.08] whitespace-nowrap">
                {currentRole}
              </span>
              <span className="text-[11px] font-mono-code font-semibold text-black/45 tabular-nums">
                0{index + 1}
              </span>
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
    </span>
  );
}
