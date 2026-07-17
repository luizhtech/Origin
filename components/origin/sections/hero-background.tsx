'use client';

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { ease } from '../motion';

const nodes = [
  { x: 10, y: 20 }, { x: 25, y: 60 }, { x: 45, y: 30 },
  { x: 60, y: 70 }, { x: 75, y: 25 }, { x: 88, y: 55 },
  { x: 35, y: 85 }, { x: 70, y: 90 }, { x: 50, y: 50 },
  { x: 15, y: 75 }, { x: 85, y: 15 }, { x: 92, y: 80 },
];

const edges = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [1, 6],
  [6, 7], [7, 8], [8, 2], [8, 3], [0, 9], [9, 6],
  [5, 10], [10, 4], [7, 11], [11, 5],
];

const depthNodes = [
  { x: 5, y: 45 }, { x: 30, y: 15 }, { x: 55, y: 65 },
  { x: 80, y: 40 }, { x: 40, y: 95 }, { x: 95, y: 10 },
  { x: 20, y: 50 }, { x: 65, y: 20 },
];

const midNodes = [
  { x: 18, y: 35 }, { x: 42, y: 72 }, { x: 68, y: 45 },
  { x: 82, y: 68 }, { x: 28, y: 88 }, { x: 58, y: 12 },
];

export function HeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 25, damping: 30, mass: 1 });
  const sy = useSpring(my, { stiffness: 25, damping: 30, mass: 1 });

  // Three parallax layers — each moves at a different speed for depth
  const layer1X = useTransform(sx, [-0.5, 0.5], [-8, 8]);
  const layer1Y = useTransform(sy, [-0.5, 0.5], [-8, 8]);
  const layer2X = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const layer2Y = useTransform(sy, [-0.5, 0.5], [-14, 14]);
  const layer3X = useTransform(sx, [-0.5, 0.5], [6, -6]);
  const layer3Y = useTransform(sy, [-0.5, 0.5], [6, -6]);

  useEffect(() => {
    let rafId = 0;
    let pendingX = 0;
    let pendingY = 0;

    const handle = (e: MouseEvent) => {
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        mx.set((pendingX - rect.left) / rect.width - 0.5);
        my.set((pendingY - rect.top) / rect.height - 0.5);
      });
    };
    window.addEventListener('mousemove', handle, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handle);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [mx, my]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* deep radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_hsl(var(--background))_80%)]" />

      {/* far depth layer — faintest, parallax opposite direction */}
      <motion.div
        style={{ x: layer3X, y: layer3Y }}
        className="absolute inset-0"
      >
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          {depthNodes.map((n, i) => (
            <motion.circle
              key={i}
              cx={`${n.x}%`}
              cy={`${n.y}%`}
              r="1.5"
              fill="hsl(var(--origin))"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, delay: 0.8 + i * 0.1, ease }}
            />
          ))}
        </svg>
      </motion.div>

      {/* mid depth layer — subtle connecting lines */}
      <motion.div
        style={{ x: layer1X, y: layer1Y }}
        className="absolute inset-0"
      >
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          {midNodes.map((n, i) => (
            <motion.circle
              key={i}
              cx={`${n.x}%`}
              cy={`${n.y}%`}
              r="1"
              fill="hsl(var(--origin))"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.15 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.6 + i * 0.08, ease }}
            />
          ))}
        </svg>
      </motion.div>

      {/* main network layer */}
      <motion.div
        style={{ x: layer2X, y: layer2Y }}
        className="absolute inset-0"
      >
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          {edges.map(([a, b], i) => (
            <motion.line
              key={i}
              x1={`${nodes[a].x}%`}
              y1={`${nodes[a].y}%`}
              x2={`${nodes[b].x}%`}
              y2={`${nodes[b].y}%`}
              stroke="hsl(var(--origin))"
              strokeWidth="0.5"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, delay: i * 0.08, ease }}
            />
          ))}
          {nodes.map((n, i) => (
            <motion.circle
              key={i}
              cx={`${n.x}%`}
              cy={`${n.y}%`}
              r="2"
              fill="hsl(var(--origin))"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 0.35, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.05, ease }}
            />
          ))}
        </svg>
      </motion.div>

      {/* breathing glow layer — slow, almost imperceptible */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.25, 0.4, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          {nodes.map((n, i) => (
            <motion.circle
              key={i}
              cx={`${n.x}%`}
              cy={`${n.y}%`}
              r="4"
              fill="hsl(var(--origin))"
              animate={{ scale: [1, 1.3, 1], opacity: [0.08, 0.15, 0.08] }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.6,
              }}
            />
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
