import { useState } from 'react';
import { Check, Minus } from 'lucide-react';
import { MEMBERSHIP_PLANS, type MembershipPlan } from '../data/gymData';

interface PricingSectionProps {
  onSelectPlan: (plan: MembershipPlan, billingCycle: 'monthly' | 'annual') => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <section id="planes" className="py-24 px-6 bg-[#0a0a0a]">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff003c] mb-3">
              Membresías Transparentes
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Elige Tu <span className="text-[#ff003c]">Plan</span>
            </h2>
          </div>

          {/* Segmented Billing Toggle placed in-section (never in top bar) */}
          <div
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#141416] border border-white/10 self-start md:self-auto"
            role="group"
            aria-label="Frecuencia de facturación"
          >
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wide rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-[#ff003c] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Mensual
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wide rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                billingCycle === 'annual'
                  ? 'bg-[#ff003c] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Anual · -20%
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const price =
              billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualMonthlyPrice;
            const isPopular = Boolean(plan.popular);

            return (
              <article
                key={plan.id}
                className={`rounded-xl p-8 flex flex-col justify-between transition-all duration-200 ${
                  isPopular
                    ? 'bg-[#18181c] border-2 border-[#ff003c] shadow-[0_12px_40px_rgba(255,0,60,0.14)]'
                    : 'bg-[#141416] border border-white/10 hover:border-white/25'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <h3 className="font-display text-2xl font-bold uppercase text-white">
                      {plan.name}
                    </h3>
                    {isPopular && (
                      <span className="text-xs font-bold uppercase tracking-wider text-[#ff003c]">
                        Más Popular
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-zinc-400 mb-6">{plan.tagline}</p>

                  <div className="flex items-baseline gap-1.5 pb-6 border-b border-white/10">
                    <span className="font-display text-5xl font-bold text-[#fcee0a] tabular-nums">
                      ${price}
                    </span>
                    <span className="text-sm text-zinc-400">/mes</span>
                    {billingCycle === 'annual' && (
                      <span className="ml-2 text-xs text-zinc-400 tabular-nums">
                        · Facturado ${price * 12}/año
                      </span>
                    )}
                  </div>

                  <ul className="space-y-4 my-8">
                    {plan.features.map((feat) => (
                      <li key={feat.label} className="flex items-start gap-3 text-sm">
                        {feat.included ? (
                          <Check
                            className="h-4 w-4 text-[#ff003c] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Minus
                            className="h-4 w-4 text-zinc-600 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <span className={feat.included ? 'text-zinc-200' : 'text-zinc-500'}>
                          {feat.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan, billingCycle)}
                  className={`w-full py-3.5 px-6 text-sm font-bold uppercase tracking-wider rounded-md transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isPopular
                      ? 'bg-[#ff003c] hover:bg-[#d90033] text-white shadow-[0_0_20px_rgba(255,0,60,0.3)]'
                      : 'border border-[#ff003c] text-[#ff003c] hover:bg-[#ff003c] hover:text-white'
                  }`}
                >
                  Seleccionar Plan
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
