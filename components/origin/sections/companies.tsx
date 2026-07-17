'use client';

import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../motion';

const companies = [
  'Nubank', 'iFood', 'Loft', 'Mercado Livre', 'Stone',
  'Globo', 'Magalu', 'C6 Bank', 'QuintoAndar', 'Hotmart',
  'B2M', 'Ambev Tech',
];

export function Companies() {
  const doubled = [...companies, ...companies];

  return (
    <section className="relative overflow-hidden bg-background py-24 lg:py-28">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="mx-auto mb-16 max-w-7xl px-6 lg:px-10"
      >
        <motion.span variants={fadeUp} className="text-xs font-medium uppercase tracking-[0.3em] text-origin/80">
          06 — Empresas
        </motion.span>
        <motion.h2 variants={fadeUp} className="mt-6 max-w-2xl text-balance text-3xl font-medium tracking-tight text-white sm:text-4xl">
          Onde nossos alunos <span className="font-display italic text-white/70">chegam</span>.
        </motion.h2>
      </motion.div>

      {/* marquee */}
      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-background to-transparent" />

        <motion.div
          className="flex w-max gap-16"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {doubled.map((c, i) => (
            <span
              key={i}
              data-cursor-link
              className="whitespace-nowrap text-2xl font-medium text-white/25 transition-colors duration-500 hover:text-white/60"
            >
              {c}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
