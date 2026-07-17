'use client';

import { motion } from 'framer-motion';
import { OriginSymbol } from '../origin-symbol';
import { fadeUp, staggerContainer } from '../motion';

export function FinalCTA() {
  return (
    <section id="cta" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background py-32">
      {/* radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-origin/8 blur-[140px]" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col items-center"
        >
          <motion.div variants={fadeUp} className="mb-14">
            <OriginSymbol progress={0.12} size={220} stroke={1.5} completeOnScroll />
          </motion.div>

          <motion.span
            variants={fadeUp}
            className="text-xs font-medium tracking-[0.4em] text-white/40"
          >
            ORIGIN
          </motion.span>
          <motion.span
            variants={fadeUp}
            className="mt-1.5 text-[10px] tracking-[0.25em] text-white/20"
          >
            POWERED BY DEVCLUB
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="mt-12 text-balance font-display text-5xl font-normal italic leading-tight tracking-tight text-white/90 sm:text-6xl md:text-7xl"
          >
            Every expert had an origin.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-8 text-balance text-2xl font-medium tracking-tight text-white/70 sm:text-3xl"
          >
            Now it&apos;s your turn.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-10 max-w-xl text-pretty text-base leading-relaxed text-white/40"
          >
            O primeiro passo é o mais difícil. Mas é o único que precisa ser dado
            sozinho. A partir daqui, você evolui com a comunidade.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-14">
            <a
              href="#top"
              className="btn-primary group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-10 py-4 text-base font-medium text-black"
            >
              <span className="relative z-10">Começar minha jornada</span>
              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-10 text-xs text-white/25">
            +30 mil alunos já começaram. Sua vez é agora.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
