import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Github,
  Linkedin,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  Sparkles,
  Code2,
} from 'lucide-react';
import { PROFILE } from '../data/profileData';
import { useLocalTime } from '../hooks/useLocalTime';

export default function ContactFooter({ onOpenDoor, onOpenResume }) {
  const timeStr = useLocalTime();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    const mailSubject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Hi Anjali,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()} (${form.email.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;

    setStatus({
      type: 'success',
      text: 'Opening your email client with your message pre-filled. You can also copy anjali20607@gmail.com directly.',
    });
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer
      id="contact"
      className="relative z-10 -mt-8 rounded-t-[2rem] border-t border-[rgba(232,228,224,0.12)] overflow-hidden pt-20 pb-8 text-[#E8E4E0]"
      style={{
        background:
          'linear-gradient(180deg, #1A1818 0%, #141212 65%, #0F0E0E 100%)',
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.22em] text-[#C4B0B0] mb-3">
            <span className="w-2 h-2 rounded-full bg-[#8FBF7A] animate-pulse" />
            <span>Available for AI/ML &amp; SWE Internships</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[#E8E4E0] leading-[1.06] mb-4">
            Let&apos;s Build Something Meaningful Together.
          </h2>
          <p className="text-base text-[#E8E4E0]/70 max-w-2xl">
            B.Tech CSE (AI/ML) student at Mirai School of Technology (8.0 CGPA). Open to AI/ML
            engineering internships, full-stack collaborations, and open-source work.
          </p>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-4 sm:p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#C4B0B0]/15 border border-[#C4B0B0]/30 flex items-center justify-center text-[#C4B0B0] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono-code uppercase text-slate-400">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-white hover:text-[#C4B0B0] truncate block"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono-code bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#8FBF7A]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-white/15 bg-white/[0.04] p-4 sm:p-5 flex items-center justify-between gap-3 hover:border-[#C4B0B0]/50 transition-colors group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white shrink-0">
                  <Github className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono-code uppercase text-slate-400">GitHub</p>
                  <p className="text-sm font-medium text-white truncate">
                    github.com/{PROFILE.handle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-white/15 bg-white/[0.04] p-4 sm:p-5 flex items-center justify-between gap-3 hover:border-[#C4B0B0]/50 transition-colors group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-[#E8E4E0] shrink-0">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono-code uppercase text-slate-400">LinkedIn</p>
                  <p className="text-sm font-medium text-white truncate">
                    anjali-mishra-853651380
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white shrink-0" />
            </a>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/15 bg-white/[0.04] p-4 flex items-center justify-between hover:border-[#D6B26E]/50 transition-colors"
              >
                <div>
                  <p className="text-[10px] font-mono-code uppercase text-slate-400">LeetCode</p>
                  <p className="text-xs font-semibold text-white mt-0.5">120+ C++</p>
                </div>
                <Code2 className="w-4 h-4 text-[#D6B26E]" />
              </a>
              <a
                href={PROFILE.codechef}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/15 bg-white/[0.04] p-4 flex items-center justify-between hover:border-[#C4B0B0]/50 transition-colors"
              >
                <div>
                  <p className="text-[10px] font-mono-code uppercase text-slate-400">CodeChef</p>
                  <p className="text-xs font-semibold text-white mt-0.5">Bronze (1029)</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Functional Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-3xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 space-y-4 backdrop-blur-md"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono-code uppercase text-slate-400 mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Doe"
                  className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#C4B0B0]"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono-code uppercase text-slate-400 mb-1.5"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@company.com"
                  className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#C4B0B0]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-mono-code uppercase text-slate-400 mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="AI/ML Internship Opportunity / Project Collaboration"
                className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#C4B0B0]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono-code uppercase text-slate-400 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role, project, or idea..."
                className="w-full rounded-xl border border-white/15 bg-black/35 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#C4B0B0] resize-y"
              />
            </div>

            {status && (
              <p
                className={`text-xs rounded-xl px-4 py-2.5 border ${
                  status.type === 'error'
                    ? 'bg-rose-500/15 border-rose-400/30 text-rose-200'
                    : 'bg-[#8FBF7A]/15 border-[#8FBF7A]/30 text-[#d8eccf]'
                }`}
              >
                {status.text}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold bg-[#E8E4E0] text-[#1A1818] hover:bg-[#C4B0B0] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>
        </div>

        {/* Reference-style 3 Editorial Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-8 border-t border-white/10 text-xs text-slate-300">
          <div>
            <h3 className="font-mono-code uppercase tracking-[0.18em] text-slate-400 mb-3">
              Behind the Doors
            </h3>
            <ul className="space-y-2">
              <li>
                <button type="button" onClick={() => onOpenDoor('aiml')} className="hover:text-white cursor-pointer">
                  AI &amp; ML Lab
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenDoor('fullstack')} className="hover:text-white cursor-pointer">
                  Full-Stack Web
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenDoor('opensource')} className="hover:text-white cursor-pointer">
                  Open Source PRs
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenDoor('skills')} className="hover:text-white cursor-pointer">
                  DSA &amp; Stack
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-code uppercase tracking-[0.18em] text-slate-400 mb-3">
              Navigate
            </h3>
            <ul className="space-y-2">
              <li>
                <button type="button" onClick={() => scrollTo('home')} className="hover:text-white cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('works')} className="hover:text-white cursor-pointer">
                  The Doors
                </button>
              </li>
              <li>
                <button type="button" onClick={() => scrollTo('journey')} className="hover:text-white cursor-pointer">
                  My Story
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenResume} className="hover:text-white cursor-pointer">
                  View Resume
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono-code uppercase tracking-[0.18em] text-slate-400 mb-3">
              Status
            </h3>
            <ul className="space-y-2 text-slate-400">
              <li className="text-emerald-300">Open for AI/ML &amp; SWE Internships</li>
              <li>Ghaziabad, Uttar Pradesh, India</li>
              <li>Local time {timeStr} IST</li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs text-slate-400 mb-6">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite &amp; Framer Motion.
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#C4B0B0] font-mono-code">
            <Sparkles className="w-3.5 h-3.5" />
            {PROFILE.tagline}
          </span>
        </div>
      </div>

      {/* Reference-style edge-to-edge oversized wordmark */}
      <div
        aria-hidden="true"
        className="select-none pointer-events-none text-center font-extrabold uppercase tracking-[-0.04em] leading-[0.82] text-white/[0.045] whitespace-nowrap overflow-hidden px-2"
        style={{ fontSize: 'clamp(3.2rem, 11.8vw, 12.5rem)' }}
      >
        ANJALI MISHRA
      </div>
    </footer>
  );
}
