import React from 'react';
import { PAIN_POINTS } from '../data/content';
import { Quote } from 'lucide-react';

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-[#111312] text-[#FAFAF8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16 lg:mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-xs text-xs font-mono uppercase tracking-widest text-[#0F5132]">
            <span className="w-1.5 h-1.5 bg-[#0F5132] rounded-full"></span>
            El verdadero problema
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#FAFAF8] tracking-tight leading-tight">
            ¿Te suena familiar alguna de estas situaciones en tu pyme?
          </h2>
          <p className="text-base sm:text-lg text-[#FAFAF8]/70 font-normal max-w-2xl">
            La mayoría de las pymes en Santiago sufren con proveedores informáticos que desaparecen cuando más se les necesita o cobran fortunas por apagar incendios.
          </p>
        </div>

        {/* 3 Pain Points in 1st Person Quotes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {PAIN_POINTS.map((item, idx) => (
            <div
              key={idx}
              className="p-8 bg-[#111312] border border-white/10 rounded-sm relative flex flex-col justify-between space-y-8 group hover:border-[#0F5132]/60 transition-colors duration-300"
            >
              {/* Subtle top index indicator */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#0F5132] font-semibold">
                  0{idx + 1} // DOLOR
                </span>
                <Quote className="w-6 h-6 text-white/20 group-hover:text-[#0F5132] transition-colors duration-300" aria-hidden="true" />
              </div>

              {/* Quote in Large Display Serif */}
              <blockquote className="font-display text-xl sm:text-2xl text-[#FAFAF8] font-normal italic leading-relaxed">
                "{item.quote}"
              </blockquote>

              {/* Subtext explanation */}
              <div className="pt-4 border-t border-white/10 text-xs sm:text-sm text-[#FAFAF8]/60 leading-relaxed">
                {item.subtext}
              </div>
            </div>
          ))}
        </div>

        {/* Transition statement */}
        <div className="mt-16 pt-12 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="font-display text-2xl text-[#FAFAF8]">
              No necesitas más "apagafuegos". Necesitas continuidad operativa.
            </h3>
            <p className="text-sm text-[#FAFAF8]/70">
              TechFlow se convierte en tu departamento de TI externo por una fracción del costo de un empleado interno.
            </p>
          </div>
          <a
            href="#servicios"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#FAFAF8] hover:text-[#0F5132] border-b border-white/30 hover:border-[#0F5132] pb-1 transition-all"
          >
            Conoce cómo lo solucionamos &rarr;
          </a>
        </div>

      </div>
    </section>
  );
};
