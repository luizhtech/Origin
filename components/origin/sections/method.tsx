'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { fadeUp, staggerContainer } from '../motion';

const steps = [
  { n: '01', label: 'Primeiro contato', desc: 'O momento em que tudo muda. Você escreve sua primeira linha de código.' },
  { n: '02', label: 'Lógica', desc: 'Aprender a pensar como um computador pensa. Estrutura, sequência, repetição.' },
  { n: '03', label: 'HTML', desc: 'Dar estrutura à web. Cada tag é um bloco do mundo que você vai construir.' },
  { n: '04', label: 'CSS', desc: 'Dar vida e estilo. Cores, layouts, responsividade. O design nasce aqui.' },
  { n: '05', label: 'JavaScript', desc: 'O comportamento. A interatividade. Onde a página ganha inteligência.' },
  { n: '06', label: 'React', desc: 'Componentes, estado, interfaces modernas. O padrão da indústria hoje.' },
  { n: '07', label: 'Backend', desc: 'Servidores, APIs, banco de dados. O outro lado da aplicação que ninguém vê.' },
  { n: '08', label: 'Projetos', desc: 'Colocar tudo em prática. Construir um portfólio que abre portas reais.' },
  { n: '09', label: 'Emprego', desc: 'O resultado. Sua origem se completa. Você é um profissional de tecnologia.' },
];

export function Method() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="metodo" className="relative bg-background py-32 lg:py-40">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-24 max-w-2xl"
        >
          <motion.span variants={fadeUp} className="text-xs font-medium uppercase tracking-[0.3em] text-origin/80">
            02 — Método
          </motion.span>
          <motion.h2 variants={fadeUp} className="mt-6 text-balance text-4xl font-medium tracking-tight text-white sm:text-5xl">
            A evolução não é um <span className="font-display italic text-white/70">salto</span>.
            <br />É uma sequência.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-white/50">
            Cada etapa constrói a próxima. Sem atalhos, sem mágica — só direção certa
            e prática constante.
          </motion.p>
        </motion.div>

        <div ref={ref} className="relative">
          {/* track */}
          <div className="absolute left-[7px] top-0 h-full w-px bg-white/8 md:left-1/2 md:-translate-x-1/2" />
          {/* animated progress line */}
          <motion.div
            className="absolute left-[7px] top-0 w-px bg-gradient-to-b from-origin to-origin-glow md:left-1/2 md:-translate-x-1/2"
            style={{ height: lineHeight }}
          />

          <div className="space-y-14 md:space-y-0">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={step.n}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-120px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-center gap-8 md:mb-20 md:gap-0 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* node dot */}
                  <div className="absolute left-0 top-1.5 z-10 md:left-1/2 md:-translate-x-1/2">
                    <motion.span
                      whileInView={{ scale: [0, 1.3, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="block h-3.5 w-3.5 rounded-full border-2 border-origin bg-background"
                    />
                    <motion.span
                      className="absolute inset-0 block h-3.5 w-3.5 rounded-full bg-origin"
                      animate={{ opacity: [0.3, 0, 0.3], scale: [1, 2, 1] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                    />
                  </div>

                  {/* content */}
                  <div className="ml-10 flex-1 md:ml-0 md:w-1/2 md:px-12">
                    <div className={isLeft ? 'md:text-right' : 'md:text-left'}>
                      <span className="font-display text-5xl text-white/10">{step.n}</span>
                      <h3 className="mt-2 text-xl font-medium text-white">{step.label}</h3>
                      <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/45 md:ml-auto">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  {/* spacer for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
