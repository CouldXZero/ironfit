import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GYM_CLASSES, type GymClass } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface ClassesSectionProps {
  onSelectClass: (gymClass: GymClass) => void;
}

type CategoryFilter = 'Todas' | GymClass['category'];

const FILTER_OPTIONS: CategoryFilter[] = [
  'Todas',
  'Fuerza y HIIT',
  'Cardio y Combate',
  'Movilidad',
];

export function ClassesSection({ onSelectClass }: ClassesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('Todas');

  const visibleClasses =
    activeCategory === 'Todas'
      ? GYM_CLASSES
      : GYM_CLASSES.filter((item) => item.category === activeCategory);

  return (
    <section id="clases" className="py-24 px-6 bg-[#050505] border-y border-white/5">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff003c] mb-3">
              Disciplinas Guiadas
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Nuestras <span className="text-[#ff003c]">Clases</span>
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#141416] border border-white/10"
            role="tablist"
            aria-label="Filtrar clases por categoría"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wide rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#ff003c] text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleClasses.map((gymClass) => (
            <button
              key={gymClass.id}
              type="button"
              onClick={() => onSelectClass(gymClass)}
              className="group relative text-left rounded-xl overflow-hidden border border-white/10 bg-[#141416] h-[400px] transition-all duration-200 hover:border-[#ff003c] hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff003c]"
            >
              <ResilientImage
                src={gymClass.coverImage}
                alt={`Clase de ${gymClass.name} en IRONFIT`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                fallbackTitle={gymClass.name}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/55 to-transparent"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex items-center gap-2 text-xs text-zinc-300 mb-2 tabular-nums">
                  <span>{gymClass.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{gymClass.duration}</span>
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-white mb-1">
                  {gymClass.name}
                </h3>
                <p className="text-xs text-zinc-400 mb-4 line-clamp-1">
                  {gymClass.subtitle}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#ff003c] group-hover:text-white transition-colors">
                  <span>Ver horarios y reservar</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
