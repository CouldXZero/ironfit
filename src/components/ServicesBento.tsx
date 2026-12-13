import { Activity, Clock, ShieldCheck, Star } from 'lucide-react';
import { BIOMETRIC_ZONE_IMAGE, MEMBER_RESULTS } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

export function ServicesBento() {
  return (
    <section id="servicios" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff003c] mb-3">
            Instalaciones y Metodología
          </p>
          <h2
            className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            ¿Por qué <span className="text-[#ff003c]">Elegirnos?</span>
          </h2>
        </div>

        {/* Asymmetric 3-column Bento Grid forming a balanced 2-row rectangle */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Row 1 Left: 2-column Marquee Facility Card */}
          <article className="lg:col-span-2 group relative overflow-hidden rounded-xl border border-white/10 bg-[#141416] flex flex-col justify-end min-h-[360px]">
            <div className="absolute inset-0">
              <ResilientImage
                src={BIOMETRIC_ZONE_IMAGE}
                alt="Zona de máquinas inteligentes con seguimiento biométrico en IRONFIT"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                fallbackTitle="Equipamiento Biométrico"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="relative z-10 p-8 sm:p-10 max-w-xl">
              <div className="flex items-center gap-2 text-xs font-medium text-zinc-300 mb-3">
                <Activity className="h-4 w-4 text-[#ff003c]" aria-hidden="true" />
                <span>01. Equipamiento de Última Generación</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">48 Estaciones Conectadas</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white mb-3">
                Máquinas Inteligentes con Telemetría
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Cada estación registra potencia concéntrica, rango de movimiento y tiempo bajo
                tensión para calibrar tus cargas semana a semana con datos reales.
              </p>
            </div>
          </article>

          {/* Row 1 Right: 1-column Elite Trainers Card */}
          <article className="rounded-xl border border-white/10 bg-[#141416] p-8 flex flex-col justify-between transition-colors duration-200 hover:border-[#ff003c]/60">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-sm font-semibold tracking-wider text-[#ff003c] uppercase">
                  02. Entrenadores Élite
                </span>
                <ShieldCheck className="h-6 w-6 text-[#ff003c]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-white mb-3">
                Programación Certificada
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Planes de fuerza, hipertrofia y acondicionamiento diseñados por especialistas con
                certificación internacional NSCA y evaluación biomecánica inicial incluida.
              </p>
            </div>

            <div className="pt-6 mt-8 border-t border-white/10 flex items-center gap-3 text-xs text-zinc-400 tabular-nums">
              <span>14 Especialistas</span>
              <span aria-hidden="true">·</span>
              <span>Evaluación cada 6 semanas</span>
            </div>
          </article>

          {/* Row 2 Left: 1-column 24/7 Biometric Access */}
          <article className="rounded-xl border border-white/10 bg-[#141416] p-8 flex flex-col justify-between transition-colors duration-200 hover:border-[#ff003c]/60">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-sm font-semibold tracking-wider text-[#ff003c] uppercase">
                  03. Acceso 24/7
                </span>
                <Clock className="h-6 w-6 text-[#ff003c]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-white mb-3">
                Tu Horario, Tus Reglas
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Ingreso autónomo las 24 horas mediante control biométrico de huella digital,
                vestidores privados climatizados y zona de recuperación siempre disponible.
              </p>
            </div>

            <div className="pt-6 mt-8 border-t border-white/10 flex items-center gap-3 text-xs text-zinc-400 tabular-nums">
              <span>365 Días al año</span>
              <span aria-hidden="true">·</span>
              <span>Seguridad presencial</span>
            </div>
          </article>

          {/* Row 2 Right: 2-column Attributable Member Results (Claim-to-Proof Adjacency) */}
          <article className="lg:col-span-2 rounded-xl border border-white/10 bg-[#141416] p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <span className="font-display text-sm font-semibold tracking-wider text-[#ff003c] uppercase">
                  04. Resultados Comprobados
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-white mt-1">
                  Progreso Medible en Nuestra Comunidad
                </h3>
              </div>
              <div className="flex items-center gap-1.5 text-[#fcee0a]" aria-label="Valoración de socios: 4.9 de 5">
                <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                <span className="ml-1.5 text-xs font-semibold text-zinc-300 tabular-nums">
                  4.9 / 5
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MEMBER_RESULTS.map((item) => (
                <div
                  key={item.id}
                  className="pt-5 border-t border-white/10 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#fcee0a] tabular-nums mb-2">
                      {item.metric}
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      “{item.quote}”
                    </p>
                  </div>
                  <div className="text-xs text-zinc-400">
                    <span className="font-semibold text-white">{item.name}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{item.role}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{item.discipline}</span>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
