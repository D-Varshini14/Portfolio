import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1];

export function scrollToSection(id) {
  const target = document.getElementById(id);
  if (!target) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
}

export function SectionFrame({ id, children, className = '' }) {
  const sectionRef = useRef(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const beamX = useTransform(scrollYProgress, [0, 0.55], ['-35%', '115%']);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative overflow-x-clip border-t border-white/[0.08] py-24 md:py-28 ${className}`}
    >
      {/* Lightweight GPU-composited boundary sweep when moving between sections */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ x: beamX }}
          className="pointer-events-none absolute left-0 top-0 h-[1.5px] w-1/3 bg-gradient-to-r from-transparent via-signal/80 to-transparent will-change-transform"
        />
      )}

      <div className="mx-auto max-w-6xl px-6 sm:px-8">{children}</div>
    </section>
  );
}

export function MaskedReveal({ children, delay = 0, className = '', once = true }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: 36, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once, amount: 'some' }}
        transition={{ duration: 0.62, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function HeroMaskedReveal({ children, delay = 0, className = '' }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: 48, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.78, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function FadeUp({ children, delay = 0, className = '', once = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SlideIn({
  children,
  direction = 'up',
  distance = 24,
  delay = 0,
  className = '',
  once = true,
}) {
  const offset =
    direction === 'left'
      ? { x: -distance, y: 0 }
      : direction === 'right'
      ? { x: distance, y: 0 }
      : direction === 'down'
      ? { x: 0, y: -distance }
      : { x: 0, y: distance };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 'some' }}
      transition={{ duration: 0.58, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HairlineDivider({ className = '', delay = 0, once = true }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once, amount: 'some' }}
      transition={{ duration: 0.8, delay, ease: EASE_EDITORIAL }}
      className={`origin-left h-px w-full bg-gradient-to-r from-signal/40 via-white/[0.14] to-transparent ${className}`}
    />
  );
}

export function SpotlightCard({
  children,
  className = '',
  delay = 0,
  hoverLift = true,
  direction = 'up',
  once = true,
}) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(94, 234, 212, 0.11), transparent 72%)`;

  const initialOffset =
    direction === 'left'
      ? { x: -20, y: 10 }
      : direction === 'right'
      ? { x: 20, y: 10 }
      : { x: 0, y: 20 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 'some' }}
      whileHover={hoverLift ? { y: -3 } : undefined}
      transition={{ duration: 0.55, delay, ease: EASE_EDITORIAL }}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/3 z-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent opacity-0 transition duration-700 ease-out group-hover:left-full group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

export function RevealWords({ text, className = '', delay = 0 }) {
  const words = text.split(' ');

  return (
    <p className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            transition={{
              duration: 0.72,
              delay: delay + index * 0.035,
              ease: EASE_EDITORIAL,
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? '\u00A0' : null}
        </span>
      ))}
    </p>
  );
}

export function CountUp({ to, suffix = '', className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (value) => Math.round(value));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reduce) {
      setDisplay(to);
      return undefined;
    }
    if (!inView) return undefined;

    const controls = animate(motionValue, to, {
      duration: 1.15,
      ease: EASE_EDITORIAL,
    });
    const unsubscribe = rounded.on('change', (value) => setDisplay(value));
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [inView, motionValue, reduce, rounded, to]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

export function useMagnetic(strength = 6) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 22, mass: 0.28 });
  const springY = useSpring(y, { stiffness: 280, damping: 22, mass: 0.28 });

  const onMouseMove = (event) => {
    if (reduce) return;
    const element = ref.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-strength, Math.min(strength, dx * 0.22)));
    y.set(Math.max(-strength, Math.min(strength, dy * 0.28)));
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { ref, x: springX, y: springY, onMouseMove, onMouseLeave };
}
