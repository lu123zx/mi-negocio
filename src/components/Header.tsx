import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onOpenDiagnostic: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenDiagnostic }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Servicios', href: '#servicios' },
    { name: 'Cómo trabajamos', href: '#como-trabajamos' },
    { name: 'Planes y valores', href: '#planes' },
    { name: 'Preguntas frecuentes', href: '#faq' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAFAF8]/90 backdrop-blur-md border-b border-[#111312]/10 py-3.5 shadow-xs'
          : 'bg-[#FAFAF8] py-5 border-b border-[#111312]/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Typographic Logo */}
        <a href="#" className="group flex items-center gap-2.5 focus-visible:ring-2 focus-visible:ring-[#0F5132]">
          <div className="w-8 h-8 rounded-xs bg-[#111312] text-[#FAFAF8] flex items-center justify-center font-semibold text-sm transition-transform duration-200 group-hover:scale-105">
            <span className="font-display italic text-lg text-[#FAFAF8] -mt-0.5">TF</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl sm:text-2xl font-normal tracking-tight text-[#111312]">
              TechFlow <span className="text-[#0F5132] font-normal">.</span>
            </span>
            <span className="text-[10px] tracking-widest text-[#111312]/60 uppercase font-medium -mt-1">
              Soluciones TI Pymes
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium text-[#111312]/80 hover:text-[#0F5132] transition-colors duration-200 py-1 border-b border-transparent hover:border-[#0F5132]/40"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenDiagnostic}
            type="button"
            className="inline-flex items-center gap-2 bg-[#0F5132] hover:bg-[#0B3D26] text-white text-sm font-medium px-4 py-2.5 rounded-sm transition-all duration-200 shadow-xs hover:translate-y-[-1px] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F5132]"
          >
            <span>Agendar diagnóstico</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenDiagnostic}
            type="button"
            className="text-xs bg-[#0F5132] text-white font-medium px-2.5 py-1.5 rounded-sm"
          >
            Diagnóstico
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            className="p-2 rounded-sm text-[#111312] hover:bg-[#111312]/5 focus-visible:ring-2 focus-visible:ring-[#0F5132]"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAFAF8] border-b border-[#111312]/10 px-4 pt-3 pb-6 space-y-4">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-base font-medium text-[#111312] hover:text-[#0F5132] py-2 border-b border-[#111312]/5"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDiagnostic();
              }}
              type="button"
              className="w-full flex items-center justify-center gap-2 bg-[#0F5132] text-white text-sm font-medium py-3 rounded-sm shadow-xs"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Agendar diagnóstico gratuito</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
