import { motion } from 'framer-motion';
import { EASE_EDITORIAL, scrollToSection } from './MotionPrimitives';

const RAIL_ITEMS = [
  { id: 'hero', index: '00', label: 'Intro' },
  { id: 'projects', index: '01', label: 'Work' },
  { id: 'experience', index: '02', label: 'Experience' },
  { id: 'skills', index: '03', label: 'Stack' },
  { id: 'credentials', index: '04', label: 'Credentials' },
  { id: 'contact', index: '05', label: 'Contact' },
];

export default function SectionRail({ activeSection }) {
  return (
    <motion.aside
      aria-label="Section progress navigation"
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.5, ease: EASE_EDITORIAL }}
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
    >
      <div className="flex flex-col items-end gap-1.5 rounded-2xl border border-white/[0.08] bg-obsidian-950/90 px-2.5 py-3">
        {RAIL_ITEMS.map((item) => {
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              aria-label={`Jump to ${item.label}`}
              aria-current={active ? 'location' : undefined}
              className="group relative flex items-center gap-2 rounded-full px-2 py-1 text-right transition-colors"
            >
              {active && (
                <motion.span
                  layoutId="section-rail-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full border border-signal/35 bg-signal/12"
                />
              )}
              <span
                className={`font-mono text-[10px] tracking-wider transition-all duration-200 ${
                  active
                    ? 'text-signal opacity-100'
                    : 'text-ivory-500 opacity-0 group-hover:opacity-100 group-hover:text-ivory-200'
                }`}
              >
                {item.label}
              </span>
              <span
                className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                  active
                    ? 'scale-125 bg-signal shadow-[0_0_8px_rgba(94,234,212,0.85)]'
                    : 'bg-white/25 group-hover:bg-ivory-200'
                }`}
              />
            </button>
          );
        })}
      </div>
    </motion.aside>
  );
}
