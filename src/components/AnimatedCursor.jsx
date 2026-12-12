import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function AnimatedCursor() {
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'pointer' | 'preview'
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Tight inner dot
  const dotX = useSpring(mouseX, { stiffness: 1200, damping: 45, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 1200, damping: 45, mass: 0.2 });

  // Fluid trailing ring
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!hasFinePointer) return;

    setActive(true);

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (target && target.closest) {
        if (target.closest('[data-cursor="preview"]')) {
          setCursorMode('preview');
        } else if (target.closest('a, button, input, textarea, [role="button"]')) {
          setCursorMode('pointer');
        } else {
          setCursorMode('default');
        }
      }
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!active || !visible) return null;

  const ringScale = pressed
    ? 0.78
    : cursorMode === 'preview'
      ? 2.1
      : cursorMode === 'pointer'
        ? 1.65
        : 1;

  return (
    <>
      {/* Fluid Trailing Outer Ring */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
        }}
        animate={{
          scale: ringScale,
          borderColor:
            cursorMode === 'default'
              ? 'rgba(242, 240, 234, 0.38)'
              : cursorMode === 'preview'
                ? 'rgba(125, 211, 252, 0.85)'
                : 'rgba(94, 234, 212, 0.85)',
          backgroundColor:
            cursorMode === 'default'
              ? 'rgba(139, 92, 246, 0)'
              : cursorMode === 'preview'
                ? 'rgba(125, 211, 252, 0.08)'
                : 'rgba(94, 234, 212, 0.1)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="pointer-events-none fixed left-0 top-0 z-50 -ml-4 -mt-4 h-8 w-8 rounded-full border hidden md:block"
      />

      {/* Precision Center Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: dotX,
          y: dotY,
        }}
        animate={{
          scale: pressed ? 1.5 : cursorMode === 'default' ? 1 : 0.65,
          backgroundColor:
            cursorMode === 'preview' ? '#7DD3FC' : '#5EEAD4',
        }}
        transition={{ duration: 0.12 }}
        className="pointer-events-none fixed left-0 top-0 z-50 -ml-1 -mt-1 h-2 w-2 rounded-full hidden md:block"
      />
    </>
  );
}
