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

export function HeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 30, damping: 25, mass: 0.8 });
  const sy = useSpring(my, { stiffness: 30, damping: 25, mass: 0.8 });

  const translateX = useTransform(sx, [-0.5, 0.5], [-20, 20]);
  const translateY = useTransform(sy, [-0.5, 0.5], [-20, 20]);
  const depthX = useTransform(sx, [-0.5, 0.5], [10, -10]);
  const depthY = useTransform(sy, [-0.5, 0.5], [10, -10]);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      mx.set((e.clientX - rect.left) / rect.width - 0.5);
      my.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    window.addEventListener('mousemove', handle);
    return () => window.removeEventListener('mousemove', handle);
  }, [mx, my]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* deep radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_hsl(var(--background))_80%)]" />

      {/* depth layer — fainter, parallax opposite direction */}
      <motion.div
        style={{ x: depthX, y: depthY }}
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
              whileInView={{ opacity: 0.12 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.8 + i * 0.1 }}
            />
          ))}
        </svg>
      </motion.div>

      {/* main network layer */}
      <motion.div
        style={{ x: translateX, y: translateY }}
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
              whileInView={{ pathLength: 1, opacity: 0.12 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: i * 0.08, ease }}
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
              whileInView={{ opacity: 0.4, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.05 }}
            />
          ))}
        </svg>
      </motion.div>

      {/* breathing glow layer — slow, almost imperceptible */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          {nodes.map((n, i) => (
            <motion.circle
              key={i}
              cx={`${n.x}%`}
              cy={`${n.y}%`}
              r="4"
              fill="hsl(var(--origin))"
              animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.2, 0.1] }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.5,
              }}
            />
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
