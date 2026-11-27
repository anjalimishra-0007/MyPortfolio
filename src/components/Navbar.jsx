import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { useLocalTime } from '../hooks/useLocalTime';
import { useScrollProgress } from '../hooks/useScrollProgress';

const NAV_ITEMS = [
  { type: 'scroll', id: 'home', label: 'Home' },
  { type: 'door', doorId: 'aiml', label: 'AI & ML' },
  { type: 'door', doorId: 'fullstack', label: 'Full-Stack' },
  { type: 'door', doorId: 'opensource', label: 'Open Source' },
  { type: 'door', doorId: 'skills', label: 'DSA & Stack' },
  { type: 'scroll', id: 'journey', label: 'My story' },
  { type: 'scroll', id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenDoor, onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const timeStr = useLocalTime();
  const { scrollY } = useScrollProgress();
  const stuck = scrollY > 24;

  const todayFormatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
  }).format(new Date());

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNav = (item) => {
    setMenuOpen(false);
    if (item.type === 'door') {
      onOpenDoor(item.doorId);
      return;
    }
    const el = document.getElementById(item.id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          stuck
            ? 'glass-panel border-t-0 border-x-0 shadow-[0_1px_0_rgba(255,255,255,0.06)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div
          className={`max-w-[88rem] mx-auto px-5 sm:px-10 lg:px-14 pr-16 sm:pr-24 flex items-center justify-between gap-6 transition-all duration-300 ${
            stuck ? 'py-3' : 'py-5'
          }`}
        >
          {/* Brand mark */}
          <button
            type="button"
            onClick={() => handleNav({ type: 'scroll', id: 'home' })}
            className="flex items-center gap-2 text-left group cursor-pointer shrink-0"
          >
            <span
              className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold tracking-tight transition-transform duration-300 group-hover:scale-105"
              style={{
                background: 'var(--accent)',
                color: '#ffffff',
              }}
            >
              A
            </span>
            <span className="font-semibold tracking-[-0.015em] text-lg sm:text-xl">
              Anjali Mishra
            </span>
          </button>

          {/* Desktop single-line nav — discipline links directly open their Door */}
          <nav aria-label="Primary" className="hidden xl:flex items-center gap-5 flex-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item)}
                className="text-sm font-normal tracking-normal transition-opacity cursor-pointer opacity-75 hover:opacity-100 whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right cluster: Local time chip + Resume + Mobile Menu */}
          <div className="flex items-center gap-3">
            <div
              className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-[0.875rem] border text-xs sm:text-sm whitespace-nowrap backdrop-blur-sm"
              style={{
                background: 'var(--chip-bg)',
                borderColor: 'var(--line)',
                color: 'var(--muted)',
              }}
            >
              <span>Local time</span>
              <span className="font-medium tabular-nums" style={{ color: 'var(--ink)' }}>
                {timeStr}
              </span>
              <span className="opacity-35">•</span>
              <span className="font-medium">{todayFormatted}</span>
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-[0.875rem] border text-xs sm:text-sm font-medium transition-colors hover:bg-[var(--chip-bg-h)] cursor-pointer"
              style={{
                background: 'var(--chip-bg)',
                borderColor: 'var(--line)',
              }}
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="xl:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-[0.875rem] border text-xs font-medium uppercase tracking-wider cursor-pointer"
              style={{
                background: 'var(--chip-bg)',
                borderColor: 'var(--line)',
                color: 'var(--ink)',
              }}
            >
              <Menu className="w-4 h-4" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Mobile / Drawer Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex flex-col justify-between p-6 sm:p-10"
            style={{ background: 'var(--bg)', color: 'var(--ink)' }}
          >
            <div className="flex items-center justify-between pr-12">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[var(--accent)]" />
                <span className="text-xs font-mono-code uppercase tracking-[0.2em] text-[var(--muted)]">
                  Navigation
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 rounded-full border flex items-center justify-center cursor-pointer"
                style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-auto py-8">
              {NAV_ITEMS.map((item, index) => (
                <motion.button
                  key={item.label}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04 }}
                  onClick={() => handleNav(item)}
                  className="flex items-center justify-between px-5 py-4 rounded-2xl border text-left transition-colors cursor-pointer hover:border-[var(--accent)]"
                  style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                >
                  <div>
                    <span className="text-xl sm:text-2xl font-semibold tracking-tight block">
                      {item.label}
                    </span>
                    {item.type === 'door' && (
                      <span className="text-[11px] font-mono-code uppercase text-[var(--muted)]">
                        Enter Door
                      </span>
                    )}
                  </div>
                  <span className="font-mono-code text-xs text-[var(--muted)]">
                    0{index + 1}
                  </span>
                </motion.button>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--line)] text-xs text-[var(--muted)]">
              <span>{PROFILE.tagline}</span>
              <div className="flex items-center gap-4">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-[var(--ink)]"
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-[var(--ink)]"
                >
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenResume();
                  }}
                  className="underline hover:text-[var(--ink)] cursor-pointer"
                >
                  Resume
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
