import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Github, Star } from 'lucide-react';
import { EASE_EDITORIAL, SpotlightCard } from './MotionPrimitives';
import { portfolioData } from '../data/resume';

const normalize = (value = '') => value.toLowerCase().replace(/[^a-z0-9]/g, '');

export default function GitHubPanel() {
  const { profile, featuredRepos } = portfolioData;
  const username = profile.githubUsername?.trim();
  const [liveRepos, setLiveRepos] = useState([]);
  const [status, setStatus] = useState(username ? 'loading' : 'ready');

  useEffect(() => {
    if (!username) return undefined;

    const controller = new AbortController();
    const headers = { Accept: 'application/vnd.github+json' };

    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`, {
      signal: controller.signal,
      headers,
    })
      .then((res) => {
        if (!res.ok) throw new Error('GitHub API unavailable');
        return res.json();
      })
      .then((repoList) => {
        setLiveRepos(Array.isArray(repoList) ? repoList : []);
        setStatus('ready');
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('ready');
      });

    return () => controller.abort();
  }, [username]);

  const curatedList = useMemo(() => {
    return featuredRepos.map((item) => {
      const matched = liveRepos.find((repo) => {
        const repoNorm = normalize(repo.name);
        return item.matchKeys.some((key) => repoNorm.includes(key));
      });

      if (matched) {
        return {
          id: matched.id,
          name: matched.name,
          url: matched.html_url,
          description: matched.description || item.description,
          language: matched.language || item.language,
          stars: matched.stargazers_count,
          updatedAt: matched.updated_at,
          isLive: true,
        };
      }

      return {
        id: item.name,
        name: item.name,
        url:
          item.url ||
          `${profile.githubUrl}?tab=repositories&q=${encodeURIComponent(item.name.split(/\s+/)[0])}`,
        description: item.description,
        language: item.language,
        stars: null,
        updatedAt: null,
        isLive: false,
      };
    });
  }, [featuredRepos, liveRepos, profile.githubUrl]);

  return (
    <SpotlightCard
      delay={0.08}
      direction="right"
      hoverLift={false}
      className="h-full rounded-2xl border border-white/10 bg-obsidian-900/60 p-5 sm:p-6"
    >
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widestMono text-signal">
                GitHub · @{username}
              </div>
              <h3 className="mt-1 font-display text-lg font-semibold text-ivory-50">
                Repositories
              </h3>
            </div>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-ivory-200 transition-colors hover:border-signal hover:text-signal"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Profile</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          {status === 'loading' ? (
            <div className="space-y-2.5" aria-label="Loading GitHub repositories">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-16 animate-pulse rounded-xl border border-white/[0.06] bg-obsidian-950/60"
                />
              ))}
            </div>
          ) : (
            <ul className="space-y-2.5">
              {curatedList.map((repo, idx) => (
                <motion.li
                  key={repo.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                  whileHover={{ x: 4 }}
                >
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/repo block rounded-xl border border-white/[0.08] bg-obsidian-950/75 p-3.5 transition-colors hover:border-signal/50"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-medium text-sm text-ivory-50 transition-colors group-hover/repo:text-signal">
                        <FolderGit2 className="h-3.5 w-3.5 shrink-0 text-signal" />
                        <span className="truncate">{repo.name}</span>
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        {repo.stars !== null && (
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ivory-500">
                            <Star className="h-3 w-3" />
                            {repo.stars}
                          </span>
                        )}
                        <ArrowUpRight className="h-3.5 w-3.5 text-ivory-500 transition-transform group-hover/repo:translate-x-0.5 group-hover/repo:-translate-y-0.5 group-hover/repo:text-signal" />
                      </div>
                    </div>

                    {repo.description && (
                      <p className="mt-1 line-clamp-1 text-xs text-ivory-300">
                        {repo.description}
                      </p>
                    )}

                    <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-ivory-500">
                      <span>{repo.language || 'Code'}</span>
                      <span>
                        {repo.updatedAt
                          ? `updated ${new Date(repo.updatedAt).toLocaleDateString()}`
                          : 'github.com/D-Varshini14'}
                      </span>
                    </div>
                  </a>
                </motion.li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[11px] text-ivory-500">
          <span>{curatedList.length} featured repositories</span>
          <a
            href={`${profile.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ivory-300 transition-colors hover:text-signal"
          >
            All repositories →
          </a>
        </div>
      </div>
    </SpotlightCard>
  );
}
