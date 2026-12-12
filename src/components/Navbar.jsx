import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Command, FileText, Github, Linkedin, Menu, X } from 'lucide-react';
import { EASE_EDITORIAL } from './MotionPrimitives';
import { portfolioData } from '../data/resume';

const NAV_ITEMS = [
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Stack' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, onOpenResume, onOpenCommand }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-obsidian-950/85 backdrop-blur-md border-b border-white/[0.08]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-[1.5px] w-full origin-left bg-gradient-to-r from-signal via-cobalt-ice to-amber"
        />

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-8 md:h-[4.5rem]">
          {/* Monogram */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-signal"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-obsidian-900/70 font-display text-xs font-bold tracking-tight text-ivory-50 transition-all duration-300 group-hover:border-signal group-hover:text-signal">
              {portfolioData.profile.monogram}
            </span>
            <span className="hidden sm:inline font-display text-sm font-semibold tracking-tight text-ivory-50">
              {portfolioData.profile.name}
            </span>
          </a>

          {/* Desktop Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative py-1 text-xs font-medium tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-ivory-50' : 'text-ivory-300 hover:text-ivory-50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-1 h-px bg-signal"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenCommand}
              aria-label="Open command palette"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/12 bg-obsidian-900/60 px-3 py-1.5 font-mono text-[11px] text-ivory-300 transition-colors hover:border-signal/60 hover:text-ivory-50"
            >
              <Command className="h-3 w-3 text-signal" />
              <span>K</span>
            </button>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ivory-100 transition-colors hover:border-signal hover:text-signal"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-ivory-100 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-obsidian-950 px-6 py-8 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs uppercase tracking-widestMono text-ivory-300">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-ivory-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-auto flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className="flex items-baseline justify-between border-b border-white/[0.06] py-3.5"
                >
                  <span className="font-display text-2xl font-bold text-ivory-50">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-ivory-500">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-3">
              <div className="flex gap-3">
                <a
                  href={portfolioData.profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 py-3 font-mono text-xs text-ivory-100"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={portfolioData.profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 py-3 font-mono text-xs text-ivory-100"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 py-3 font-mono text-xs uppercase tracking-wider text-ivory-200"
              >
                <Command className="h-4 w-4 text-signal" />
                <span>Command palette</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-signal/50 bg-signal/10 py-3 font-mono text-xs uppercase tracking-wider text-ivory-50"
              >
                <FileText className="h-4 w-4" />
                <span>View &amp; Download Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
