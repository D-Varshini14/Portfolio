import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import TechIcon from './TechIcon';
import GitHubPanel from './GitHubPanel';
import { EASE_EDITORIAL, SectionFrame, SpotlightCard } from './MotionPrimitives';
import { portfolioData } from '../data/resume';

export default function Skills() {
  const { skillGroups } = portfolioData;

  return (
    <SectionFrame id="skills">
      <SectionHeader
        index="03"
        eyebrow="Stack & Open Source"
        title="Technologies applied across production and research."
        kicker="Grouped by engineering domain alongside live GitHub repositories."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {skillGroups.map((group, idx) => (
            <SpotlightCard
              key={group.id}
              delay={idx * 0.06}
              direction={idx % 2 === 0 ? 'left' : 'up'}
              className="rounded-2xl border border-white/[0.08] bg-obsidian-900/40 p-5 sm:p-6 transition-colors hover:border-signal/30"
            >
              <div className="mb-4 font-mono text-[11px] uppercase tracking-widestMono text-signal">
                {group.title}
              </div>
              <ul className="space-y-2.5">
                {group.items.map((skill, sIdx) => (
                  <motion.li
                    key={skill.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.04 + sIdx * 0.03,
                      ease: EASE_EDITORIAL,
                    }}
                    whileHover={{ x: 4 }}
                    className="group/item flex items-center justify-between gap-3 rounded-xl border border-transparent px-2.5 py-2 transition-colors hover:border-white/[0.08] hover:bg-obsidian-950/65"
                  >
                    <div className="flex items-center gap-2.5 text-sm font-medium text-ivory-100">
                      <TechIcon
                        name={skill.icon}
                        className="h-4 w-4 shrink-0 text-ivory-300 transition-transform duration-300 group-hover/item:scale-110 group-hover/item:text-signal"
                      />
                      <span>{skill.name}</span>
                    </div>
                    <span className="skill-note text-right font-mono text-[10px] text-ivory-500 transition-opacity duration-300">
                      {skill.note}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>

        <div className="lg:col-span-5">
          <GitHubPanel />
        </div>
      </div>
    </SectionFrame>
  );
}
