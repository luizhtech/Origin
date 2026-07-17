'use client';

import { motion } from 'framer-motion';
import { OriginMark } from './origin-symbol';

export function SectionDivider({ index }: { index: number }) {
  return (
    <div className="flex items-center justify-center py-12" aria-hidden>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-4"
      >
        <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/15" />
        <OriginMark size={20} stroke={1.5} progress={0.2 + index * 0.1} />
        <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/15" />
      </motion.div>
    </div>
  );
}
