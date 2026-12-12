import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_EDITORIAL } from './MotionPrimitives';

const NODES = [
  {
    id: 'react',
    label: 'React UI',
    sub: 'Client state',
    x: 20,
    y: 24,
    target: 'projects',
    packet: 'dispatch(editorDelta) -> ws://room-04',
  },
  {
    id: 'socket',
    label: 'Socket.IO',
    sub: 'Realtime bus',
    x: 52,
    y: 18,
    target: 'projects',
    packet: 'emit("code:sync", { room, latency: "14ms" })',
  },
  {
    id: 'node',
    label: 'Node · Express',
    sub: 'REST + AI API',
    x: 82,
    y: 28,
    target: 'projects',
    packet: 'POST /api/workspace/assist -> 200 OK',
  },
  {
    id: 'mongo',
    label: 'MongoDB · MySQL',
    sub: 'Persistence',
    x: 78,
    y: 70,
    target: 'skills',
    packet: 'db.workspaces.updateOne({ _id }, { $set })',
  },
  {
    id: 'python',
    label: 'Python · SVM',
    sub: '98% ROC-AUC',
    x: 20,
    y: 68,
    target: 'projects',
    packet: 'svm_rbf.score(X_test, y_test) -> 0.98',
  },
  {
    id: 'php',
    label: 'Production Ops',
    sub: '20+ sites · Field app',
    x: 49,
    y: 82,
    target: 'experience',
    packet: 'field_staff.sync({ active: 15, status: "ok" })',
  },
];

const EDGES = [
  ['react', 'socket'],
  ['socket', 'node'],
  ['node', 'mongo'],
  ['react', 'python'],
  ['python', 'php'],
  ['mongo', 'php'],
];

export default function HeroCanvas() {
  const [active, setActive] = useState('socket');
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return undefined;
    const ids = NODES.map((n) => n.id);
    const timer = setInterval(() => {
      setActive((prev) => ids[(ids.indexOf(prev) + 1) % ids.length]);
    }, 3200);
    return () => clearInterval(timer);
  }, [autoCycle]);

  const nodeMap = Object.fromEntries(NODES.map((n) => [n.id, n]));
  const current = nodeMap[active];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      data-cursor="preview"
      onMouseEnter={() => setAutoCycle(false)}
      onMouseLeave={() => setAutoCycle(true)}
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-obsidian-900/75 shadow-glow backdrop-blur-sm"
    >
      <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-widestMono text-ivory-300">
            architecture.topology
          </span>
        </div>
        <span className="font-mono text-[10px] text-ivory-500">
          {autoCycle ? 'auto · hover to inspect' : 'interactive'}
        </span>
      </div>

      <div className="relative aspect-[5/4] sm:aspect-[4/3] lg:aspect-[10/9]">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {EDGES.map(([a, b]) => {
            const from = nodeMap[a];
            const to = nodeMap[b];
            const lit = active === a || active === b;
            return (
              <g key={`${a}-${b}`}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  className={lit ? 'flow-line' : ''}
                  stroke={lit ? '#5EEAD4' : 'rgba(255,255,255,0.1)'}
                  strokeWidth={lit ? 0.55 : 0.35}
                />
                {lit && (
                  <circle r="0.9" fill="#7DD3FC">
                    <animateMotion
                      dur="2s"
                      repeatCount="indefinite"
                      path={`M${from.x},${from.y} L${to.x},${to.y}`}
                    />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {NODES.map((node, idx) => {
          const isActive = active === node.id;
          return (
            <motion.button
              key={node.id}
              type="button"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: isActive ? 1.04 : 1 }}
              transition={{ delay: 0.1 + idx * 0.04, duration: 0.35, ease: EASE_EDITORIAL }}
              onMouseEnter={() => setActive(node.id)}
              onFocus={() => setActive(node.id)}
              onClick={() => scrollTo(node.target)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-2.5 py-1.5 text-left transition-colors ${
                isActive
                  ? 'z-10 border-signal/70 bg-obsidian-950 text-ivory-50 shadow-[0_0_24px_-6px_rgba(94,234,212,0.45)]'
                  : 'border-white/10 bg-obsidian-950/90 text-ivory-200 hover:border-white/25'
              }`}
            >
              <div className="font-mono text-[10px] font-medium leading-none whitespace-nowrap">
                {node.label}
              </div>
              <div className="mt-1 font-mono text-[9px] text-ivory-500 whitespace-nowrap">
                {node.sub}
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="border-t border-white/[0.07] bg-obsidian-950/70 px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-widestMono text-signal">
            {current.label}
          </span>
          <span className="font-mono text-[10px] text-ivory-500">click node →</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="mt-1.5 truncate font-mono text-[11px] text-cobalt-ice"
          >
            $ {current.packet}
            <span className="cursor-blink ml-1 inline-block h-3 w-1.5 bg-signal align-middle" />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
