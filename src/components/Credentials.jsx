import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { EASE_EDITORIAL, SectionFrame, SlideIn, SpotlightCard } from './MotionPrimitives';
import { portfolioData } from '../data/resume';

export default function Credentials() {
  const { profile, education, certifications, coCurricular } = portfolioData;
  const [issuerFilter, setIssuerFilter] = useState('All');

  const issuers = useMemo(() => {
    const unique = Array.from(new Set(certifications.map((c) => c.issuer)));
    return ['All', ...unique];
  }, [certifications]);

  const visibleCerts = useMemo(() => {
    if (issuerFilter === 'All') return certifications;
    return certifications.filter((c) => c.issuer === issuerFilter);
  }, [certifications, issuerFilter]);

  return (
    <SectionFrame id="credentials">
      <SectionHeader
        index="04"
        eyebrow="Background & Credentials"
        title="Engineering principles, education, and verified coursework."
      />

      {/* Engineering Approach Trio */}
      <div className="mb-14 grid grid-cols-1 gap-4 md:grid-cols-3">
        {profile.engineeringFocus.map((item, idx) => (
          <SpotlightCard
            key={item.title}
            delay={idx * 0.06}
            className="rounded-2xl border border-white/[0.08] bg-obsidian-900/40 p-5 transition-colors hover:border-signal/30"
          >
            <div className="font-mono text-[10px] uppercase tracking-widestMono text-signal">
              0{idx + 1} · Core Principle
            </div>
            <h3 className="mt-2 font-display text-base font-semibold text-ivory-50">
              {item.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ivory-300">{item.detail}</p>
          </SpotlightCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left: Education & Co-Curricular */}
        <div className="lg:col-span-6 space-y-12">
          <SlideIn direction="left">
            <h3 className="font-mono text-[11px] uppercase tracking-widestMono text-cobalt-ice mb-5">
              Education
            </h3>
              <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
                {education.map((edu) => (
                  <motion.div
                    key={`${edu.institution}-${edu.degree}`}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="py-4"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-base font-bold text-ivory-50">
                        {edu.degree}
                      </span>
                      <span className="shrink-0 font-mono text-xs text-signal">
                        {edu.performance}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-4 text-xs sm:text-sm text-ivory-300">
                      <span>{edu.institution}</span>
                      <span className="font-mono text-xs text-ivory-500 shrink-0">
                        {edu.period}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </SlideIn>

            <SlideIn direction="left" delay={0.08}>
              <h3 className="font-mono text-[11px] uppercase tracking-widestMono text-ivory-300 mb-5">
                Research &amp; Leadership
              </h3>
              <ul className="space-y-3 text-sm text-ivory-300 leading-relaxed">
                {coCurricular.map((entry) => (
                  <li key={entry} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal"
                      aria-hidden="true"
                    />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </SlideIn>
          </div>

          {/* Right: Filterable Certifications */}
          <SlideIn direction="right" delay={0.06} className="lg:col-span-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-mono text-[11px] uppercase tracking-widestMono text-signal">
                Certifications
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {issuers.map((issuer) => {
                  const active = issuerFilter === issuer;
                  const shortLabel =
                    issuer === 'Tata Consultancy Services' ? 'TCS' : issuer;
                  return (
                    <button
                      key={issuer}
                      type="button"
                      onClick={() => setIssuerFilter(issuer)}
                      className={`relative rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                        active
                          ? 'text-signal'
                          : 'text-ivory-500 hover:text-ivory-200'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="cert-filter-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full border border-signal/40 bg-signal/12"
                        />
                      )}
                      {shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              <AnimatePresence mode="popLayout">
                {visibleCerts.map((cert) => (
                  <motion.div
                    key={`${cert.name}-${cert.year}`}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                  <div className="min-w-0">
                    <div className="text-sm sm:text-base font-medium text-ivory-100 transition-colors group-hover:text-ivory-50">
                      {cert.name}
                    </div>
                    <div className="mt-0.5 font-mono text-xs text-ivory-500">
                      {cert.issuer}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-mono text-xs text-ivory-300 transition-colors group-hover:text-signal">
                      {cert.year}
                    </span>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${cert.name}`}
                        className="text-ivory-300 hover:text-cobalt-ice"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </SlideIn>
        </div>
    </SectionFrame>
  );
}
