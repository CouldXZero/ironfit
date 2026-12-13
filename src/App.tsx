import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { ClassesSection } from './components/ClassesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import {
  ClassModal,
  PlanModal,
  TrialModal,
  type ActiveMembership,
  type ClassReservation,
  type TrialReservation,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ServicesBento } from './components/ServicesBento';
import type { GymClass, MembershipPlan } from './data/gymData';

const STORAGE_KEY = 'ironfit_bookings_v1';

interface SavedBookings {
  trial: TrialReservation | null;
  classes: ClassReservation[];
  membership: ActiveMembership | null;
}

const DEFAULT_BOOKINGS: SavedBookings = {
  trial: null,
  classes: [],
  membership: null,
};

export default function App() {
  const [trialOpen, setTrialOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<GymClass | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<{
    plan: MembershipPlan;
    billingCycle: 'monthly' | 'annual';
  } | null>(null);

  const [bookings, setBookings] = useState<SavedBookings>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_BOOKINGS;
      return { ...DEFAULT_BOOKINGS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_BOOKINGS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookings]);

  const handleJoinClick = () => {
    const planesEl = document.getElementById('planes');
    if (planesEl) {
      planesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const hasAnyBookings =
    Boolean(bookings.trial) ||
    bookings.classes.length > 0 ||
    Boolean(bookings.membership);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f4f4f5] flex flex-col">
      <Navbar onJoinClick={handleJoinClick} />

      <main className="flex-1">
        <HeroSection onOpenTrial={() => setTrialOpen(true)} />
        <ServicesBento />
        <ClassesSection onSelectClass={(c) => setSelectedClass(c)} />
        <PricingSection
          onSelectPlan={(plan, billingCycle) => setSelectedPlan({ plan, billingCycle })}
        />

        {/* Subtle User Reservations Summary (only visible after booking) */}
        {hasAnyBookings && (
          <section
            aria-label="Tus reservas activas"
            className="py-12 px-6 bg-[#050505] border-t border-white/10"
          >
            <div className="mx-auto max-w-7xl">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h2 className="font-display text-2xl font-bold uppercase text-white">
                  Tus Reservas Activas
                </h2>
                <button
                  type="button"
                  onClick={() => setBookings(DEFAULT_BOOKINGS)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-[#ff003c] transition-colors cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Limpiar historial</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {bookings.trial && (
                  <div className="rounded-xl border border-white/10 bg-[#141416] p-5">
                    <div className="text-xs font-semibold uppercase text-[#ff003c] mb-1">
                      Pase de Prueba Gratis
                    </div>
                    <div className="font-semibold text-white text-sm">
                      {bookings.trial.name}
                    </div>
                    <div className="text-xs text-zinc-400 mt-1 tabular-nums">
                      Código {bookings.trial.id} · {bookings.trial.goal}
                    </div>
                  </div>
                )}

                {bookings.membership && (
                  <div className="rounded-xl border border-white/10 bg-[#141416] p-5">
                    <div className="text-xs font-semibold uppercase text-[#fcee0a] mb-1">
                      Membresía Plan {bookings.membership.planName}
                    </div>
                    <div className="font-semibold text-white text-sm">
                      {bookings.membership.memberName}
                    </div>
                    <div className="text-xs text-zinc-400 mt-1 tabular-nums">
                      ${bookings.membership.pricePerMonth}/mes · N.º {bookings.membership.id}
                    </div>
                  </div>
                )}

                {bookings.classes.map((cls) => (
                  <div
                    key={cls.id}
                    className="rounded-xl border border-white/10 bg-[#141416] p-5 flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-semibold uppercase text-[#ff003c] mb-1">
                        Clase Reservada
                      </div>
                      <div className="font-semibold text-white text-sm">
                        {cls.className}
                      </div>
                      <div className="text-xs text-zinc-400 mt-1 tabular-nums">
                        Horario {cls.schedule} · {cls.memberName}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setBookings((prev) => ({
                          ...prev,
                          classes: prev.classes.filter((item) => item.id !== cls.id),
                        }))
                      }
                      aria-label={`Cancelar reserva de ${cls.className}`}
                      className="text-xs text-zinc-500 hover:text-white transition-colors cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />

      <TrialModal
        open={trialOpen}
        onClose={() => setTrialOpen(false)}
        onBooked={(trial) => setBookings((prev) => ({ ...prev, trial }))}
      />

      <ClassModal
        gymClass={selectedClass}
        onClose={() => setSelectedClass(null)}
        onBooked={(cls) =>
          setBookings((prev) => ({
            ...prev,
            classes: [cls, ...prev.classes.slice(0, 3)],
          }))
        }
      />

      <PlanModal
        selection={selectedPlan}
        onClose={() => setSelectedPlan(null)}
        onActivated={(membership) => setBookings((prev) => ({ ...prev, membership }))}
      />
    </div>
  );
}
