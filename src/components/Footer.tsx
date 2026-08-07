import React from 'react';
import { ArrowUp, Mail, Phone } from 'lucide-react';
import { CONTACT } from '../data/content';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#111312] text-[#FAFAF8] pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & RUT */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xs bg-[#0F5132] text-white flex items-center justify-center font-display italic text-lg font-bold">
                TF
              </div>
              <span className="font-display text-2xl font-normal text-white">
                TechFlow Soluciones
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-[#FAFAF8]/70 max-w-sm leading-relaxed">
              Servicios tecnológicos y soporte TI 100% online y remoto para pymes en todo Chile. Continuidad operativa garantizada sin contratos forzosos.
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0F5132] font-semibold block">
              Navegación
            </span>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#servicios" onClick={(e) => handleNavClick(e, '#servicios')} className="text-[#FAFAF8]/80 hover:text-white transition-colors">
                  Servicios TI
                </a>
              </li>
              <li>
                <a href="#como-trabajamos" onClick={(e) => handleNavClick(e, '#como-trabajamos')} className="text-[#FAFAF8]/80 hover:text-white transition-colors">
                  Cómo trabajamos
                </a>
              </li>
              <li>
                <a href="#planes" onClick={(e) => handleNavClick(e, '#planes')} className="text-[#FAFAF8]/80 hover:text-white transition-colors">
                  Planes y valores UF
                </a>
              </li>
              <li>
                <a href="#testimonios" onClick={(e) => handleNavClick(e, '#testimonios')} className="text-[#FAFAF8]/80 hover:text-white transition-colors">
                  Testimonios pymes
                </a>
              </li>
              <li>
                <a href="#faq" onClick={(e) => handleNavClick(e, '#faq')} className="text-[#FAFAF8]/80 hover:text-white transition-colors">
                  Preguntas frecuentes
                </a>
              </li>
              <li>
                <a href="#contacto" onClick={(e) => handleNavClick(e, '#contacto')} className="text-[#FAFAF8]/80 hover:text-white transition-colors">
                  Contacto & Diagnóstico
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#0F5132] font-semibold block">
              Atención Online
            </span>
            <div className="space-y-3 text-xs sm:text-sm text-[#FAFAF8]/80">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0F5132] shrink-0" />
                <a href={`https://wa.me/${CONTACT.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {CONTACT.whatsappDisplay} (WhatsApp)
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0F5132] shrink-0" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white transition-colors">
                  {CONTACT.email}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAFAF8]/50">
          <div>
            © {new Date().getFullYear()} TechFlow Soluciones Tecnológicas SpA. Todos los derechos reservados.
          </div>

          <div className="flex items-center gap-6">
            <a href="#contacto" onClick={(e) => handleNavClick(e, '#contacto')} className="hover:text-white transition-colors">
              Términos de servicio
            </a>
            <a href="#contacto" onClick={(e) => handleNavClick(e, '#contacto')} className="hover:text-white transition-colors">
              Política de privacidad
            </a>
            <button
              onClick={scrollToTop}
              type="button"
              className="inline-flex items-center gap-1 text-[#FAFAF8]/80 hover:text-white transition-colors"
            >
              <span>Volver arriba</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
