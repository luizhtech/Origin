import { OriginMark } from '../origin-symbol';

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <div className="flex items-center gap-2.5">
              <OriginMark size={20} stroke={1.5} progress={0.85} />
              <span className="text-sm font-medium tracking-[0.2em] text-white/70">
                ORIGIN
              </span>
            </div>
            <span className="text-[10px] tracking-[0.2em] text-white/25">
              AN IMMERSIVE DEVCLUB EXPERIENCE
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-white/40">
            <a href="#formacoes" className="link-underline transition-colors hover:text-white">Formações</a>
            <a href="#metodo" className="link-underline transition-colors hover:text-white">Método</a>
            <a href="#comunidade" className="link-underline transition-colors hover:text-white">Comunidade</a>
            <a href="#mentores" className="link-underline transition-colors hover:text-white">Mentores</a>
          </div>

          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} DevClub. Todo especialista teve uma origem.
          </p>
        </div>
      </div>
    </footer>
  );
}
