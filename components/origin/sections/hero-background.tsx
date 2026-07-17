'use client';

import { motion } from 'framer-motion';
import { ease } from '../motion';

export function HeroBackground() {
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

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_hsl(var(--background))_75%)]" />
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
    </div>
  );
}
