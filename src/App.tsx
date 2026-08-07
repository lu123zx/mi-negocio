import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { DiagnosticModal } from './components/DiagnosticModal';

export default function App() {
  const [isDiagnosticModalOpen, setIsDiagnosticModalOpen] = useState(false);

  const handleOpenDiagnostic = () => {
    setIsDiagnosticModalOpen(true);
  };

  const handleCloseDiagnostic = () => {
    setIsDiagnosticModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#111312] font-sans antialiased selection:bg-[#0F5132] selection:text-white">
      {/* Header Sticky */}
      <Header onOpenDiagnostic={handleOpenDiagnostic} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero */}
        <Hero onOpenDiagnostic={handleOpenDiagnostic} />

        {/* 2. El Problema (Fondo oscuro grafito) */}
        <ProblemSection />

        {/* 3. Servicios (Fondo claro off-white) */}
        <ServicesSection onOpenDiagnostic={handleOpenDiagnostic} />

        {/* 4. Cómo trabajamos (Fondo oscuro grafito) */}
        <ProcessSection onOpenDiagnostic={handleOpenDiagnostic} />

        {/* 5. Planes y calculadora de costos (Fondo claro off-white) */}
        <PricingSection onOpenDiagnostic={handleOpenDiagnostic} />

        {/* 6. Testimonios pymes chilenas (Fondo oscuro grafito) */}
        <TestimonialsSection />

        {/* 7. FAQ Acordeón (Fondo claro off-white) */}
        <FaqSection />

        {/* 8. Formulario de contacto y agendamiento (Fondo claro off-white) */}
        <ContactSection />

        {/* 9. CTA Final a ancho completo (Fondo oscuro grafito) */}
        <FinalCtaSection onOpenDiagnostic={handleOpenDiagnostic} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />

      {/* Diagnostic Modal */}
      <DiagnosticModal
        isOpen={isDiagnosticModalOpen}
        onClose={handleCloseDiagnostic}
      />
    </div>
  );
}
