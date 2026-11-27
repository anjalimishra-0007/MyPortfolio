import { useEffect, useState } from 'react';
import { GITHUB_SNAPSHOT_FALLBACK, PROFILE } from '../data/profileData';

const CACHE_KEY = 'anjali_gh_cache_v1';
const CACHE_TTL_MS = 1000 * 60 * 15;

const LANG_COLORS = {
  Python: '#38bdf8',
  JavaScript: '#a855f7',
  TypeScript: '#6366f1',
  'Jupyter Notebook': '#f59e0b',
  EJS: '#8b5cf6',
  CSS: '#ec4899',
  HTML: '#fb7185',
  'C++': '#22d3ee',
};

export function useGitHubData() {
  const [data, setData] = useState({
    ...GITHUB_SNAPSHOT_FALLBACK,
    status: 'loading',
    source: 'snapshot',
  });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.timestamp < CACHE_TTL_MS && cached.payload) {
            if (!cancelled) {
              setData({ ...cached.payload, status: 'ready', source: 'live-cached' });
            }
            return;
          }
        }
      } catch {
        // Ignore sessionStorage errors
      }

      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.handle}`),
          fetch(`https://api.github.com/users/${PROFILE.handle}/repos?per_page=100&sort=updated`),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error(`GitHub API HTTP ${userRes.status}/${reposRes.status}`);
        }

        const user = await userRes.json();
        const repos = await reposRes.json();

        const originals = repos.filter((r) => !r.fork);
        const forks = repos.filter((r) => r.fork);

        const langCounts = {};
        for (const repo of originals) {
          const lang = repo.language || 'Other';
          langCounts[lang] = (langCounts[lang] || 0) + 1;
        }
        const totalLangRepos = Math.max(
          1,
          Object.values(langCounts).reduce((a, b) => a + b, 0)
        );
        const languages = Object.entries(langCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([name, count]) => ({
            name,
            pct: Math.round((count / totalLangRepos) * 100),
            color: LANG_COLORS[name] || '#94a3b8',
          }));

        const recentRepos = originals.slice(0, 6).map((r) => ({
          name: r.name,
          language: r.language || 'Code',
          fork: r.fork,
          description: r.description || 'Public repository on GitHub',
          html_url: r.html_url,
          homepage: r.homepage || null,
          updated_at: r.updated_at,
        }));

        const payload = {
          user,
          originalCount: originals.length,
          forkCount: forks.length,
          languages: languages.length ? languages : GITHUB_SNAPSHOT_FALLBACK.languages,
          recentRepos: recentRepos.length ? recentRepos : GITHUB_SNAPSHOT_FALLBACK.recentRepos,
        };

        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), payload }));
        } catch {
          // Ignore storage quota errors
        }

        if (!cancelled) {
          setData({ ...payload, status: 'ready', source: 'live' });
        }
      } catch {
        if (!cancelled) {
          setData({
            ...GITHUB_SNAPSHOT_FALLBACK,
            status: 'fallback',
            source: 'verified-snapshot',
          });
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return data;
}
