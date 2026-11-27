import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Download } from 'lucide-react';
import { PROFILE } from '../data/profileData';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleDownloadHtml = () => {
    const el = document.getElementById('printable-resume');
    if (!el) return;
    const htmlDoc = `<!doctype html><html><head><meta charset="utf-8"><title>Anjali_Mishra_Resume</title><style>body{font-family:Georgia,'Times New Roman',serif;max-width:820px;margin:28px auto;padding:0 24px;color:#111827;line-height:1.45;font-size:13px}h1{margin:0 0 4px;font-size:24px;text-align:center}h2{border-bottom:1px solid #111827;padding-bottom:2px;margin:14px 0 6px;font-size:13px;text-transform:uppercase;letter-spacing:.05em}ul{padding-left:18px;margin:4px 0}li{margin-bottom:3px}a{color:#1d4ed8;text-decoration:none}</style></head><body>${el.innerHTML}</body></html>`;
    const blob = new Blob([htmlDoc], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Anjali_Mishra_Resume.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          style={{ background: 'var(--scrim)', backdropFilter: 'blur(14px)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl border overflow-hidden shadow-2xl my-auto"
            style={{ background: 'var(--bg-elevated)', borderColor: 'var(--line-strong)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[var(--line)]">
              <div>
                <h3 className="font-semibold text-base">Anjali Mishra — Resume</h3>
                <p className="text-xs text-[var(--muted)]">
                  Mirai School of Technology • B.Tech CSE (AI/ML) • 8.0 CGPA
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer"
                  style={{ background: 'var(--btn-bg)', color: 'var(--btn-fg)' }}
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHtml}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border cursor-pointer"
                  style={{ borderColor: 'var(--line-strong)' }}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download HTML</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="w-9 h-9 rounded-full border flex items-center justify-center cursor-pointer"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-8 max-h-[78vh] overflow-y-auto">
              <div
                id="printable-resume"
                className="rounded-2xl bg-white text-slate-900 p-6 sm:p-9 space-y-4 shadow-inner text-[13px] leading-relaxed"
              >
                {/* Header */}
                <div className="text-center border-b border-slate-300 pb-3">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                    {PROFILE.name}
                  </h1>
                  <p className="text-xs text-slate-700 mt-1">
                    {PROFILE.location} &nbsp;|&nbsp; {PROFILE.phone} &nbsp;|&nbsp;{' '}
                    <a href={`mailto:${PROFILE.email}`} className="underline">
                      {PROFILE.email}
                    </a>
                  </p>
                  <p className="text-xs text-slate-700 mt-0.5 flex flex-wrap justify-center gap-x-2">
                    <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="underline">
                      linkedin.com/in/anjali-mishra-853651380
                    </a>
                    <span>|</span>
                    <a href={PROFILE.github} target="_blank" rel="noreferrer" className="underline">
                      github.com/anjalimishra-0007
                    </a>
                    <span>|</span>
                    <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" className="underline">
                      leetcode.com/u/ANJALI3207
                    </a>
                    <span>|</span>
                    <a href={PROFILE.codechef} target="_blank" rel="noreferrer" className="underline">
                      codechef.com/users/anj_18
                    </a>
                  </p>
                </div>

                {/* Summary */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5 mb-1.5">
                    Summary
                  </h2>
                  <p className="text-xs text-slate-800">
                    Computer Science Engineering undergraduate specializing in AI/ML at Mirai School
                    of Technology (8.0 CGPA). Active contributor to production open-source
                    ecosystems including Microsoft and CNCF. Proficient in building full-stack
                    applications with the MERN stack (React, Node.js, Express, MongoDB) and
                    production AI architectures (RAG, Computer Vision) using Python, OpenCV, YOLO,
                    and LangChain. Solved 120+ algorithmic challenges in C++.
                  </p>
                </section>

                {/* Education */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5 mb-1.5">
                    Education
                  </h2>
                  <div className="space-y-1 text-xs text-slate-800">
                    {PROFILE.education.map((edu) => (
                      <div key={edu.institution} className="flex flex-wrap justify-between gap-2">
                        <span>
                          <strong>{edu.institution}</strong> – {edu.program}
                        </span>
                        <span className="font-semibold">{edu.period}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Technical Skills */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5 mb-1.5">
                    Technical Skills
                  </h2>
                  <div className="space-y-0.5 text-xs text-slate-800">
                    <p>
                      <strong>Languages:</strong> C++, Python, JavaScript (ES6+), TypeScript, SQL,
                      HTML5, CSS3
                    </p>
                    <p>
                      <strong>Frameworks &amp; Libraries:</strong> React.js, Node.js, Express.js,
                      LangChain, Ultralytics YOLO, OpenCV, Tailwind CSS, EJS
                    </p>
                    <p>
                      <strong>Databases &amp; Tools:</strong> MongoDB, Mongoose ODM, ChromaDB, Git,
                      GitHub, Postman, Vercel, Vite, Linux/macOS CLI
                    </p>
                    <p>
                      <strong>Core Competencies:</strong> Data Structures &amp; Algorithms (DSA),
                      Retrieval-Augmented Generation (RAG), Object Detection, RBAC, MVC
                    </p>
                  </div>
                </section>

                {/* Open Source Contributions */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5 mb-1.5">
                    Open Source Contributions
                  </h2>
                  <div className="space-y-2.5 text-xs text-slate-800">
                    <div>
                      <div className="flex flex-wrap justify-between font-semibold">
                        <span>
                          Microsoft |{' '}
                          <a
                            href="https://github.com/microsoft/vscode-js-debug/pull/2459"
                            target="_blank"
                            rel="noreferrer"
                            className="underline"
                          >
                            vscode-js-debug
                          </a>
                        </span>
                        <span>Nov 2026</span>
                      </div>
                      <div className="flex flex-wrap justify-between italic text-slate-600 mb-1">
                        <span>Open Source Contributor (PR #2459 &amp; #2468 – Merged)</span>
                        <span>TypeScript, Node.js, Mocha</span>
                      </div>
                      <ul className="list-disc pl-5 space-y-0.5">
                        <li>
                          Engineered permission-free macOS default browser detection utility for VS
                          Code JavaScript debugger, replacing legacy commands requiring elevated
                          system permissions.
                        </li>
                        <li>
                          Implemented Mocha test suites covering bundle identifier fallbacks and
                          cross-environment execution; approved and merged upstream by Microsoft
                          core maintainers.
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex flex-wrap justify-between font-semibold">
                        <span>
                          Linux Foundation / CNCF |{' '}
                          <a
                            href="https://github.com/layer5io/sistent/pull/1895"
                            target="_blank"
                            rel="noreferrer"
                            className="underline"
                          >
                            layer5io/sistent
                          </a>
                        </span>
                        <span>Nov 2026</span>
                      </div>
                      <div className="flex flex-wrap justify-between italic text-slate-600 mb-1">
                        <span>Open Source Contributor (PR #1895 – Merged)</span>
                        <span>React, TypeScript, MUI</span>
                      </div>
                      <ul className="list-disc pl-5 space-y-0.5">
                        <li>
                          Implemented dynamic documentation links for configurable role-based
                          permission settings within the Sistent design system component library;
                          verified responsive layout and passed CNCF compliance suites.
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Projects */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5 mb-1.5">
                    Projects
                  </h2>
                  <div className="space-y-2.5 text-xs text-slate-800">
                    <div>
                      <div className="flex flex-wrap justify-between font-semibold">
                        <span>
                          RAAHI – Edge-AI Traffic Congestion &amp; Safety System{' '}
                          <span className="font-normal italic text-slate-600">
                            | Python, YOLO, ByteTrack, OpenCV, PyTorch
                          </span>
                        </span>
                        <span>Oct 2026</span>
                      </div>
                      <ul className="list-disc pl-5 space-y-0.5 mt-0.5">
                        <li>
                          Built an edge-compatible computer vision pipeline for transit vehicles to
                          detect vehicles and monitor traffic congestion in real-time.
                        </li>
                        <li>
                          Integrated ByteTrack multi-object tracking with calibrated ROI spatial
                          filtering to prevent double-counting across frames; engineered dual
                          classification with temporal hysteresis smoothing to eliminate state
                          flicker.
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex flex-wrap justify-between font-semibold">
                        <span>
                          Enterprise HR Policy Assistant – Context-Grounded RAG System{' '}
                          <span className="font-normal italic text-slate-600">
                            | Python, LangChain, ChromaDB, Gemini API
                          </span>
                        </span>
                        <span>Oct 2026</span>
                      </div>
                      <ul className="list-disc pl-5 space-y-0.5 mt-0.5">
                        <li>
                          Architected an intelligent RAG system indexing a 79-page enterprise HR
                          policy manual using ChromaDB vector store and all-MiniLM-L6-v2 dense
                          vector embeddings.
                        </li>
                        <li>
                          Formulated citation-grounded prompt templates enforcing deterministic source
                          attribution, eliminating hallucinations; built an automated evaluation
                          pipeline validating response retrieval accuracy.
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex flex-wrap justify-between font-semibold">
                        <span>
                          FeeFlow – Institute Fee Collection Platform{' '}
                          <span className="font-normal italic text-slate-600">
                            | React, Node.js, Express, MongoDB Atlas, JWT, Vercel
                          </span>
                        </span>
                        <span>Oct 2026</span>
                      </div>
                      <ul className="list-disc pl-5 space-y-0.5 mt-0.5">
                        <li>
                          Engineered a production-ready MERN platform featuring Role-Based Access
                          Control (Admin &amp; Student) and secure JWT authentication to streamline
                          college fee administration.
                        </li>
                        <li>
                          Implemented course fee structure CRUD, automated late fee computation,
                          partial payments, real-time ledger analytics, and automated verifiable PDF
                          receipt generation.
                        </li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex flex-wrap justify-between font-semibold">
                        <span>
                          Eventify – Full-Stack Event Management Web Platform (Team Lead){' '}
                          <span className="font-normal italic text-slate-600">
                            | React, Vite, Express, MongoDB Atlas
                          </span>
                        </span>
                        <span>Oct 2026</span>
                      </div>
                      <ul className="list-disc pl-5 space-y-0.5 mt-0.5">
                        <li>
                          Served as Team Lead coordinating sprint deliverables, Git branch hygiene,
                          and code reviews for a campus event booking portal.
                        </li>
                        <li>
                          Designed backend JWT authentication, permission verification middlewares,
                          and REST APIs managing real-time seat capacities.
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Certifications & Achievements */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-0.5 mb-1.5">
                    Certifications &amp; Achievements
                  </h2>
                  <ul className="list-disc pl-5 space-y-0.5 text-xs text-slate-800">
                    {PROFILE.achievements.map((item) => (
                      <li key={item.label}>
                        <strong>{item.label}:</strong> {item.detail}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
