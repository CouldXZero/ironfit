import { useEffect, useState } from 'react';
import { Dumbbell, Menu, X } from 'lucide-react';

interface NavbarProps {
  onJoinClick: () => void;
}

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Clases', href: '#clases' },
  { label: 'Planes', href: '#planes' },
];

export function Navbar({ onJoinClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#050505]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#0a0a0a]/75 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (single line, no badges or subtitles) */}
        <a
          href="#inicio"
          className="inline-flex items-center gap-2.5 font-display text-2xl md:text-3xl font-bold tracking-wider text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff003c] rounded-sm"
        >
          <Dumbbell className="h-6 w-6 text-[#ff003c]" aria-hidden="true" />
          <span>
            IRON<span className="text-[#ff003c]">FIT</span>
          </span>
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-semibold uppercase tracking-wide text-zinc-200 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[#ff003c] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff003c] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJoinClick}
            className="hidden md:inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-white bg-[#ff003c] hover:bg-[#d90033] rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Únete Ahora
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 rounded-md border border-white/15 bg-[#141416] text-white hover:border-[#ff003c] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#050505] px-6 py-5 space-y-4">
          <nav className="flex flex-col space-y-3" aria-label="Navegación móvil">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-semibold uppercase tracking-wide text-zinc-200 hover:text-[#ff003c] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onJoinClick();
            }}
            className="w-full py-3 px-5 text-sm font-bold uppercase tracking-wider text-white bg-[#ff003c] hover:bg-[#d90033] rounded-md transition-colors cursor-pointer"
          >
            Únete Ahora
          </button>
        </div>
      )}
    </header>
  );
}
