import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const WhatsAppButton: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl('Hola TechFlow, me gustaría agendar un diagnóstico para mi pyme');

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center group">
      {/* Tooltip on hover */}
      <div className="hidden sm:block mr-3 px-3 py-1.5 bg-[#111312] text-white text-xs rounded-sm shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
        Respuesta en &lt;15 min por WhatsApp
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp con TechFlow"
        className="w-14 h-14 bg-[#0F5132] hover:bg-[#0B3D26] text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F5132]"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
      </a>
    </div>
  );
};
