import { motion } from 'framer-motion';
import {
  Github,
  FolderGit2,
  Users,
  GitFork,
  ExternalLink,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';
import { useGitHubData } from '../hooks/useGitHubData';
import { PROFILE } from '../data/profileData';

function formatDate(iso) {
  if (!iso) return 'Recently';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export default function GitHubSection() {
  const { user, originalCount, forkCount, languages, recentRepos, source } = useGitHubData();

  return (
    <section
      id="github"
      className="py-20 sm:py-28 border-t border-[var(--line)]"
      style={{ background: 'var(--bg-elevated)' }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
              <Github className="w-3.5 h-3.5" />
              <span>Live GitHub Telemetry</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              GitHub Activity &amp; Languages
            </h2>
          </motion.div>

          <div
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-mono-code"
            style={{
              background: 'var(--bg)',
              borderColor: 'var(--line)',
              color: 'var(--muted)',
            }}
          >
            {source === 'live' || source === 'live-cached' ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Synced via GitHub API</span>
              </>
            ) : (
              <>
                <RefreshCw className="w-3.5 h-3.5 text-[#D6B26E]" />
                <span>Verified Snapshot (Rate-Limit Fallback)</span>
              </>
            )}
          </div>
        </div>

        {/* Profile Overview + Languages */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          {/* Profile Card */}
          <div
            className="lg:col-span-5 rounded-3xl border p-6 sm:p-7 flex flex-col justify-between gap-6"
            style={{ background: 'var(--bg)', borderColor: 'var(--line-strong)' }}
          >
            <div className="flex items-center gap-4">
              <img
                src={user.avatar_url}
                alt={user.name || PROFILE.name}
                className="w-16 h-16 rounded-2xl object-cover border border-[var(--line-strong)]"
              />
              <div>
                <h3 className="text-xl font-bold tracking-tight">
                  {user.name || PROFILE.name}
                </h3>
                <a
                  href={user.html_url || PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono-code text-[var(--accent)] hover:underline"
                >
                  <span>@{user.login}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <p className="text-xs text-[var(--muted)] mt-1">
                  Member since {formatDate(user.created_at)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
              <div
                className="rounded-2xl p-3.5 border"
                style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <div className="flex items-center gap-1.5 text-xs text-[var(--muted)] mb-1">
                  <FolderGit2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Public Repos</span>
                </div>
                <p className="text-2xl font-bold">{user.public_repos}</p>
              </div>

              <div
                className="rounded-2xl p-3.5 border"
                style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <div className="flex items-center gap-1.5 text-xs text-[var(--muted)] mb-1">
                  <GitFork className="w-3.5 h-3.5 text-sky-400" />
                  <span>Originals / Forks</span>
                </div>
                <p className="text-2xl font-bold">
                  {originalCount}
                  <span className="text-sm font-normal text-[var(--muted)]"> / {forkCount}</span>
                </p>
              </div>

              <div
                className="rounded-2xl p-3.5 border"
                style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <div className="flex items-center gap-1.5 text-xs text-[var(--muted)] mb-1">
                  <Users className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Followers</span>
                </div>
                <p className="text-2xl font-bold">{user.followers}</p>
              </div>

              <div
                className="rounded-2xl p-3.5 border"
                style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <div className="flex items-center gap-1.5 text-xs text-[var(--muted)] mb-1">
                  <Users className="w-3.5 h-3.5 text-[#C4B0B0]" />
                  <span>Following</span>
                </div>
                <p className="text-2xl font-bold">{user.following}</p>
              </div>
            </div>
          </div>

          {/* Languages Breakdown */}
          <div
            className="lg:col-span-7 rounded-3xl border p-6 sm:p-7 flex flex-col justify-between"
            style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
          >
            <div>
              <h3 className="text-lg font-semibold tracking-tight mb-1">
                Primary Repository Languages
              </h3>
              <p className="text-xs text-[var(--muted)] mb-6">
                Calculated across original non-fork repositories
              </p>

              {/* Stacked Bar */}
              <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-[var(--surface)] mb-6">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    style={{ width: `${Math.max(lang.pct, 4)}%`, background: lang.color }}
                    title={`${lang.name}: ${lang.pct}%`}
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-2xl border p-3.5 flex items-center justify-between"
                    style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ background: lang.color }}
                      />
                      <span className="text-xs font-medium truncate">{lang.name}</span>
                    </div>
                    <span className="font-mono-code text-xs text-[var(--muted)] ml-2">
                      {lang.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--muted)]">
              <span>52 Pull Requests authored across personal &amp; open-source projects</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[var(--ink)] hover:text-[var(--accent)]"
              >
                <span>Open Full Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Recently Updated Original Repositories */}
        <div>
          <h3 className="text-sm font-mono-code uppercase tracking-[0.18em] text-[var(--muted)] mb-4">
            Recently Updated Original Repositories
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border p-5 flex flex-col justify-between gap-3 transition-all hover:-translate-y-1 hover:border-[var(--accent)]"
                style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-semibold text-sm group-hover:text-[var(--accent)] transition-colors truncate">
                      {repo.name}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--muted)] shrink-0" />
                  </div>
                  <p className="text-xs text-[var(--muted)] leading-relaxed line-clamp-2">
                    {repo.description}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono-code text-[var(--muted)] pt-2 border-t border-[var(--line)]">
                  <span>{repo.language}</span>
                  <span>Updated {formatDate(repo.updated_at)}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
