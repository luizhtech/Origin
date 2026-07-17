'use client';

import { motion } from 'framer-motion';
import { HeroBackground } from './hero-background';
import { fadeUp, staggerContainer } from '../motion';

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-background">
      <HeroBackground />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          <motion.span
            variants={fadeUp}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/60 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-origin animate-pulse-soft" />
            A jornada começa aqui
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="max-w-4xl text-balance text-4xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Aprenda programação com quem já transformou{' '}
            <span className="font-display italic text-origin">milhares de carreiras</span>.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-white/50"
          >
            Do primeiro contato com código ao primeiro emprego na área.
            Um método completo, mentoria real e uma comunidade que evolui junto —
            isso é o DevClub.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-12 flex flex-col items-center gap-4 sm:flex-row"
          >
            <a
              href="#cta"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-8 py-3.5 text-sm font-medium text-black transition-all hover:scale-[1.02]"
            >
              <span className="relative z-10">Quero fazer parte</span>
              <span className="relative z-10 transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#formacoes"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-8 py-3.5 text-sm font-medium text-white/80 transition-all hover:border-white/30 hover:bg-white/5 hover:text-white"
            >
              Conhecer as formações
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
