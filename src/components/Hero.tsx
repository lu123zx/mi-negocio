import React from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Laptop } from 'lucide-react';
import { METRICS } from '../data/content';
import heroImg from '../assets/images/it_support_hero_1786060799155.jpg';

interface HeroProps {
  onOpenDiagnostic: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDiagnostic }) => {
  const handleScrollToPlans = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector('#planes');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[#FAFAF8] relative overflow-hidden">
      {/* Geometric background grid accent line - subtle 1px geometry */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(to_right,#111312_1px,transparent_1px),linear-gradient(to_bottom,#111312_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Copy Column */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Minimalist Trust Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xs bg-[#111312]/5 border border-[#111312]/10 text-xs font-medium text-[#111312]">
              <span className="w-2 h-2 rounded-full bg-[#0F5132] animate-pulse"></span>
              <span>Soporte TI 100% online y remoto para pymes en Chile</span>
            </div>

            {/* Huge Display Serif Title */}
            <h1 className="hero-heading font-display font-normal text-[#111312] tracking-tight">
              Tu empresa no se detiene porque se cayó un computador.
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-[#111312]/80 font-normal max-w-2xl leading-relaxed">
              Mantenimiento preventivo en segundo plano, redes seguras y solución de imprevistos en menos de 15 minutos vía remota. Un socio técnico en línea que responde siempre.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenDiagnostic}
                type="button"
                className="inline-flex items-center justify-center gap-2.5 bg-[#0F5132] hover:bg-[#0B3D26] text-white text-base font-medium px-6 py-3.5 rounded-sm transition-all duration-200 shadow-xs hover:translate-y-[-1px] focus-visible:ring-2 focus-visible:ring-[#0F5132]"
              >
                <span>Agendar diagnóstico 100% online</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href="#planes"
                onClick={handleScrollToPlans}
                className="inline-flex items-center justify-center gap-2 border border-[#111312]/20 hover:border-[#111312] text-[#111312] text-base font-medium px-6 py-3.5 rounded-sm transition-all duration-200 bg-transparent hover:bg-[#111312]/5"
              >
                <span>Ver planes y valores</span>
                <ChevronDown className="w-4 h-4 text-[#111312]/60" />
              </a>
            </div>

            {/* Key Assurance Highlights */}
            <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#111312]/70">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0F5132]" />
                Sin contratos forzosos
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0F5132]" />
                Atención remota en &lt; 15 min
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0F5132]" />
                Cobertura en todo Chile
              </span>
            </div>

          </div>

          {/* Professional Photo Card Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-md bg-white border border-[#111312]/15 rounded-sm overflow-hidden shadow-sm relative group">
              
              {/* Photo Header Container */}
              <div className="relative aspect-4/3 bg-[#111312] overflow-hidden">
                <img
                  src={heroImg}
                  alt="Especialista de Soporte TI entregando asistencia remota a pymes"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // Fallback to high quality royalty-free Unsplash photo if needed
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                
                {/* Overlay badge */}
                <div className="absolute top-3 left-3 bg-[#111312]/90 backdrop-blur-xs text-white text-xs px-3 py-1.5 rounded-xs border border-white/20 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#0F5132] animate-pulse"></span>
                  <span className="font-mono text-[11px] font-medium tracking-wide uppercase">Mesa de Ayuda Online</span>
                </div>
              </div>

              {/* Info footer panel */}
              <div className="p-5 bg-white border-t border-[#111312]/10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Laptop className="w-4 h-4 text-[#0F5132]" />
                    <span className="text-xs font-semibold text-[#111312]">Asistencia técnica remota</span>
                  </div>
                  <span className="text-xs text-[#0F5132] font-mono font-medium bg-[#0F5132]/10 px-2 py-0.5 rounded-xs">
                    &lt; 15 min
                  </span>
                </div>

                <p className="text-xs text-[#111312]/70 leading-relaxed">
                  Conexión directa e inmediata con ingenieros para resolver problemas de software, red, impresoras y correo en línea.
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Fine Metric Strip with Hard Facts */}
        <div className="mt-20 pt-10 border-t border-[#111312]/15 grid grid-cols-1 md:grid-cols-3 gap-8">
          {METRICS.map((metric, idx) => (
            <div key={idx} className="flex flex-col space-y-1">
              <div className="font-display text-4xl sm:text-5xl text-[#111312] font-normal tracking-tight">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-[#111312]">
                {metric.label}
              </div>
              <div className="text-xs text-[#111312]/60">
                {metric.note}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
