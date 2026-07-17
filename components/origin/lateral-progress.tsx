'use client';

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { OriginMark } from './origin-symbol';

const sections = [
  { id: 'top', label: 'Intro' },
  { id: 'formacoes', label: 'Formações' },
  { id: 'metodo', label: 'Método' },
  { id: 'resultados', label: 'Resultados' },
  { id: 'comunidade', label: 'Comunidade' },
  { id: 'mentores', label: 'Mentores' },
  { id: 'cta', label: 'Início' },
];

export function LateralProgress() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.001,
  });

  const markProgress = useTransform(progress, [0, 1], [0.12, 1]);

  return (
    <div className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex">
      <motion.div style={{ opacity: progress }} className="flex flex-col items-center gap-4">
        <div className="relative">
          <motion.div style={{ opacity: useTransform(progress, [0, 0.01], [0, 1]) }}>
            <motion.div style={{ rotate: useTransform(progress, [0, 1], [-90, 270]) }}>
              <OriginMark size={28} stroke={1.5} progress={0.25} glow />
            </motion.div>
          </motion.div>
        </div>

        <div className="relative h-40 w-px overflow-hidden rounded-full bg-white/8">
          <motion.div
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-origin to-origin-glow"
            style={{ height: useTransform(progress, [0, 1], ['0%', '100%']) }}
          />
        </div>

        <div className="flex flex-col items-center gap-2">
          {sections.map((s, i) => {
            const start = i / sections.length;
            const end = (i + 1) / sections.length;
            return (
              <motion.a
                key={s.id}
                href={`#${s.id}`}
                className="group relative flex items-center justify-end gap-2"
                style={{
                  opacity: useTransform(progress, [start - 0.05, start, end, end + 0.05], [0.3, 1, 1, 0.4]),
                  scale: useTransform(progress, [start - 0.05, start, end, end + 0.05], [0.85, 1, 1, 0.9]),
                }}
              >
                <span className="text-[9px] uppercase tracking-[0.15em] text-white/40 opacity-0 transition-opacity group-hover:opacity-100">
                  {s.label}
                </span>
                <span className="block h-1 w-1 rounded-full bg-white/30 transition-all group-hover:scale-150 group-hover:bg-origin" />
              </motion.a>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
