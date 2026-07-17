'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Calendar, GraduationCap, Users } from 'lucide-react';
import { fadeUp, staggerContainer } from '../motion';

const items = [
  {
    icon: MessageCircle,
    title: 'Discord',
    desc: 'Uma comunidade de milhares de devs ajudando uns aos outros 24h por dia. Tirar dúvida nunca foi tão rápido.',
  },
  {
    icon: Calendar,
    title: 'Eventos',
    desc: 'Meetups, hackathons e workshops. Conexões reais que viram oportunidades reais.',
  },
  {
    icon: GraduationCap,
    title: 'Mentorias',
    desc: 'Sessões ao vivo com mentores que já passaram pelo caminho e sabam exatamente onde você está preso.',
  },
  {
    icon: Users,
    title: 'Networking',
    desc: 'Oportunidades de vagas, indicações e parcerias que só existem dentro da comunidade DevClub.',
  },
];

export function Community() {
  return (
    <section id="comunidade" className="relative bg-background py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mb-16 max-w-2xl"
        >
          <motion.span variants={fadeUp} className="text-xs font-medium uppercase tracking-[0.3em] text-origin/80">
            04 — Comunidade
          </motion.span>
          <motion.h2 variants={fadeUp} className="mt-5 text-balance text-4xl font-medium tracking-tight text-white sm:text-5xl">
            Ninguém evolui <span className="font-display italic text-white/70">sozinho</span>.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 text-lg text-white/50">
            A jornada é individual, mas o caminho é coletivo. Aqui você nunca
            é o único aprendendo.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.01] p-8 transition-colors hover:border-origin/20"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-origin/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-origin transition-all duration-300 group-hover:scale-110 group-hover:border-origin/30 group-hover:bg-origin/10">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-6 text-lg font-medium text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/45">{item.desc}</p>
                </div>

                <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-origin to-transparent transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
