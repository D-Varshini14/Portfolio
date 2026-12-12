import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import SectionHeader from './SectionHeader';
import ProjectPreview from './ProjectPreview';
import ProjectModal from './ProjectModal';
import { SectionFrame, SpotlightCard } from './MotionPrimitives';
import { portfolioData } from '../data/resume';

function ProjectRow({ project, index, onSelect }) {
  const rowRef = useRef(null);
  const reduce = useReducedMotion();
  const isReversed = index % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });
  const previewY = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <article ref={rowRef}>
      <SpotlightCard
        delay={index * 0.06}
        direction={isReversed ? 'right' : 'left'}
        className="rounded-3xl border border-white/[0.08] bg-obsidian-900/40 p-5 sm:p-8 transition-colors hover:border-signal/30"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <motion.div
            data-cursor="preview"
            style={reduce ? undefined : { y: previewY }}
            className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <ProjectPreview type={project.previewType} />
          </motion.div>

          <div className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
            <div className="mb-3 font-mono text-[11px] uppercase tracking-widestMono text-signal">
              {project.index} · {project.category}
            </div>

            <h3 className="font-display text-2xl font-bold leading-tight text-ivory-50 sm:text-[1.85rem]">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-ivory-300">{project.subtitle}</p>

            <p className="mt-4 text-sm leading-relaxed text-ivory-200">{project.summary}</p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.tools.map((tool) => (
                <motion.span
                  key={tool}
                  whileHover={{ y: -2, borderColor: 'rgba(94, 234, 212, 0.5)' }}
                  transition={{ duration: 0.15 }}
                  className="rounded-full border border-white/10 bg-obsidian-950 px-2.5 py-1 font-mono text-[11px] text-ivory-200"
                >
                  {tool}
                </motion.span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect(project)}
                className="group/btn inline-flex items-center gap-2 rounded-full bg-ivory-50 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-obsidian-950 transition-colors hover:bg-signal"
              >
                Case study
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </motion.button>

              <a
                href={project.repoUrl || portfolioData.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2.5 font-mono text-xs uppercase tracking-wider text-ivory-200 transition-colors hover:border-signal hover:text-signal"
              >
                <Github className="h-3.5 w-3.5" />
                {project.repoUrl ? 'Code' : 'GitHub'}
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-2.5 font-mono text-xs uppercase tracking-wider text-ivory-200 transition-colors hover:border-cobalt-ice hover:text-cobalt-ice"
                >
                  Live
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </article>
  );
}

export default function Projects({ selectedProject, onSelectProject }) {
  const { projects } = portfolioData;

  return (
    <SectionFrame id="projects">
      <SectionHeader
        index="01"
        eyebrow="Selected work"
        title="Systems designed end-to-end."
        kicker="Open a case study, or jump straight into the repository."
      />

      <div className="space-y-10 md:space-y-12">
        {projects.map((project, idx) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={idx}
            onSelect={onSelectProject}
          />
        ))}
      </div>

      <ProjectModal project={selectedProject} onClose={() => onSelectProject(null)} />
    </SectionFrame>
  );
}
