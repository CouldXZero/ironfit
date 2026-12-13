import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { CheckCircle2, Clock, CreditCard, Gift, X } from 'lucide-react';
import type { GymClass, MembershipPlan } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface BaseModalProps {
  open: boolean;
  onClose: () => void;
  titleId: string;
  children: ReactNode;
}

function ModalShell({ open, onClose, titleId, children }: BaseModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl border border-[#ff003c]/60 bg-[#141416] p-6 sm:p-8 shadow-[0_0_50px_rgba(255,0,60,0.22)] max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute top-4 right-4 h-10 w-10 inline-flex items-center justify-center rounded-md border border-white/10 bg-[#1b1b1f] text-zinc-400 hover:text-white hover:border-[#ff003c] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>
  );
}

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

/* --- 1. TRIAL MODAL --- */
export interface TrialReservation {
  id: string;
  name: string;
  email: string;
  goal: string;
  createdAt: string;
}

interface TrialModalProps {
  open: boolean;
  onClose: () => void;
  onBooked: (reservation: TrialReservation) => void;
}

export function TrialModal({ open, onClose, onBooked }: TrialModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState('Fuerza e Hipertrofia');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<TrialReservation | null>(null);

  useEffect(() => {
    if (open) {
      setError('');
      setSubmitted(null);
    }
  }, [open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Por favor ingresa tu nombre completo.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }
    const record: TrialReservation = {
      id: `IF-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      email: email.trim(),
      goal,
      createdAt: new Date().toLocaleDateString('es-ES'),
    };
    onBooked(record);
    setSubmitted(record);
    setName('');
    setEmail('');
  };

  return (
    <ModalShell open={open} onClose={onClose} titleId="trial-modal-title">
      {submitted ? (
        <div className="text-center py-4">
          <CheckCircle2 className="h-12 w-12 text-[#ff003c] mx-auto mb-4" aria-hidden="true" />
          <h3 id="trial-modal-title" className="font-display text-3xl font-bold uppercase text-white mb-2">
            ¡Pase Confirmado!
          </h3>
          <p className="text-sm text-zinc-300 mb-6">
            Gracias <span className="font-semibold text-white">{submitted.name}</span>. Hemos
            enviado tu pase de prueba gratuita a{' '}
            <span className="font-semibold text-white">{submitted.email}</span>.
          </p>
          <div className="rounded-lg border border-white/10 bg-[#0a0a0a] p-4 mb-6 text-left text-xs text-zinc-400 space-y-1.5">
            <div className="flex justify-between">
              <span>Código de acceso:</span>
              <span className="font-semibold text-[#fcee0a] tabular-nums">{submitted.id}</span>
            </div>
            <div className="flex justify-between">
              <span>Enfoque inicial:</span>
              <span className="text-white">{submitted.goal}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 px-6 text-sm font-bold uppercase tracking-wider bg-[#ff003c] hover:bg-[#d90033] text-white rounded-md transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="flex items-center gap-3 mb-3">
            <Gift className="h-6 w-6 text-[#ff003c]" aria-hidden="true" />
            <h3 id="trial-modal-title" className="font-display text-3xl font-bold uppercase text-white">
              Prueba Gratis
            </h3>
          </div>
          <p className="text-sm text-zinc-400 mb-6">
            Déjanos tus datos para agendar una sesión de entrenamiento completa sin costo con
            evaluación inicial.
          </p>

          <div className="space-y-4">
            <div>
              <label htmlFor="trial-name" className="block text-xs font-semibold uppercase tracking-wide text-zinc-300 mb-1.5">
                Nombre completo
              </label>
              <input
                id="trial-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                placeholder="Ej. Carlos Mendoza"
                className="w-full rounded-md border border-white/15 bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#ff003c]"
              />
            </div>

            <div>
              <label htmlFor="trial-email" className="block text-xs font-semibold uppercase tracking-wide text-zinc-300 mb-1.5">
                Correo electrónico
              </label>
              <input
                id="trial-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                placeholder="correo@ejemplo.com"
                className="w-full rounded-md border border-white/15 bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#ff003c]"
              />
            </div>

            <div>
              <label htmlFor="trial-goal" className="block text-xs font-semibold uppercase tracking-wide text-zinc-300 mb-1.5">
                Objetivo principal
              </label>
              <select
                id="trial-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#0a0a0a] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#ff003c]"
              >
                <option value="Fuerza e Hipertrofia">Fuerza e Hipertrofia</option>
                <option value="Acondicionamiento HIIT">Acondicionamiento HIIT y Crossfit</option>
                <option value="Cardio y Combate">Spinning y Boxeo</option>
                <option value="Movilidad y Recuperación">Yoga y Movilidad</option>
              </select>
            </div>
          </div>

          {error && (
            <p className="mt-4 text-xs font-medium text-[#ff4d79]" role="alert">
              {error}
            </p>
          )}

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-300 bg-[#1b1b1f] hover:bg-zinc-800 rounded-md transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#ff003c] hover:bg-[#d90033] rounded-md transition-colors cursor-pointer"
            >
              Reservar Ahora
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}

/* --- 2. CLASS MODAL (WITH GALLERY SLIDER) --- */
export interface ClassReservation {
  id: string;
  classId: string;
  className: string;
  schedule: string;
  memberName: string;
  memberEmail: string;
}

interface ClassModalProps {
  gymClass: GymClass | null;
  onClose: () => void;
  onBooked: (reservation: ClassReservation) => void;
}

export function ClassModal({ gymClass, onClose, onBooked }: ClassModalProps) {
  const [selectedSchedule, setSelectedSchedule] = useState('');
  const [memberName, setMemberName] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<ClassReservation | null>(null);

  useEffect(() => {
    if (gymClass) {
      setSelectedSchedule(gymClass.schedules[0] ?? '18:00');
      setError('');
      setConfirmed(null);
    }
  }, [gymClass]);

  if (!gymClass) return null;

  const handleReserve = (e: FormEvent) => {
    e.preventDefault();
    if (!memberName.trim()) {
      setError('Ingresa tu nombre para apartar el cupo.');
      return;
    }
    if (!isValidEmail(memberEmail)) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }
    const record: ClassReservation = {
      id: `CLS-${Math.floor(1000 + Math.random() * 9000)}`,
      classId: gymClass.id,
      className: gymClass.name,
      schedule: selectedSchedule,
      memberName: memberName.trim(),
      memberEmail: memberEmail.trim(),
    };
    onBooked(record);
    setConfirmed(record);
    setMemberName('');
    setMemberEmail('');
  };

  return (
    <ModalShell open={Boolean(gymClass)} onClose={onClose} titleId="class-modal-title">
      {confirmed ? (
        <div className="text-center py-4">
          <CheckCircle2 className="h-12 w-12 text-[#ff003c] mx-auto mb-4" aria-hidden="true" />
          <h3 id="class-modal-title" className="font-display text-3xl font-bold uppercase text-white mb-2">
            ¡Reserva Confirmada!
          </h3>
          <p className="text-sm text-zinc-300 mb-6">
            Te esperamos en <span className="font-semibold text-white">{confirmed.className}</span>{' '}
            a las <span className="font-semibold text-[#fcee0a] tabular-nums">{confirmed.schedule}</span>.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 px-6 text-sm font-bold uppercase tracking-wider bg-[#ff003c] hover:bg-[#d90033] text-white rounded-md transition-colors cursor-pointer"
          >
            Listo
          </button>
        </div>
      ) : (
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#ff003c] mb-1">
            {gymClass.subtitle}
          </p>
          <h3 id="class-modal-title" className="font-display text-3xl font-bold uppercase text-white mb-2">
            {gymClass.name}
          </h3>
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 mb-4 tabular-nums">
            <span>Coach: {gymClass.coach}</span>
            <span aria-hidden="true">·</span>
            <span>{gymClass.duration}</span>
            <span aria-hidden="true">·</span>
            <span>Intensidad {gymClass.intensity}</span>
          </div>

          <p className="text-sm text-zinc-300 leading-relaxed mb-5">
            {gymClass.description}
          </p>

          {/* Horizontal Scrollable Image Gallery Slider */}
          <div className="mb-5">
            <div className="iron-scroll flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory">
              {gymClass.gallery.map((imgUrl, idx) => (
                <div
                  key={`${gymClass.id}-img-${idx}`}
                  className="snap-start shrink-0 w-60 h-36 rounded-lg overflow-hidden border border-white/10"
                >
                  <ResilientImage
                    src={imgUrl}
                    alt={`${gymClass.name} vista ${idx + 1}`}
                    className="h-full w-full object-cover"
                    fallbackTitle={gymClass.name}
                  />
                </div>
              ))}
            </div>
            <p className="text-[11px] text-zinc-500 mt-1">
              Desliza horizontalmente para ver las instalaciones del estudio.
            </p>
          </div>

          <form onSubmit={handleReserve} noValidate className="space-y-4 pt-4 border-t border-white/10">
            <div>
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-zinc-300 mb-2">
                <Clock className="h-3.5 w-3.5 text-[#ff003c]" aria-hidden="true" />
                Horarios disponibles hoy
              </span>
              <div className="flex flex-wrap gap-2">
                {gymClass.schedules.map((slot) => {
                  const active = selectedSchedule === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSchedule(slot)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors tabular-nums cursor-pointer ${
                        active
                          ? 'bg-[#ff003c] border-[#ff003c] text-white'
                          : 'bg-[#0a0a0a] border-white/15 text-zinc-300 hover:border-white/30'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={memberName}
                onChange={(e) => {
                  setMemberName(e.target.value);
                  setError('');
                }}
                placeholder="Tu nombre"
                aria-label="Tu nombre"
                className="w-full rounded-md border border-white/15 bg-[#0a0a0a] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#ff003c]"
              />
              <input
                type="email"
                value={memberEmail}
                onChange={(e) => {
                  setMemberEmail(e.target.value);
                  setError('');
                }}
                placeholder="Tu correo"
                aria-label="Tu correo"
                className="w-full rounded-md border border-white/15 bg-[#0a0a0a] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#ff003c]"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-[#ff4d79]" role="alert">
                {error}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-300 bg-[#1b1b1f] hover:bg-zinc-800 rounded-md transition-colors cursor-pointer"
              >
                Cerrar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#ff003c] hover:bg-[#d90033] rounded-md transition-colors cursor-pointer"
              >
                Reservar Clase
              </button>
            </div>
          </form>
        </div>
      )}
    </ModalShell>
  );
}

/* --- 3. PLAN CHECKOUT MODAL --- */
export interface ActiveMembership {
  id: string;
  planName: string;
  billingCycle: 'monthly' | 'annual';
  pricePerMonth: number;
  memberName: string;
  memberEmail: string;
}

interface PlanModalProps {
  selection: { plan: MembershipPlan; billingCycle: 'monthly' | 'annual' } | null;
  onClose: () => void;
  onActivated: (membership: ActiveMembership) => void;
}

export function PlanModal({ selection, onClose, onActivated }: PlanModalProps) {
  const [memberName, setMemberName] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer'>('card');
  const [error, setError] = useState('');
  const [activated, setActivated] = useState<ActiveMembership | null>(null);

  useEffect(() => {
    if (selection) {
      setError('');
      setActivated(null);
    }
  }, [selection]);

  if (!selection) return null;

  const { plan, billingCycle } = selection;
  const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualMonthlyPrice;

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (!memberName.trim()) {
      setError('Ingresa tu nombre completo.');
      return;
    }
    if (!isValidEmail(memberEmail)) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }
    const record: ActiveMembership = {
      id: `MEM-${Math.floor(10000 + Math.random() * 90000)}`,
      planName: plan.name,
      billingCycle,
      pricePerMonth: price,
      memberName: memberName.trim(),
      memberEmail: memberEmail.trim(),
    };
    onActivated(record);
    setActivated(record);
    setMemberName('');
    setMemberEmail('');
  };

  return (
    <ModalShell open={Boolean(selection)} onClose={onClose} titleId="plan-modal-title">
      {activated ? (
        <div className="text-center py-4">
          <CheckCircle2 className="h-12 w-12 text-[#ff003c] mx-auto mb-4" aria-hidden="true" />
          <h3 id="plan-modal-title" className="font-display text-3xl font-bold uppercase text-white mb-2">
            ¡Bienvenido a Bordo!
          </h3>
          <p className="text-sm text-zinc-300 mb-6">
            Tu membresía <span className="font-semibold text-[#ff003c]">Plan {activated.planName}</span>{' '}
            quedó registrada para <span className="font-semibold text-white">{activated.memberName}</span>.
          </p>
          <div className="rounded-lg border border-white/10 bg-[#0a0a0a] p-4 mb-6 text-left text-xs text-zinc-400 space-y-1.5">
            <div className="flex justify-between">
              <span>N.º de membresía:</span>
              <span className="font-semibold text-[#fcee0a] tabular-nums">{activated.id}</span>
            </div>
            <div className="flex justify-between">
              <span>Tarifa mensual:</span>
              <span className="text-white tabular-nums">${activated.pricePerMonth}/mes</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 px-6 text-sm font-bold uppercase tracking-wider bg-[#ff003c] hover:bg-[#d90033] text-white rounded-md transition-colors cursor-pointer"
          >
            Comenzar a Entrenar
          </button>
        </div>
      ) : (
        <form onSubmit={handleConfirm} noValidate>
          <div className="flex items-center gap-3 mb-2">
            <CreditCard className="h-6 w-6 text-[#ff003c]" aria-hidden="true" />
            <h3 id="plan-modal-title" className="font-display text-3xl font-bold uppercase text-white">
              Plan {plan.name}
            </h3>
          </div>
          <p className="text-sm text-zinc-300 mb-6">
            Estás a un paso de activar tu membresía por{' '}
            <strong className="text-[#fcee0a] tabular-nums">${price}/mes</strong>{' '}
            ({billingCycle === 'monthly' ? 'facturación mensual' : 'facturación anual'}).
          </p>

          <div className="space-y-4">
            <div>
              <label htmlFor="plan-name" className="block text-xs font-semibold uppercase tracking-wide text-zinc-300 mb-1.5">
                Nombre del titular
              </label>
              <input
                id="plan-name"
                type="text"
                value={memberName}
                onChange={(e) => {
                  setMemberName(e.target.value);
                  setError('');
                }}
                placeholder="Ej. Laura Jiménez"
                className="w-full rounded-md border border-white/15 bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#ff003c]"
              />
            </div>

            <div>
              <label htmlFor="plan-email" className="block text-xs font-semibold uppercase tracking-wide text-zinc-300 mb-1.5">
                Correo electrónico para credencial
              </label>
              <input
                id="plan-email"
                type="email"
                value={memberEmail}
                onChange={(e) => {
                  setMemberEmail(e.target.value);
                  setError('');
                }}
                placeholder="correo@ejemplo.com"
                className="w-full rounded-md border border-white/15 bg-[#0a0a0a] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#ff003c]"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wide text-zinc-300 mb-2">
                Método de pago en recepción o en línea
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-2.5 px-3 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-[#ff003c] bg-[#ff003c]/15 text-white'
                      : 'border-white/15 bg-[#0a0a0a] text-zinc-400 hover:text-white'
                  }`}
                >
                  Tarjeta Visa / MC
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('transfer')}
                  className={`py-2.5 px-3 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                    paymentMethod === 'transfer'
                      ? 'border-[#ff003c] bg-[#ff003c]/15 text-white'
                      : 'border-white/15 bg-[#0a0a0a] text-zinc-400 hover:text-white'
                  }`}
                >
                  Transferencia / Recepción
                </button>
              </div>
            </div>
          </div>

          {error && (
            <p className="mt-4 text-xs font-medium text-[#ff4d79]" role="alert">
              {error}
            </p>
          )}

          <div className="mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-zinc-300 bg-[#1b1b1f] hover:bg-zinc-800 rounded-md transition-colors cursor-pointer"
            >
              Revisar otros
            </button>
            <button
              type="submit"
              className="px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#ff003c] hover:bg-[#d90033] rounded-md transition-colors cursor-pointer"
            >
              Confirmar Suscripción
            </button>
          </div>
        </form>
      )}
    </ModalShell>
  );
}
