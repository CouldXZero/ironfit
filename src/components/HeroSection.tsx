import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenTrial: () => void;
}

const FACILITY_STATS = [
  { value: '1,800 m²', label: 'Piso técnico de entrenamiento' },
  { value: '48', label: 'Estaciones con telemetría' },
  { value: '24/7', label: 'Acceso biométrico continuo' },
  { value: '14', label: 'Coaches certificados' },
];

export function HeroSection({ onOpenTrial }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative min-h-[88vh] lg:min-h-screen flex flex-col justify-between pt-24 pb-10 border-b border-[#ff003c]/40 overflow-hidden bg-[#050505]"
    >
      {/* Full-bleed Architectural Background */}
      <div className="absolute inset-0 z-0">
        <ResilientImage
          src={HERO_IMAGE}
          alt="Instalaciones de fuerza olímpica y entrenamiento de alto rendimiento IRONFIT"
          className="h-full w-full object-cover object-center"
          fallbackTitle="IRONFIT · Sala de Fuerza"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/80 to-[#050505]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/55"
          aria-hidden="true"
        />
      </div>

      {/* Main Focal Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 my-auto py-12 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#ff003c] mb-4">
            Centro de Alto Rendimiento
          </p>
          <h1
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold uppercase leading-[0.98] tracking-tight text-white mb-6"
            style={{ textWrap: 'balance' }}
          >
            Supera <span className="text-[#ff003c]">Tus Límites</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl mb-9">
            Entrena en un espacio diseñado para progresar: máquinas con seguimiento
            biométrico por repetición, entrenadores certificados y acceso continuo las 24 horas.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenTrial}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white bg-[#ff003c] hover:bg-[#d90033] rounded-md shadow-[0_0_24px_rgba(255,0,60,0.35)] hover:shadow-[0_0_32px_rgba(255,0,60,0.55)] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Prueba Gratis</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold uppercase tracking-wider text-zinc-100 border border-white/25 hover:border-[#ff003c] hover:text-white bg-[#0a0a0a]/60 backdrop-blur-sm rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff003c]"
            >
              Ver Instalaciones
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Facility Proof Strip */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-white/10">
          {FACILITY_STATS.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
