'use client';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { OriginMark } from './origin-symbol';

const links = [
  { label: 'Formações', href: '#formacoes' },
  { label: 'Método', href: '#metodo' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Comunidade', href: '#comunidade' },
  { label: 'Mentores', href: '#mentores' },
];

export function Nav() {
  const [visible, setVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > 400);
    setScrolled(latest > 80);
  });

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y: visible ? 0 : -100,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className={`mt-4 flex items-center justify-between rounded-2xl border px-5 py-3 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? 'border-white/8 bg-black/50 backdrop-blur-2xl'
              : 'border-white/5 bg-black/30 backdrop-blur-lg'
          }`}
        >
          <a href="#top" className="group flex items-center gap-3">
            <span className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-180">
              <OriginMark size={22} stroke={1.5} progress={0.25} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-sm font-medium tracking-[0.2em] text-white/90">
                ORIGIN
              </span>
              <span className="mt-0.5 text-[8px] tracking-[0.2em] text-white/30">
                POWERED BY DEVCLUB
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="link-underline rounded-md px-3 py-1.5 text-sm text-white/55 transition-colors duration-300 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="#cta"
              className="btn-primary group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-medium text-black"
            >
              Começar
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
            </a>
          </div>

          <button
            className="text-white/70 transition-colors hover:text-white md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 flex flex-col gap-1 rounded-2xl border border-white/5 bg-black/60 p-4 backdrop-blur-2xl md:hidden"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#cta"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-white px-5 py-2.5 text-center text-sm font-medium text-black"
            >
              Começar jornada
            </a>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
}
