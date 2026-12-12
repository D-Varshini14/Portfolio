import { motion } from 'framer-motion';
import { EASE_EDITORIAL } from './MotionPrimitives';

export default function ArchitectureDiagram({ layers = [] }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
      {layers.map((layer, idx) => (
        <motion.div
          key={layer.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: idx * 0.07, ease: EASE_EDITORIAL }}
          className="relative rounded-xl border border-white/10 bg-obsidian-950/80 p-3.5"
        >
          <div className="font-mono text-[9px] uppercase tracking-widestMono text-signal">
            {String(idx + 1).padStart(2, '0')} · {layer.layer}
          </div>
          <div className="mt-1.5 font-display text-sm font-semibold text-ivory-50">
            {layer.title}
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-ivory-300">{layer.detail}</p>
          {idx < layers.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute -right-2 top-1/2 hidden h-px w-3 bg-signal/50 lg:block"
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
