import React from 'react';
import { SERVICES } from '../data/content';
import { ShieldCheck, Globe, Zap, Server, ArrowUpRight, Check } from 'lucide-react';

interface ServicesSectionProps {
  onOpenDiagnostic: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenDiagnostic }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" />;
      case 'Globe':
        return <Globe className="w-6 h-6" />;
      case 'Zap':
        return <Zap className="w-6 h-6" />;
      case 'Server':
        return <Server className="w-6 h-6" />;
      default:
        return <ShieldCheck className="w-6 h-6" />;
    }
  };

  return (
    <section id="servicios" className="py-24 lg:py-32 bg-[#FAFAF8] text-[#111312]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#111312]/15">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0F5132] font-semibold">
              // SERVICIOS ESPECIALIZADOS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111312] tracking-tight">
              Soluciones tecnológicas reales para pymes en Santiago.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#111312]/70 max-w-md">
            Sin tecnicismos innecesarios. Implementamos herramientas que protegen tu tiempo, aseguran tus ventas y mejoran la productividad de tu equipo.
          </p>
        </div>

        {/* 4 Cards Grid with 1px border and hover color inversion */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, idx) => (
            <div
              key={service.id}
              className="p-8 bg-[#FAFAF8] border border-[#111312]/20 rounded-sm hover:bg-[#111312] hover:text-[#FAFAF8] transition-all duration-300 group flex flex-col justify-between space-y-8 cursor-default"
            >
              <div className="space-y-6">
                
                {/* Header row with Icon and Card Index */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xs bg-[#111312]/5 text-[#111312] group-hover:bg-[#0F5132] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="font-mono text-xs text-[#111312]/50 group-hover:text-[#FAFAF8]/50">
                    0{idx + 1}
                  </span>
                </div>

                {/* Card Title & Description */}
                <div className="space-y-2">
                  <h3 className="font-display text-2xl sm:text-3xl text-[#111312] group-hover:text-[#FAFAF8] transition-colors duration-300 font-normal">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#111312]/80 group-hover:text-[#FAFAF8]/80 leading-relaxed transition-colors duration-300">
                    {service.description}
                  </p>
                </div>

                {/* 3 Real Concrete Bullets */}
                <ul className="space-y-3 pt-4 border-t border-[#111312]/10 group-hover:border-white/10 transition-colors duration-300 text-xs sm:text-sm">
                  {service.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#0F5132] group-hover:text-[#0F5132] shrink-0 mt-0.5" />
                      <span className="text-[#111312]/90 group-hover:text-[#FAFAF8]/90 transition-colors duration-300">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Action trigger on hover */}
              <div className="pt-4 flex items-center justify-between border-t border-[#111312]/10 group-hover:border-white/10">
                <span className="text-xs font-medium text-[#111312]/70 group-hover:text-[#FAFAF8]/70">
                  Incluido en planes gestionados
                </span>
                <button
                  onClick={onOpenDiagnostic}
                  type="button"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5132] group-hover:text-[#FAFAF8] hover:underline"
                >
                  <span>Consultar factibilidad</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
