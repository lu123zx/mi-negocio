import React from 'react';
import { PROCESS_STEPS } from '../data/content';
import { ArrowRight, ArrowDown } from 'lucide-react';

interface ProcessSectionProps {
  onOpenDiagnostic: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onOpenDiagnostic }) => {
  return (
    <section id="como-trabajamos" className="py-24 lg:py-32 bg-[#111312] text-[#FAFAF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-2xl space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#0F5132] font-semibold">
            // METODOLOGÍA SIMPLE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#FAFAF8] tracking-tight">
            Cómo trabajamos en 3 pasos transparentes.
          </h2>
          <p className="text-base text-[#FAFAF8]/70">
            Cero rodeos. Un proceso claro pensado para gerentes ocupados que necesitan soluciones definitivas sin perder días en reuniones largas.
          </p>
        </div>

        {/* 3 Numbered Steps with Giant Display Numbers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.number}
              className="p-8 bg-[#111312] border border-white/15 rounded-sm flex flex-col justify-between space-y-8 relative group hover:border-[#0F5132] transition-colors duration-300"
            >
              {/* Giant Serif Display Number */}
              <div className="flex items-start justify-between">
                <span className="font-display text-6xl sm:text-7xl font-normal text-[#FAFAF8]/20 group-hover:text-[#0F5132] transition-colors duration-300 leading-none">
                  {step.number}
                </span>
                {idx < PROCESS_STEPS.length - 1 && (
                  <ArrowRight className="hidden md:block w-5 h-5 text-white/20 mt-2" />
                )}
                {idx < PROCESS_STEPS.length - 1 && (
                  <ArrowDown className="block md:hidden w-5 h-5 text-white/20" />
                )}
              </div>

              {/* Step Copy */}
              <div className="space-y-3">
                <h3 className="font-display text-2xl text-[#FAFAF8] font-normal">
                  {step.title}
                </h3>
                <p className="text-sm text-[#FAFAF8]/70 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Bottom detail line */}
              <div className="pt-4 border-t border-white/10 text-xs font-mono text-[#FAFAF8]/40">
                Paso {idx + 1} de 3
              </div>

            </div>
          ))}
        </div>

        {/* Action Prompt Banner */}
        <div className="p-8 bg-white/5 border border-white/10 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-display text-xl text-[#FAFAF8]">
              Empieza hoy mismo con el Paso 01 sin costo
            </h4>
            <p className="text-xs sm:text-sm text-[#FAFAF8]/70">
              Evaluamos tus computadores y red en línea sin ningún compromiso de contratación.
            </p>
          </div>
          <button
            onClick={onOpenDiagnostic}
            type="button"
            className="shrink-0 inline-flex items-center gap-2 bg-[#0F5132] hover:bg-[#0B3D26] text-white text-sm font-medium px-5 py-3 rounded-sm transition-all shadow-xs"
          >
            <span>Solicitar evaluación gratuita</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
