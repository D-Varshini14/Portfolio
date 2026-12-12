import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Command,
  Copy,
  Download,
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  Search,
} from 'lucide-react';
import { EASE_EDITORIAL } from './MotionPrimitives';
import { portfolioData } from '../data/resume';

export default function CommandPalette({ open, onClose, onOpenResume, onSelectProject }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  const { profile, projects } = portfolioData;

  const actions = useMemo(() => {
    const scrollTo = (id) => {
      onClose();
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    };

    return [
      {
        id: 'nav-projects',
        group: 'Navigate',
        label: 'Jump to Selected Work',
        hint: '01',
        icon: FolderGit2,
        run: () => scrollTo('projects'),
      },
      {
        id: 'nav-experience',
        group: 'Navigate',
        label: 'Jump to Experience',
        hint: '02',
        icon: ArrowRight,
        run: () => scrollTo('experience'),
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Jump to Stack & GitHub',
        hint: '03',
        icon: ArrowRight,
        run: () => scrollTo('skills'),
      },
      {
        id: 'nav-credentials',
        group: 'Navigate',
        label: 'Jump to Credentials',
        hint: '04',
        icon: ArrowRight,
        run: () => scrollTo('credentials'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Jump to Contact',
        hint: '05',
        icon: Mail,
        run: () => scrollTo('contact'),
      },
      ...projects.map((project) => ({
        id: `proj-${project.id}`,
        group: 'Case Studies',
        label: `Inspect ${project.title}`,
        hint: project.category,
        icon: FolderGit2,
        run: () => {
          onClose();
          onSelectProject(project);
        },
      })),
      {
        id: 'action-resume-preview',
        group: 'Actions',
        label: 'Preview Interactive Resume',
        hint: 'Modal',
        icon: FileText,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'action-resume-download',
        group: 'Actions',
        label: 'Download Resume PDF',
        hint: 'PDF',
        icon: Download,
        run: () => {
          const link = document.createElement('a');
          link.href = profile.pdfPath;
          link.download = 'Varshini_D_Resume.pdf';
          link.click();
          onClose();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: copiedEmail ? 'Email Copied!' : `Copy Email (${profile.email})`,
        hint: 'Clipboard',
        icon: copiedEmail ? Check : Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopiedEmail(true);
            setTimeout(() => {
              setCopiedEmail(false);
              onClose();
            }, 700);
          } catch {
            onClose();
          }
        },
      },
      {
        id: 'link-github',
        group: 'External',
        label: 'Open GitHub Profile (D-Varshini14)',
        hint: 'github.com',
        icon: Github,
        run: () => {
          window.open(profile.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'link-linkedin',
        group: 'External',
        label: 'Open LinkedIn Profile (varshinidellirajan)',
        hint: 'linkedin.com',
        icon: Linkedin,
        run: () => {
          window.open(profile.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [copiedEmail, onClose, onOpenResume, onSelectProject, profile, projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return undefined;
    }

    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, filtered, activeIndex]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-obsidian-950/80 px-4 pt-[14vh] backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-obsidian-900 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 text-signal shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, section, or link..."
                className="w-full bg-transparent text-sm text-ivory-50 placeholder:text-ivory-500 focus:outline-none"
              />
              <kbd className="rounded border border-white/15 bg-obsidian-950 px-1.5 py-0.5 font-mono text-[10px] text-ivory-500">
                ESC
              </kbd>
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-ivory-500">
                  No matching commands for “{query}”
                </div>
              ) : (
                <ul className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const Icon = item.icon;
                    const selected = idx === activeIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.run}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                            selected
                              ? 'bg-signal/12 text-ivory-50'
                              : 'text-ivory-300 hover:bg-white/[0.04]'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                selected ? 'text-signal' : 'text-ivory-500'
                              }`}
                            />
                            <span className="truncate text-sm font-medium">{item.label}</span>
                          </div>
                          <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-ivory-500">
                            {item.hint}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] bg-obsidian-950/60 px-4 py-2.5 font-mono text-[10px] text-ivory-500">
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3 w-3 text-signal" />
                Navigate with ↑↓ · Enter to execute
              </span>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
