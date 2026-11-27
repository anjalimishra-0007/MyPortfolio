import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, GitPullRequest, FolderGit2, Cpu } from 'lucide-react';
import { PROFILE } from '../data/profileData';

export default function AbilityCardModal({ open, onClose }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 18,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
          style={{ background: 'var(--scrim)', backdropFilter: 'blur(14px)' }}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 12 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close ability card"
              className="absolute -top-12 right-0 w-10 h-10 rounded-full border flex items-center justify-center text-white bg-black/50 border-white/20 hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div
              onPointerMove={handleMove}
              onPointerLeave={resetTilt}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: 'transform 160ms ease-out',
              }}
              className="relative rounded-3xl p-[1.5px] bg-gradient-to-br from-[#efdfb2] via-[#D6B26E] to-[#9a624a] shadow-[0_30px_80px_-15px_rgba(214,178,110,0.42)]"
            >
              <div className="relative rounded-[22px] bg-gradient-to-b from-[#2a2220] via-[#171313] to-[#0a0808] text-[#E8E4E0] p-6 overflow-hidden">
                {/* Holographic warm gold foil sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-45 mix-blend-screen"
                  style={{
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 243, 212, 0.55), rgba(214, 178, 110, 0.2) 38%, transparent 70%)`,
                  }}
                />

                <div className="relative z-10 flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#D6B26E]">
                    <Sparkles className="w-3.5 h-3.5" />
                    ENGINEER CARD // 01
                  </span>
                  <span className="text-[11px] font-mono-code px-2 py-0.5 rounded-full bg-white/10 text-[#E8E4E0]">
                    B.Tech Year 2
                  </span>
                </div>

                <div className="relative z-10 rounded-2xl overflow-hidden border border-[#D6B26E]/25 bg-gradient-to-b from-[#2a2220]/70 to-[#0e0c0c] mb-5 p-4 flex items-center gap-4">
                  <img
                    src={PROFILE.portraitUrl}
                    alt={PROFILE.name}
                    className="w-20 h-20 rounded-xl object-cover object-[50%_25%] border border-[#D6B26E]/35 shrink-0"
                  />
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">{PROFILE.name}</h3>
                    <p className="text-xs text-[#C4B0B0] mt-0.5">{PROFILE.primaryRole}</p>
                    <p className="text-[11px] font-mono-code text-white/60 mt-1">
                      @{PROFILE.handle}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 grid grid-cols-3 gap-2 mb-5">
                  <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 text-center">
                    <FolderGit2 className="w-3.5 h-3.5 text-[#D6B26E] mx-auto mb-1" />
                    <p className="text-base font-bold">47</p>
                    <p className="text-[10px] text-white/60 uppercase">Public Repos</p>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 text-center">
                    <GitPullRequest className="w-3.5 h-3.5 text-[#C4B0B0] mx-auto mb-1" />
                    <p className="text-base font-bold">52</p>
                    <p className="text-[10px] text-white/60 uppercase">PRs Authored</p>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 p-2.5 text-center">
                    <Cpu className="w-3.5 h-3.5 text-[#8FBF7A] mx-auto mb-1" />
                    <p className="text-base font-bold">AI/ML</p>
                    <p className="text-[10px] text-white/60 uppercase">CSE Focus</p>
                  </div>
                </div>

                <div className="relative z-10 flex flex-wrap gap-1.5 mb-4">
                  {['Python', 'LangChain', 'ChromaDB', 'React', 'Node.js', 'C++ DSA'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono-code px-2.5 py-1 rounded-full bg-white/10 text-[#E8E4E0]"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>

                <p className="relative z-10 text-[11px] text-white/55 text-center font-mono-code">
                  Move cursor across card to inspect holographic foil
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
