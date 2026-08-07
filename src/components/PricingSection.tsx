import React, { useState } from 'react';
import { PLANS } from '../data/content';
import { Check, Lock, Sliders } from 'lucide-react';

interface PricingSectionProps {
  onOpenDiagnostic: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenDiagnostic }) => {
  const [equipmentCount, setEquipmentCount] = useState<number>(18);

  // Dynamic recommendation based on slider
  const getRecommendedPlan = (count: number) => {
    if (count <= 15) return PLANS[0];
    if (count <= 25) return PLANS[1];
    return PLANS[2];
  };

  const recommendedPlan = getRecommendedPlan(equipmentCount);

  return (
    <section id="planes" className="py-24 lg:py-32 bg-[#FAFAF8] text-[#111312]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#0F5132] font-semibold">
            // PLANES Y VALORES EN UF
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111312] tracking-tight">
            Tarifas fijas mensuales expresadas en UF.
          </h2>
          <p className="text-base text-[#111312]/70">
            Facturación transparente según el valor oficial de la UF. Sin cobros escondidos por hora de soporte ni sorpresas al final del mes.
          </p>
        </div>

        {/* Interactive Equipment Calculator Bar */}
        <div className="max-w-2xl mx-auto p-6 bg-[#FAFAF8] border border-[#111312]/20 rounded-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#0F5132]" />
              <span className="text-sm font-semibold text-[#111312]">
                ¿Cuántos computadores o usuarios tienen en la empresa?
              </span>
            </div>
            <span className="font-mono text-lg font-bold text-[#0F5132] bg-[#0F5132]/10 px-3 py-1 rounded-xs">
              {equipmentCount} equipos
            </span>
          </div>

          <input
            type="range"
            min="10"
            max="40"
            step="1"
            value={equipmentCount}
            onChange={(e) => setEquipmentCount(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-[#111312]/10 rounded-lg appearance-none cursor-pointer accent-[#0F5132]"
            aria-label="Seleccionar cantidad de computadores"
          />

          <div className="flex justify-between text-xs text-[#111312]/60 font-mono">
            <span>10 equipos (Plan Inicial)</span>
            <span>25 equipos (Plan Crecimiento)</span>
            <span>40+ equipos (Plan Empresa)</span>
          </div>

          <div className="pt-2 text-xs text-center text-[#111312]/80">
            Según tu selección ({equipmentCount} equipos), el plan sugerido es el{' '}
            <strong className="text-[#0F5132]">{recommendedPlan.name}</strong> ({recommendedPlan.price}/mes + IVA).
          </div>
        </div>

        {/* 3 Pricing Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PLANS.map((plan) => {
            const isSelectedByCalculator = plan.id === recommendedPlan.id;

            return (
              <div
                key={plan.id}
                className={`p-8 rounded-sm flex flex-col justify-between space-y-8 relative transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-[#111312] text-[#FAFAF8] border-2 border-[#0F5132] shadow-sm'
                    : isSelectedByCalculator
                    ? 'bg-[#FAFAF8] text-[#111312] border-2 border-[#0F5132]'
                    : 'bg-[#FAFAF8] text-[#111312] border border-[#111312]/20'
                }`}
              >
                {/* Highlight Badge */}
                {plan.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#0F5132] text-white text-[11px] font-mono uppercase tracking-widest px-3 py-1 rounded-xs">
                    Más elegido por pymes
                  </div>
                )}

                {/* Plan Header */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className={`font-display text-2xl font-normal ${plan.highlighted ? 'text-white' : 'text-[#111312]'}`}>
                      {plan.name}
                    </h3>
                    <span
                      className={`text-xs font-mono px-2.5 py-1 rounded-xs ${
                        plan.highlighted
                          ? 'bg-white/10 text-white'
                          : 'bg-[#111312]/5 text-[#111312]/80'
                      }`}
                    >
                      {plan.teamSize}
                    </span>
                  </div>

                  <p className={`text-xs ${plan.highlighted ? 'text-white/70' : 'text-[#111312]/70'}`}>
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="pt-2">
                    <div className="flex items-baseline gap-1">
                      <span className={`font-display text-4xl sm:text-5xl font-normal ${plan.highlighted ? 'text-white' : 'text-[#111312]'}`}>
                        {plan.price}
                      </span>
                      <span className={`text-xs font-mono uppercase ${plan.highlighted ? 'text-white/60' : 'text-[#111312]/60'}`}>
                        /mes + IVA
                      </span>
                    </div>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-4 pt-4 border-t border-current/10">
                  <span className={`text-xs font-mono uppercase tracking-wider block ${plan.highlighted ? 'text-white/60' : 'text-[#111312]/60'}`}>
                    Incluye:
                  </span>
                  <ul className="space-y-3 text-xs sm:text-sm">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#0F5132]" />
                        <span className={plan.highlighted ? 'text-white/90' : 'text-[#111312]/90'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div>
                  <button
                    onClick={onOpenDiagnostic}
                    type="button"
                    className={`w-full text-sm font-medium py-3 rounded-sm transition-all duration-200 ${
                      plan.highlighted
                        ? 'bg-[#0F5132] hover:bg-[#0B3D26] text-white shadow-xs'
                        : 'bg-[#111312] hover:bg-[#111312]/90 text-white'
                    }`}
                  >
                    Seleccionar este plan
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Prominent Visible Guarantee Note */}
        <div className="max-w-3xl mx-auto p-6 bg-[#111312]/5 border border-[#111312]/15 rounded-sm flex items-start gap-4">
          <Lock className="w-6 h-6 text-[#0F5132] shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs sm:text-sm text-[#111312]">
            <strong className="font-semibold block text-[#111312]">
              Compromiso de propiedad y flexibilidad:
            </strong>
            <p className="text-[#111312]/80 leading-relaxed">
              Sin contrato anual forzoso. Cancela cuando quieras notificando con 30 días de anticipación. Todos los accesos, contraseñas, dominios y licencias quedan 100% a nombre de tu empresa desde el primer día.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
