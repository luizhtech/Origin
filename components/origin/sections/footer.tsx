export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2.5 text-sm font-medium tracking-[0.2em] text-white/60">
            <span className="inline-block h-2.5 w-2.5 rounded-full border border-origin/60" />
            ORIGIN
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-white/40">
            <a href="#formacoes" className="transition-colors hover:text-white">Formações</a>
            <a href="#metodo" className="transition-colors hover:text-white">Método</a>
            <a href="#comunidade" className="transition-colors hover:text-white">Comunidade</a>
            <a href="#mentores" className="transition-colors hover:text-white">Mentores</a>
          </div>

          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} DevClub. Todo especialista teve uma origem.
          </p>
        </div>
      </div>
    </footer>
  );
}
