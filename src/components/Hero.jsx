import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download, Eye, Github, Linkedin, Mail } from 'lucide-react';
import { CountUp, EASE_EDITORIAL, HeroMaskedReveal, RevealWords, useMagnetic } from './MotionPrimitives';
import HeroCanvas from './HeroCanvas';
import { portfolioData } from '../data/resume';

export default function Hero({ onOpenResume }) {
  const { profile } = portfolioData;
  const magnetic = useMagnetic(7);
  const heroRef = useRef(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -14]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.82, 1], [1, 1, 0.6]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[96svh] flex-col justify-center overflow-hidden pt-24 pb-16 md:pt-28 md:pb-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-45" />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.45, 0.85, 0.45], scale: [1, 1.06, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background:
            'radial-gradient(circle, rgba(94, 234, 212, 0.16) 0%, rgba(94, 234, 212, 0.04) 45%, transparent 70%)',
        }}
        className="pointer-events-none absolute -right-24 top-10 h-[520px] w-[520px] rounded-full will-change-transform"
      />

      <motion.div
        style={reduce ? undefined : { opacity: heroOpacity }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div style={reduce ? undefined : { y: leftY }} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-obsidian-900/75 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widestMono text-ivory-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              <span>{profile.statusBadge}</span>
            </motion.div>

            <HeroMaskedReveal>
              <p className="font-mono text-xs uppercase tracking-widestMono text-signal">
                {profile.role}
              </p>
            </HeroMaskedReveal>

            <HeroMaskedReveal delay={0.06}>
              <h1 className="mt-2 font-display text-5xl font-bold leading-[0.94] tracking-tightest text-ivory-50 sm:text-6xl md:text-7xl">
                {profile.name}
              </h1>
            </HeroMaskedReveal>

            <RevealWords
              text={profile.headline}
              delay={0.16}
              className="mt-6 max-w-xl text-lg leading-snug text-ivory-100 sm:text-xl"
            />

            <motion.ul
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48, ease: EASE_EDITORIAL }}
              className="mt-8 grid max-w-lg grid-cols-3 gap-2 sm:gap-3"
            >
              {profile.proof.map((item) => (
                <li
                  key={item.label}
                  className="rounded-2xl border border-white/[0.08] bg-obsidian-900/55 px-3 py-3"
                >
                  <CountUp
                    to={item.to}
                    suffix={item.suffix}
                    className="font-display text-2xl font-bold tracking-tight text-ivory-50 sm:text-3xl"
                  />
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ivory-500">
                    {item.label}
                  </div>
                </li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.56, ease: EASE_EDITORIAL }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.button
                type="button"
                ref={magnetic.ref}
                style={{ x: magnetic.x, y: magnetic.y }}
                onMouseMove={magnetic.onMouseMove}
                onMouseLeave={magnetic.onMouseLeave}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-ivory-50 px-5 py-3 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-signal"
              >
                <span>Explore work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={profile.pdfPath}
                download="Varshini_D_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-ivory-100 transition-colors hover:border-signal hover:text-signal"
              >
                <Download className="h-4 w-4" />
                Resume PDF
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-sm text-ivory-300 transition-colors hover:text-ivory-50"
              >
                <Eye className="h-4 w-4" />
                Preview
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.66 }}
              className="mt-9 flex flex-wrap items-center gap-5 border-t border-white/[0.08] pt-6 font-mono text-xs text-ivory-300"
            >
              <span className="text-ivory-500">{profile.educationLine}</span>
              <span className="hidden h-3 w-px bg-white/15 sm:block" />
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex items-center gap-1.5 hover:text-signal"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link inline-flex items-center gap-1.5 hover:text-cobalt-ice"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="editorial-link inline-flex items-center gap-1.5 hover:text-amber"
              >
                <Mail className="h-3.5 w-3.5" />
                Contact
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE_EDITORIAL }}
            style={reduce ? undefined : { y: rightY }}
            className="lg:col-span-5"
          >
            <HeroCanvas />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
