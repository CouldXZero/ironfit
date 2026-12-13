import { Dumbbell, Instagram, Facebook, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10 py-12 px-6">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <a
            href="#inicio"
            className="inline-flex items-center gap-2 font-display text-2xl font-bold tracking-wider text-white"
          >
            <Dumbbell className="h-5 w-5 text-[#ff003c]" aria-hidden="true" />
            <span>
              IRON<span className="text-[#ff003c]">FIT</span>
            </span>
          </a>
          <p className="text-xs text-zinc-400 mt-2">
            Transformando vidas desde 2020 · Av. Central 480, Lun–Dom 24h
          </p>
        </div>

        <nav className="flex items-center gap-6 text-xs font-medium text-zinc-400" aria-label="Enlaces del pie">
          <a href="#inicio" className="hover:text-white transition-colors">
            Inicio
          </a>
          <a href="#servicios" className="hover:text-white transition-colors">
            Servicios
          </a>
          <a href="#clases" className="hover:text-white transition-colors">
            Clases
          </a>
          <a href="#planes" className="hover:text-white transition-colors">
            Planes
          </a>
        </nav>

        <div className="flex flex-col sm:flex-row items-center gap-5">
          <div className="flex items-center gap-2.5">
            <a
              href="#inicio"
              aria-label="Instagram de IRONFIT"
              className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-white/10 bg-[#141416] text-zinc-300 hover:text-white hover:border-[#ff003c] transition-colors"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#inicio"
              aria-label="Facebook de IRONFIT"
              className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-white/10 bg-[#141416] text-zinc-300 hover:text-white hover:border-[#ff003c] transition-colors"
            >
              <Facebook className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#inicio"
              aria-label="YouTube de IRONFIT"
              className="h-10 w-10 inline-flex items-center justify-center rounded-md border border-white/10 bg-[#141416] text-zinc-300 hover:text-white hover:border-[#ff003c] transition-colors"
            >
              <Youtube className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <p className="text-xs text-zinc-500">
            © 2026 IRONFIT. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
