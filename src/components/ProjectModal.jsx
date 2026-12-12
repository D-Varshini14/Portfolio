import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import ArchitectureDiagram from './ArchitectureDiagram';
import { EASE_EDITORIAL } from './MotionPrimitives';
import { portfolioData } from '../data/resume';

export default function ProjectModal({ project, onClose }) {
  const { profile } = portfolioData;

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const githubDestination = project?.repoUrl || `${profile.githubUrl}?tab=repositories`;
  const githubLabel = project?.repoUrl ? 'Source Code' : 'GitHub Repositories';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian-950/85 p-4 sm:p-6 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-obsidian-900 p-6 shadow-2xl sm:p-10"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-6">
              <div>
                <div className="mb-2 font-mono text-[11px] uppercase tracking-widestMono text-signal">
                  {project.index} · {project.category}
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-ivory-50 leading-tight"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-ivory-300">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-obsidian-950 text-ivory-200 transition-colors hover:border-signal hover:text-ivory-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="my-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/[0.08] bg-obsidian-950/70 p-4">
                <div className="font-mono text-[10px] uppercase tracking-widestMono text-ivory-500">
                  Problem
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ivory-200">{project.problem}</p>
              </div>
              <div className="rounded-xl border border-signal/25 bg-signal/[0.04] p-4">
                <div className="font-mono text-[10px] uppercase tracking-widestMono text-signal">
                  Implementation
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-ivory-200">
                  {project.implementation}
                </p>
              </div>
            </div>

            {project.architecture && (
              <div className="mb-8">
                <h4 className="mb-3 font-mono text-[11px] uppercase tracking-widestMono text-ivory-500">
                  System Architecture
                </h4>
                <ArchitectureDiagram layers={project.architecture} />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-widestMono text-ivory-500 mb-3">
                  Role &amp; Engineering Ownership
                </h4>
                <ul className="space-y-2.5">
                  {project.roleContributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ivory-200 leading-relaxed"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-widestMono text-ivory-500 mb-3">
                  Key Capabilities
                </h4>
                <ul className="space-y-2.5">
                  {project.keyFunctionalities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ivory-200 leading-relaxed"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt-ice"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/10 bg-obsidian-950 px-3 py-1 font-mono text-xs text-ivory-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={githubDestination}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 font-mono text-xs text-ivory-100 transition-colors hover:border-signal hover:text-signal"
                >
                  <Github className="h-4 w-4" />
                  <span>{githubLabel}</span>
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-ivory-50 px-4 py-2 font-mono text-xs font-semibold text-obsidian-950 transition-colors hover:bg-signal"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
