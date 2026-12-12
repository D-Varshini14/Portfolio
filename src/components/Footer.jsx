import { motion } from 'framer-motion';
import { ArrowUp, Command, Github, Linkedin, Mail } from 'lucide-react';
import { EASE_EDITORIAL } from './MotionPrimitives';
import { portfolioData } from '../data/resume';

export default function Footer({ onOpenCommand }) {
  const year = new Date().getFullYear();
  const { profile } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
      className="relative z-10 border-t border-white/[0.08] bg-obsidian-950/90 py-10"
    >
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-start sm:items-center justify-between gap-6 px-6 sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-display text-sm font-bold text-ivory-50">
            {profile.name}
          </span>
          <span className="text-white/20">/</span>
          <span className="font-mono text-xs text-ivory-500">
            © {year} · {profile.location}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-ivory-300">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-signal"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-cobalt-ice"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-amber"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
          <button
            type="button"
            onClick={onOpenCommand}
            className="hidden sm:inline-flex items-center gap-1 transition-colors hover:text-signal"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 uppercase tracking-wider text-ivory-300 transition-colors hover:text-signal"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.footer>
  );
}
