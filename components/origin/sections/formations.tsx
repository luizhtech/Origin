'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRight, Clock, Signal } from 'lucide-react';
import { fadeUp, staggerContainer } from '../motion';

interface Formation {
  name: string;
  description: string;
  techs: string[];
  level: string;
  duration: string;
}

const formations: Formation[] = [
  {
    name: 'Full Stack',
    description:
      'Do front-end ao back-end, bancos de dados e deploy. Construa aplicações completas e esteja pronto para o mercado.',
    techs: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Next.js'],
    level: 'Completo',
    duration: '9 meses',
  },
  {
    name: 'Front End',
    description:
      'Domine a criação de interfaces modernas e responsivas, do HTML essencial ao React avançado com animações.',
    techs: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind'],
    level: 'Iniciante ao avançado',
    duration: '6 meses',
  },
  {
    name: 'Back End',
    description:
      'Aprenda a construir APIs robustas, arquitetar servidores e gerenciar dados com performance e segurança.',
    techs: ['Node.js', 'Python', 'SQL', 'Docker', 'APIs REST'],
    level: 'Intermediário',
    duration: '5 meses',
  },
  {
    name: 'Mobile',
    description:
      'Crie aplicativos nativos para iOS e Android com React Native, do zero à publicação nas lojas.',
    techs: ['React Native', 'Expo', 'TypeScript', 'Firebase'],
    level: 'Intermediário',
    duration: '4 meses',
  },
];

export function Formations() {
  const [active, setActive] = useState(0);

  return (
    <section id="formacoes" className="relative bg-background py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-20 max-w-2xl"
        >
          <motion.span variants={fadeUp} className="text-xs font-medium uppercase tracking-[0.3em] text-origin/80">
            01 — Formações
          </motion.span>
          <motion.h2 variants={fadeUp} className="mt-6 text-balance text-4xl font-medium tracking-tight text-white sm:text-5xl">
            Escolha seu <span className="font-display italic text-white/70">caminho</span>.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-white/50">
            Trilhas completas, estruturadas passo a passo. Cada formação é uma jornada
            com começo, meio e resultado.
          </motion.p>
        </motion.div>

        <div className="flex flex-col gap-3 lg:flex-row lg:gap-4">
          {formations.map((f, i) => {
            const isActive = active === i;
            return (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`card-premium group relative cursor-pointer overflow-hidden rounded-2xl border ${
                  isActive
                    ? 'flex-[3] border-origin/30 bg-white/[0.03]'
                    : 'flex-[1] border-white/5 bg-white/[0.01] hover:border-white/10'
                }`}
                style={{ minHeight: 380 }}
              >
                {/* gradient glow on active */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br from-origin/10 to-transparent transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div className="relative flex h-full flex-col justify-between p-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-white/30">
                        0{i + 1}
                      </span>
                      {isActive && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="h-1.5 w-1.5 rounded-full bg-origin"
                        />
                      )}
                    </div>

                    <h3 className={`mt-6 font-medium tracking-tight transition-colors ${
                      isActive ? 'text-3xl text-white' : 'text-xl text-white/70'
                    }`}>
                      {f.name}
                    </h3>

                    <motion.p
                      animate={{
                        height: isActive ? 'auto' : 0,
                        opacity: isActive ? 1 : 0,
                        marginTop: isActive ? 16 : 0,
                      }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden text-sm leading-relaxed text-white/50"
                    >
                      {f.description}
                    </motion.p>
                  </div>

                  <motion.div
                    animate={{ opacity: isActive ? 1 : 0, height: isActive ? 'auto' : 0 }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-wrap gap-2 pt-6">
                      {f.techs.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-6 text-xs text-white/40">
                      <span className="inline-flex items-center gap-1.5">
                        <Signal size={13} /> {f.level}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={13} /> {f.duration}
                      </span>
                    </div>

                    <a
                      href="#cta"
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-origin transition-colors hover:text-origin-glow"
                    >
                      Conhecer formação
                      <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
