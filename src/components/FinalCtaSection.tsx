import React from 'react';
import { ArrowRight, ShieldCheck, PhoneCall } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface FinalCtaSectionProps {
  onOpenDiagnostic: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenDiagnostic }) => {
  return (
    <section className="py-24 lg:py-32 bg-[#111312] text-[#FAFAF8] relative overflow-hidden">
      {/* Subtle background lines */}
      <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#FAFAF8_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0F5132]/20 border border-[#0F5132]/40 rounded-xs text-xs font-mono uppercase tracking-wider text-[#0F5132]">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Diagnóstico 100% online en Chile</span>
        </div>

        {/* Title */}
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal text-[#FAFAF8] tracking-tight leading-tight max-w-4xl mx-auto">
          ¿Listo para dejar de preocuparte por la informática de tu pyme?
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-[#FAFAF8]/70 max-w-2xl mx-auto leading-relaxed">
          En menos de 24 horas hábiles nos ponemos en contacto. Evaluamos tus equipos y red sin costo alguno y te entregamos un plan claro para que trabajes tranquilo.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onOpenDiagnostic}
            type="button"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#0F5132] hover:bg-[#0B3D26] text-white text-base font-medium px-8 py-4 rounded-sm transition-all shadow-xs hover:scale-[1.01]"
          >
            <span>Agendar diagnóstico gratuito</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <a
            href={buildWhatsAppUrl('Hola TechFlow, me gustaría agendar un diagnóstico para mi pyme')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white text-white text-base font-medium px-8 py-4 rounded-sm transition-all bg-white/5 hover:bg-white/10"
          >
            <PhoneCall className="w-4 h-4 text-[#0F5132]" />
            <span>Hablar directo por WhatsApp</span>
          </a>
        </div>

        {/* Reassurance notes */}
        <p className="text-xs text-[#FAFAF8]/50 pt-2">
          Sin compromisos comerciales. Respuesta garantizada en menos de 15 minutos en horario hábil.
        </p>

      </div>
    </section>
  );
};
