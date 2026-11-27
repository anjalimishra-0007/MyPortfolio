import { motion } from 'framer-motion';
import { GraduationCap, Brain, Code2, GitMerge } from 'lucide-react';
import { PROFILE } from '../data/profileData';

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: 'Academic Foundation',
    text: 'Second-year B.Tech Computer Science Engineering student specializing in Artificial Intelligence & Machine Learning.',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    text: 'Exploring Python data workflows (Pandas, NumPy, Seaborn) and building grounded Retrieval-Augmented Generation systems with LangChain & ChromaDB.',
  },
  {
    icon: Code2,
    title: 'Full-Stack Craft',
    text: 'Comfortable bridging ML backends with real-world web systems using React, TypeScript, Node.js, Express, and MongoDB.',
  },
  {
    icon: GitMerge,
    title: 'Open Source Mindset',
    text: 'Actively reading large production codebases and contributing bug fixes and improvements across Python, JavaScript, and Cloud Native ecosystems.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="text-xs font-mono-code uppercase tracking-[0.22em] text-[var(--accent)]">
              About Me
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12]">
              Learning how intelligent systems think, and building software people can actually use.
            </h2>

            <div className="space-y-4 text-base leading-relaxed text-[var(--muted)]">
              <p>
                I&apos;m <strong className="text-[var(--ink)]">{PROFILE.name}</strong>, a second-year{' '}
                <strong className="text-[var(--ink)]">{PROFILE.degree}</strong> student. My
                curiosity started with understanding how code solves everyday problems—from C++ data
                structures and full-stack web portals to Python data analysis and modern GenAI
                pipelines.
              </p>
              <p>
                What excites me most about Artificial Intelligence and Machine Learning is the bridge
                between theory and dependable engineering: turning messy PDFs, real-time bus GPS
                telemetry, or raw tabular datasets into structured, verifiable intelligence.
              </p>
              <p>
                Alongside coursework and project building, I contribute to open-source repositories—having
                merged pull requests in projects like <code className="font-mono-code text-xs px-1.5 py-0.5 rounded bg-[var(--surface)] text-[var(--ink)]">microsoft/vscode-js-debug</code> and{' '}
                <code className="font-mono-code text-xs px-1.5 py-0.5 rounded bg-[var(--surface)] text-[var(--ink)]">layer5io/sistent</code> while actively working on Python issues in SymPy and OpenTelemetry.
              </p>
              <p>
                My goal is to grow into an AI/ML &amp; Software Engineer who builds trustworthy,
                well-tested intelligent applications from data layer to user interface.
              </p>
            </div>
          </motion.div>

          {/* Interactive Pillar Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="rounded-3xl border p-6 transition-colors hover:border-[var(--accent)]"
                  style={{
                    background: 'var(--bg-elevated)',
                    borderColor: 'var(--line)',
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4 border"
                    style={{
                      background: 'var(--accent-soft)',
                      borderColor: 'var(--line)',
                      color: 'var(--accent)',
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight mb-2">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--muted)]">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
