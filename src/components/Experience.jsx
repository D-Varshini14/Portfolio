import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Github } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { CountUp, EASE_EDITORIAL, SectionFrame, SpotlightCard } from './MotionPrimitives';
import { portfolioData } from '../data/resume';

export default function Experience() {
  const { experience } = portfolioData;
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const rawSpine = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const spineScale = useSpring(rawSpine, { stiffness: 180, damping: 28 });

  return (
    <SectionFrame id="experience">
      <SectionHeader
        index="02"
        eyebrow="Experience"
        title="Production engineering in live environments."
        kicker="Shipped software for a field team, then a multi-site public web estate."
      />

      <div ref={timelineRef} className="relative space-y-8 pl-6 sm:pl-10">
        <div aria-hidden="true" className="absolute bottom-1.5 left-0 top-1.5 w-px bg-white/[0.1]" />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: spineScale }}
          className="absolute bottom-1.5 left-0 top-1.5 origin-top w-px bg-gradient-to-b from-signal to-cobalt-ice"
        />

        {experience.map((item, idx) => (
          <div key={item.id} className="relative">
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0.6, opacity: 0.4 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="absolute -left-[29px] top-7 z-10 h-2.5 w-2.5 rounded-full border border-signal bg-obsidian-950 shadow-[0_0_10px_rgba(94,234,212,0.6)] sm:-left-[45px]"
            />

            <SpotlightCard
              delay={idx * 0.08}
              direction="right"
              className="rounded-2xl border border-white/[0.08] bg-obsidian-900/45 p-5 sm:p-7 transition-colors hover:border-signal/30"
            >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <div className="font-mono text-xs text-signal">{item.duration}</div>
                    <h3 className="mt-1 font-display text-xl font-bold text-ivory-50 sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-ivory-200">{item.company}</p>
                    {item.highlight && (
                      <div className="mt-4 flex items-end gap-2.5">
                        <CountUp
                          to={item.highlight.to}
                          suffix={item.highlight.suffix}
                          className="font-display text-4xl font-bold leading-none tracking-tight text-ivory-50"
                        />
                        <span className="mb-1 font-mono text-[10px] uppercase tracking-wider text-ivory-500">
                          {item.highlight.label}
                        </span>
                      </div>
                    )}
                    {item.repoUrl && (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-ivory-300 transition-colors hover:text-signal"
                      >
                        <Github className="h-3.5 w-3.5" />
                        Repository
                      </a>
                    )}
                  </div>

                  <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
                    <ul className="space-y-3">
                      {item.responsibilities.map((resp, rIdx) => (
                        <motion.li
                          key={resp}
                          initial={{ opacity: 0, x: -12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 'some' }}
                          transition={{
                            duration: 0.45,
                            delay: 0.08 + rIdx * 0.06,
                            ease: EASE_EDITORIAL,
                          }}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ivory-200"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                          <span>{resp}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.technologies.map((tech) => (
                        <motion.span
                          key={tech}
                          whileHover={{ y: -2, borderColor: 'rgba(94, 234, 212, 0.45)' }}
                          transition={{ duration: 0.15 }}
                          className="rounded-full border border-white/10 bg-obsidian-950/70 px-3 py-1 font-mono text-[11px] text-ivory-300"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
      </div>
    </SectionFrame>
  );
}
