import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function AmbientField() {
  const canvasRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Lightweight direct GPU transforms (no spring lag or filter blur passes)
  const orbTopY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const orbMidY = useTransform(scrollYProgress, [0, 1], ['12%', '-20%']);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -72]);

  useEffect(() => {
    if (reduce) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    let rafId = null;
    const pointer = { x: -9999, y: -9999 };
    let lastScrollY = window.scrollY;
    let scrollMomentum = 0;

    const count = Math.min(32, Math.max(18, Math.floor((width * height) / 48000)));
    const nodes = Array.from({ length: count }, (_, idx) => {
      const depth = idx % 3 === 0 ? 1 : 0.45;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (depth > 0.7 ? 0.34 : 0.18),
        vy: (Math.random() - 0.5) * (depth > 0.7 ? 0.34 : 0.18),
        r: depth > 0.7 ? Math.random() * 1.4 + 0.9 : Math.random() * 1.0 + 0.6,
        depth,
        phase: Math.random() * Math.PI * 2,
        rgb: idx % 5 === 0 ? '228, 196, 138' : idx % 2 === 0 ? '94, 234, 212' : '125, 211, 252',
      };
    });

    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollMomentum = Math.max(-16, Math.min(16, scrollMomentum + delta * 0.08));
    };

    let tick = 0;
    const render = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }

      tick += 0.016;
      scrollMomentum *= 0.88;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        a.x += a.vx + Math.sin(tick * 0.6 + a.phase) * 0.05;
        a.y += a.vy - scrollMomentum * a.depth * 0.25;

        if (a.x < -8) a.x = width + 8;
        if (a.x > width + 8) a.x = -8;
        if (a.y < -8) a.y = height + 8;
        if (a.y > height + 8) a.y = -8;

        const dxp = pointer.x - a.x;
        const dyp = pointer.y - a.y;
        const distP = Math.hypot(dxp, dyp);
        if (distP < 150 && distP > 1) {
          a.x -= (dxp / distP) * 0.35;
          a.y -= (dyp / distP) * 0.35;
        }

        const pulse = 0.7 + 0.3 * Math.sin(tick * 1.4 + a.phase);
        const alpha = (a.depth > 0.7 ? 0.42 : 0.22) * pulse;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${a.rgb}, ${alpha})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 126) {
            const lineAlpha = (1 - dist / 126) * 0.12;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(125, 211, 252, ${lineAlpha})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reduce]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle scroll-parallax architectural grid */}
      <motion.div
        style={reduce ? undefined : { y: gridY }}
        className="absolute -inset-y-24 inset-x-0 bg-grid opacity-30 will-change-transform"
      />

      {/* GPU-friendly radial gradient atmospheric orbs (no heavy CSS blur filter) */}
      <motion.div
        animate={
          reduce
            ? undefined
            : {
                x: [0, -32, 12, 0],
                opacity: [0.55, 0.85, 0.5, 0.55],
              }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-32 -top-24 h-[620px] w-[620px] will-change-transform"
        style={{
          ...(reduce ? {} : { y: orbTopY }),
          background:
            'radial-gradient(circle, rgba(94, 234, 212, 0.14) 0%, rgba(94, 234, 212, 0.04) 42%, transparent 70%)',
        }}
      />

      <motion.div
        animate={
          reduce
            ? undefined
            : {
                x: [0, 36, -16, 0],
                opacity: [0.45, 0.78, 0.45],
              }
        }
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-40 top-1/3 h-[680px] w-[680px] will-change-transform"
        style={{
          ...(reduce ? {} : { y: orbMidY }),
          background:
            'radial-gradient(circle, rgba(125, 211, 252, 0.12) 0%, rgba(125, 211, 252, 0.03) 44%, transparent 70%)',
        }}
      />

      <motion.div
        animate={
          reduce
            ? undefined
            : {
                x: [0, -28, 18, 0],
                y: [0, -22, 14, 0],
                opacity: [0.4, 0.7, 0.4],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-32 right-1/4 h-[560px] w-[560px] will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(228, 196, 138, 0.09) 0%, rgba(94, 234, 212, 0.03) 46%, transparent 72%)',
        }}
      />

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-80" />
    </div>
  );
}
