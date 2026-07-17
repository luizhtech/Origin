'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { HeroBackground } from './hero-background';
import { staggerContainer, wordReveal, ease } from '../motion';
import { OriginMark } from '../origin-symbol';

export function Hero() {
  const secondaryRef = useRef<HTMLAnchorElement>(null);

  const titleLine1 = 'Aprenda programação com quem já transformou';
  const titleHighlight = 'milhares de carreiras';

  const onSecondaryMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = secondaryRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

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
            variants={wordReveal}
            className="mb-14 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-white/55 backdrop-blur-sm"
          >
            <OriginMark size={14} stroke={1.5} progress={0.3} />
            An immersive DevClub experience
          </motion.span>

          <motion.h2
            variants={staggerContainer}
            className="max-w-4xl text-balance text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {titleLine1.split(' ').map((word, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom">
                <motion.span className="inline-block" variants={wordReveal}>
                  {word}
                  {i < titleLine1.split(' ').length - 1 ? '\u00A0' : ''}
                </motion.span>
              </span>
            ))}
            <br />
            <span className="font-display italic text-origin">
              {titleHighlight.split(' ').map((word, i) => (
                <span key={i} className="inline-block overflow-hidden align-bottom">
                  <motion.span className="inline-block" variants={wordReveal}>
                    {word}
                    {i < titleHighlight.split(' ').length - 1 ? '\u00A0' : ''}
                  </motion.span>
                </span>
              ))}
              .
            </span>
          </motion.h2>

          <motion.p
            variants={wordReveal}
            transition={{ delay: 0.2 }}
            className="mt-12 max-w-2xl text-pretty text-lg leading-relaxed text-white/45"
          >
            Do primeiro contato com código ao primeiro emprego na área.
            Um método completo, mentoria real e uma comunidade que evolui junto —
            isso é o DevClub.
          </motion.p>

          <motion.div
            variants={staggerContainer}
            className="mt-16 flex flex-col items-center gap-4 sm:flex-row"
          >
            <motion.a
              href="#cta"
              variants={wordReveal}
              className="btn-primary group relative inline-flex items-center gap-2 rounded-full bg-white px-10 py-4 text-sm font-medium text-black"
            >
              <span className="relative z-10">Quero fazer parte</span>
              <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
            </motion.a>
            <motion.a
              ref={secondaryRef}
              href="#formacoes"
              variants={wordReveal}
              onMouseMove={onSecondaryMove}
              className="btn-secondary group inline-flex items-center gap-2 rounded-full border border-white/15 px-10 py-4 text-sm font-medium text-white/80"
            >
              <span className="relative z-10">Conhecer as formações</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
