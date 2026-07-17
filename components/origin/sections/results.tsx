'use client';

import { motion } from 'framer-motion';
import { Counter } from '../counter';
import { fadeUp, staggerContainer, ease } from '../motion';

const stats = [
  { value: 30, suffix: ' mil+', label: 'Alunos formados', sub: 'em todo o Brasil' },
  { value: 500, suffix: '+', label: 'Empresas contratando', sub: 'parceiras do DevClub' },
  { value: 1200, suffix: '+', label: 'Projetos publicados', sub: 'pelos alunos' },
  { value: 50, suffix: ' mil', label: 'Comunidade ativa', sub: 'no Discord' },
];

export function Results() {
  return (
    <section id="resultados" className="relative overflow-hidden bg-background py-32 lg:py-40">
      {/* subtle radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-origin/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-24 max-w-2xl"
        >
          <motion.span variants={fadeUp} className="text-xs font-medium uppercase tracking-[0.3em] text-origin/80">
            03 — Resultados
          </motion.span>
          <motion.h2 variants={fadeUp} className="mt-6 text-balance text-4xl font-medium tracking-tight text-white sm:text-5xl">
            Números que <span className="font-display italic text-white/70">falam</span>.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-white/50">
            Cada número representa uma origem. Uma pessoa que decidiu começar
            e não parou mais.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/5 bg-white/5 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              className="card-premium group relative bg-background p-8 hover:bg-white/[0.02] lg:p-12"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-origin/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="text-4xl font-medium tracking-tight text-white lg:text-5xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-5 text-sm font-medium text-white/80">{s.label}</div>
                <div className="mt-1.5 text-xs text-white/40">{s.sub}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
