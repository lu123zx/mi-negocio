import React, { useState } from 'react';
import { FAQS } from '../data/content';
import { ChevronDown } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 lg:py-32 bg-[#FAFAF8] text-[#111312]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#0F5132] font-semibold">
            // RESPUESTAS DIRECTAS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111312] tracking-tight">
            Preguntas frecuentes que sí se hacen nuestros clientes.
          </h2>
          <p className="text-base text-[#111312]/70 max-w-2xl mx-auto">
            Resolvemos tus dudas antes de tomar cualquier decisión. Transparencia total desde el primer momento.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className="border border-[#111312]/15 rounded-sm bg-[#FAFAF8] transition-colors duration-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  type="button"
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus-visible:outline-hidden focus-visible:bg-[#111312]/5"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg sm:text-xl text-[#111312] font-normal pr-4">
                    {faq.question}
                  </span>
                  <div className={`p-1.5 rounded-full transition-transform duration-200 ${isOpen ? 'rotate-180 bg-[#0F5132] text-white' : 'bg-[#111312]/5 text-[#111312]'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-[#111312]/80 leading-relaxed border-t border-[#111312]/10 bg-[#FAFAF8]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Unresolved question box */}
        <div className="pt-6 text-center text-xs text-[#111312]/70">
          ¿Tienes otra pregunta específica de tu empresa?{' '}
          <a
            href={buildWhatsAppUrl('Hola TechFlow, tengo una pregunta sobre sus servicios para mi pyme')}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0F5132] font-semibold hover:underline inline-flex items-center gap-1"
          >
            Pregúntanos directo por WhatsApp &rarr;
          </a>
        </div>

      </div>
    </section>
  );
};
