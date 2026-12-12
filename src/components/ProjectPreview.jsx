import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Bot, Code2, Play, Radio, Sparkles } from 'lucide-react';
import { EASE_EDITORIAL } from './MotionPrimitives';

export default function ProjectPreview({ type }) {
  if (type === 'collabforge') return <CollabForgePreview />;
  return <MlClassificationPreview />;
}

const SYNC_EVENTS = [
  {
    id: 'delta',
    line: "io.to(roomId).emit('code:sync', delta);",
    peer: 'Varshini · room-04',
    aiTip: 'Batch cursor & buffer deltas over 40ms windows to keep WebSocket frame overhead flat.',
  },
  {
    id: 'chat',
    line: "socket.on('chat:send', (msg) => saveMessage(roomId, msg));",
    peer: 'Peer-02 · room-04',
    aiTip: 'Message persisted to MongoDB and fanned out to 2 active room participants.',
  },
  {
    id: 'ai',
    line: "const hint = await aiAssistant.analyze(buffer, cursor);",
    peer: 'AI Assist · room-04',
    aiTip: 'Suggested extracting room-state reducer for deterministic replay across reconnects.',
  },
];

function CollabForgePreview() {
  const [tab, setTab] = useState('workspace');
  const [eventIdx, setEventIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || tab !== 'workspace') return undefined;
    const timer = setInterval(() => {
      setEventIdx((prev) => (prev + 1) % SYNC_EVENTS.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [paused, tab]);

  const activeEvent = SYNC_EVENTS[eventIdx];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="overflow-hidden rounded-2xl border border-white/10 bg-obsidian-950 transition-colors duration-300 hover:border-signal/40"
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-obsidian-900/70 px-4 py-2.5">
        <span className="font-mono text-[11px] text-ivory-300">collabforge / shared-room</span>

        <div className="relative flex items-center gap-1 rounded-full border border-white/10 bg-obsidian-950 p-0.5">
          {[
            { id: 'workspace', label: 'Live Room' },
            { id: 'sync', label: 'Sync Path' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`relative z-10 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                tab === item.id ? 'text-signal' : 'text-ivory-500 hover:text-ivory-200'
              }`}
            >
              {tab === item.id && (
                <motion.span
                  layoutId="collabforge-tab-bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-signal/15"
                />
              )}
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'workspace' ? (
          <motion.div
            key="workspace"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="grid min-h-[260px] grid-cols-1 md:grid-cols-12"
          >
            <div className="flex flex-col justify-between border-white/[0.08] p-4 font-mono text-xs sm:p-5 md:col-span-7 md:border-r">
              <div>
                <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-2 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-ivory-300">
                    <Code2 className="h-3.5 w-3.5 text-signal" />
                    socketHandler.js
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] text-cobalt-ice">
                    <Radio className="h-3 w-3 animate-pulse" />
                    {activeEvent.peer}
                  </span>
                </div>

                <pre className="overflow-x-auto text-[11px] leading-6 text-ivory-300">
                  <code>
                    <span className="text-ivory-500">01 </span>
                    <span className="text-signal">socket.join</span>(roomId);
                    {'\n'}
                    <span className="text-ivory-500">02 </span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={activeEvent.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                        className="inline-block text-cobalt-ice"
                      >
                        {activeEvent.line}
                      </motion.span>
                    </AnimatePresence>
                    <span className="cursor-blink ml-1 inline-block h-3 w-1.5 bg-signal align-middle" />
                    {'\n'}
                    <span className="text-ivory-500">03 </span>
                    <span className="text-signal">await</span> Workspace.save(roomId);
                  </code>
                </pre>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                <span className="text-[10px] text-ivory-500">Simulate Socket.IO event</span>
                <button
                  type="button"
                  onClick={() => setEventIdx((prev) => (prev + 1) % SYNC_EVENTS.length)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-signal/35 bg-signal/10 px-2.5 py-1 text-[10px] uppercase tracking-wider text-signal transition-colors hover:bg-signal/20"
                >
                  <Play className="h-2.5 w-2.5" />
                  Next Event
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between bg-obsidian-900/30 p-4 sm:p-5 md:col-span-5">
              <div className="space-y-3 text-xs">
                <div className="font-mono text-[10px] uppercase tracking-widestMono text-ivory-500">
                  Room Activity &amp; AI
                </div>
                <div className="rounded-lg border border-white/[0.07] bg-obsidian-950 p-3 leading-relaxed text-ivory-200">
                  Active channel: <span className="text-signal">{activeEvent.id}</span> synced to room state.
                </div>
                <motion.div
                  key={activeEvent.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg border border-signal/30 bg-signal/[0.05] p-3"
                >
                  <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] text-signal">
                    <Bot className="h-3 w-3" />
                    AI Workspace Note
                  </div>
                  <p className="leading-relaxed text-ivory-200">{activeEvent.aiTip}</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="sync"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="flex min-h-[260px] flex-col justify-center p-5 sm:p-6"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { n: '01', t: 'React Client', d: 'Shared editor, presence, chat & AI panel' },
                { n: '02', t: 'Socket.IO Bus', d: 'Room isolation & low-latency delta sync' },
                { n: '03', t: 'MongoDB Store', d: 'Durable workspace & message history' },
              ].map((card) => (
                <div key={card.n} className="rounded-xl border border-white/10 bg-obsidian-900/50 p-4">
                  <div className="font-mono text-[10px] text-signal">{card.n}</div>
                  <div className="mt-1 font-display text-sm font-bold text-ivory-50">{card.t}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ivory-300">{card.d}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const EVAL_METRICS = [
  { name: 'Precision', role: 'Minimizes false-positive malignancy flags' },
  { name: 'Recall', role: 'Captures true positives to prevent missed cases' },
  { name: 'F1-Score', role: 'Balances precision and recall under class skew' },
  { name: 'ROC-AUC', role: 'Measures threshold-independent class separation' },
  { name: 'Confusion Matrix', role: 'Visualizes TP / FP / TN / FN error distribution' },
];

function MlClassificationPreview() {
  const [view, setView] = useState('benchmark');
  const [selectedMetric, setSelectedMetric] = useState(EVAL_METRICS[0]);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-obsidian-950 transition-colors duration-300 hover:border-signal/40">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-obsidian-900/70 px-4 py-2.5">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-ivory-300">
          <Activity className="h-3.5 w-3.5 text-signal" />
          classifiers.ipynb
        </span>

        <div className="relative flex items-center gap-1 rounded-full border border-white/10 bg-obsidian-950 p-0.5">
          {[
            { id: 'benchmark', label: 'Result' },
            { id: 'metrics', label: 'Eval Suite' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`relative z-10 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                view === item.id ? 'text-signal' : 'text-ivory-500 hover:text-ivory-200'
              }`}
            >
              {view === item.id && (
                <motion.span
                  layoutId="ml-tab-bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-signal/15"
                />
              )}
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'benchmark' ? (
          <motion.div
            key="benchmark"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="flex min-h-[260px] flex-col justify-center p-5 sm:p-6"
          >
            <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
              <div className="rounded-2xl border border-signal/35 bg-signal/[0.05] p-5 sm:col-span-5">
                <div className="font-mono text-[10px] uppercase tracking-widestMono text-signal">
                  Top Classifier · SVM
                </div>
                <div className="mt-2 font-display text-5xl font-bold text-ivory-50">98%</div>
                <div className="mt-1.5 text-xs text-ivory-200">Classification accuracy</div>
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 0.98 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 1, delay: 0.15, ease: EASE_EDITORIAL }}
                    className="h-full origin-left rounded-full bg-gradient-to-r from-signal to-cobalt-ice"
                  />
                </div>
              </div>

              <div className="space-y-3 sm:col-span-7">
                <div className="rounded-xl border border-white/[0.08] bg-obsidian-900/40 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-widestMono text-cobalt-ice">
                    Dataset
                  </div>
                  <div className="mt-1 text-sm font-medium text-ivory-100">
                    Wisconsin Breast Cancer Dataset
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-obsidian-900/40 p-4">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widestMono text-ivory-500">
                    <Sparkles className="h-3 w-3 text-signal" />
                    Research Outcome
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-ivory-300">
                    Presented comparative ML classifier findings as a formal research paper evaluated across 5 diagnostic metrics.
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="metrics"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
            className="flex min-h-[260px] flex-col justify-between p-5 sm:p-6"
          >
            <div className="flex flex-wrap gap-2">
              {EVAL_METRICS.map((metric) => {
                const active = selectedMetric.name === metric.name;
                return (
                  <button
                    key={metric.name}
                    type="button"
                    onClick={() => setSelectedMetric(metric)}
                    className={`rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                      active
                        ? 'border-signal/60 bg-signal/15 text-signal'
                        : 'border-white/10 bg-obsidian-900/50 text-ivory-300 hover:border-white/25'
                    }`}
                  >
                    {metric.name}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={selectedMetric.name}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 rounded-xl border border-white/10 bg-obsidian-900/50 p-4"
            >
              <div className="font-mono text-[10px] uppercase tracking-widestMono text-cobalt-ice">
                Evaluation Criterion
              </div>
              <div className="mt-1 font-display text-base font-semibold text-ivory-50">
                {selectedMetric.name}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-ivory-300">
                {selectedMetric.role} — plotted in Matplotlib alongside comparative Scikit-learn runs.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
