'use client';

import { motion } from 'framer-motion';
import { Linkedin, Briefcase } from 'lucide-react';
import { fadeUp, staggerContainer, ease } from '../motion';

const mentors = [
  {
    name: 'Roberto Souza',
    role: 'Senior Full Stack Engineer',
    specialty: 'React • Node • Arquitetura',
    bio: 'Mais de 15 anos no mercado. Lidera times de tecnologia e já mentoreou centenas de devs.',
    initials: 'RS',
  },
  {
    name: 'Marina Costa',
    role: 'Tech Lead Front End',
    specialty: 'React • TypeScript • UX',
    bio: 'Especialista em interfaces de alto desempenho. Trabalhou em produtos usados por milhões.',
    initials: 'MC',
  },
  {
    name: 'Diego Almeida',
    role: 'Backend & DevOps',
    specialty: 'Node • Python • Cloud',
    bio: 'Arquiteto de sistemas distribuídos. Do deploy de uma API à infraestrutura de escala.',
    initials: 'DA',
  },
  {
    name: 'Fernanda Lima',
    role: 'Mobile Engineer',
    specialty: 'React Native • Flutter',
    bio: 'Apps publicados nas lojas com milhões de downloads. Do protótipo ao produto real.',
    initials: 'FL',
  },
];

export function Mentors() {
  return (
    <section id="mentores" className="relative bg-background py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-20 max-w-2xl"
        >
          <motion.span variants={fadeUp} className="text-xs font-medium uppercase tracking-[0.3em] text-origin/80">
            05 — Mentores
          </motion.span>
          <motion.h2 variants={fadeUp} className="mt-6 text-balance text-4xl font-medium tracking-tight text-white sm:text-5xl">
            Quem já chegou, <span className="font-display italic text-white/70">guia</span>.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-white/50">
            Mentores com experiência real de mercado. Pessoas que estão onde
            você quer chegar.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {mentors.map((m) => (
            <motion.div
              key={m.name}
              variants={fadeUp}
              className="card-premium group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent"
            >
              {/* avatar / initials */}
              <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-white/5 text-2xl font-medium text-white/30 transition-all duration-500 group-hover:scale-110 group-hover:border-origin/30 group-hover:text-origin">
                  {m.initials}
                </div>
                <h3 className="mt-7 text-lg font-medium text-white">{m.name}</h3>
                <p className="mt-1.5 text-xs text-white/40">{m.role}</p>
                <p className="mt-2.5 text-xs text-origin/70">{m.specialty}</p>
              </div>

              {/* hover reveal bio */}
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-background via-background/95 to-transparent p-8 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <p className="text-sm leading-relaxed text-white/60">{m.bio}</p>
                <div className="mt-5 flex items-center gap-4 text-white/40">
                  <span className="inline-flex items-center gap-1.5 text-xs">
                    <Briefcase size={13} /> {m.role.split(' ')[0]}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs transition-colors hover:text-origin">
                    <Linkedin size={13} /> LinkedIn
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
