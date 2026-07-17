'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { OriginSymbol } from '../origin-symbol';

export function Intro() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.05], [1, 0.85]);
  const blurValue = useTransform(scrollYProgress, [0, 0.04], [0, 8]);
  const filter = useTransform(blurValue, (b) => `blur(${b}px)`);
  const pointerEvents = useTransform(opacity, (o) => (o < 0.05 ? 'none' : 'auto'));

  return (
    <motion.section
      id="top"
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-background grain"
      style={{ opacity, scale, filter, pointerEvents }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center"
      >
        <OriginSymbol progress={0.12} size={240} stroke={1.5} className="mb-14" />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-sm font-medium tracking-[0.5em] text-white/60"
        >
          ORIGIN
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-2 text-[10px] tracking-[0.25em] text-white/25"
        >
          AN IMMERSIVE DEVCLUB EXPERIENCE
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 text-center font-display text-4xl leading-tight text-white/90 sm:text-5xl md:text-6xl"
        >
          Todo especialista
          <br />
          teve uma <span className="text-origin italic">origem</span>.
        </motion.h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-12 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/30">
          Role para começar
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="h-9 w-[1px] bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </motion.section>
  );
}
