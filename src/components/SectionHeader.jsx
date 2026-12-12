import { motion } from 'framer-motion';
import { EASE_EDITORIAL, HairlineDivider, MaskedReveal } from './MotionPrimitives';

export default function SectionHeader({ index, eyebrow, title, kicker }) {
  return (
    <div className="mb-12 md:mb-16">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
        className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-widestMono text-ivory-300"
      >
        <span className="inline-flex items-center justify-center rounded-full border border-signal/35 bg-signal/10 px-2.5 py-0.5 text-signal">
          {index}
        </span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.48, delay: 0.06, ease: EASE_EDITORIAL }}
          className="h-px w-8 origin-left bg-gradient-to-r from-signal/60 to-white/15"
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
      </motion.div>

      <MaskedReveal delay={0.05}>
        <h2 className="max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-ivory-50 sm:text-4xl md:text-[2.7rem]">
          {title}
        </h2>
      </MaskedReveal>

      {kicker && (
        <motion.p
          initial={{ opacity: 0, x: 14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE_EDITORIAL }}
          className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory-300"
        >
          {kicker}
        </motion.p>
      )}

      <HairlineDivider delay={0.14} className="mt-7" />
    </div>
  );
}
