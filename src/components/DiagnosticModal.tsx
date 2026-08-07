import React, { useState, useEffect } from 'react';
import { X, Clock, CheckCircle2, ShieldCheck, Loader2 } from 'lucide-react';
import { sendLeadToWhatsApp } from '../utils/whatsapp';
import { CONTACT } from '../data/content';

interface DiagnosticModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DiagnosticModal: React.FC<DiagnosticModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<number>(1);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('Mañana 09:00 - 12:00 (AM)');
  const [selectedModality, setSelectedModality] = useState<string>('Revisión remota y online 100%');
  
  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    equipos: '11 a 25 equipos',
    telefono: '',
    correo: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.nombre.trim()) newErrors.nombre = 'Ingresa tu nombre';
    if (!formData.empresa.trim()) newErrors.empresa = 'Ingresa el nombre de la empresa';
    if (!formData.telefono.trim()) newErrors.telefono = 'Ingresa un teléfono válido';
    if (!formData.correo.trim()) {
      newErrors.correo = 'El correo es obligatorio';
    } else if (!formData.correo.includes('@')) {
      newErrors.correo = 'El correo necesita un @';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validateStep2()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      // No backend is deployed with this site, so the appointment request
      // is forwarded straight to the team's WhatsApp instead of being lost.
      const opened = sendLeadToWhatsApp('Hola TechFlow, quiero agendar un diagnóstico para mi pyme:', {
        Modalidad: selectedModality,
        Bloque: selectedTimeSlot,
        Nombre: formData.nombre,
        Empresa: formData.empresa,
        Equipos: formData.equipos,
        Teléfono: formData.telefono,
        Correo: formData.correo,
      });

      setIsSubmitting(false);

      if (!opened) {
        setSubmitError(`Tu navegador bloqueó la ventana de WhatsApp. Escríbenos directo al ${CONTACT.whatsappDisplay} o a ${CONTACT.email}.`);
        return;
      }

      setIsCompleted(true);
    }, 800);
  };

  const handleReset = () => {
    setIsCompleted(false);
    setSubmitError(null);
    setStep(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="bg-[#FAFAF8] text-[#111312] border border-[#111312]/20 rounded-sm w-full max-w-xl p-6 sm:p-8 relative shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="diagnostic-modal-title"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-4 right-4 p-2 text-[#111312]/60 hover:text-[#111312] hover:bg-[#111312]/5 rounded-sm"
          aria-label="Cerrar ventana"
        >
          <X className="w-5 h-5" />
        </button>

        {isCompleted ? (
          <div className="py-8 text-center space-y-6">
            <div className="w-16 h-16 bg-[#0F5132]/10 text-[#0F5132] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-3xl text-[#111312]">
                ¡Diagnóstico agendado!
              </h3>
              <p className="text-sm text-[#111312]/80 max-w-md mx-auto">
                Reservamos tu bloque para <strong>{selectedTimeSlot}</strong> ({selectedModality}). Abrimos WhatsApp con tus datos para confirmar el envío; también te escribiremos al correo <strong>{formData.correo}</strong>.
              </p>
            </div>
            <button
              onClick={handleReset}
              type="button"
              className="bg-[#0F5132] text-white text-sm font-medium px-6 py-2.5 rounded-sm"
            >
              Cerrar
            </button>
          </div>
        ) : (
          <>
            {/* Modal Header */}
            <div className="space-y-2 pr-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#0F5132]/10 text-[#0F5132] text-xs font-mono font-semibold rounded-xs">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>100% Gratuito y sin compromiso</span>
              </div>
              <h3 id="diagnostic-modal-title" className="font-display text-2xl sm:text-3xl font-normal text-[#111312]">
                Agendar diagnóstico para tu Pyme
              </h3>
              <p className="text-xs sm:text-sm text-[#111312]/70">
                Paso {step} de 2: {step === 1 ? 'Selecciona preferencia de atención' : 'Datos de contacto de tu empresa'}
              </p>
            </div>

            {step === 1 ? (
              <div className="space-y-6">
                
                {/* Modality Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#111312]">
                    Modalidad preferida para la revisión:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Revisión remota y online 100%',
                      'Reunión previa por videollamada (Meet / Zoom)'
                    ].map((mod) => (
                      <button
                        key={mod}
                        type="button"
                        onClick={() => setSelectedModality(mod)}
                        className={`p-3 text-left text-xs rounded-sm border transition-all ${
                          selectedModality === mod
                            ? 'bg-[#111312] text-white border-[#111312]'
                            : 'bg-white text-[#111312] border-[#111312]/20 hover:border-[#111312]/50'
                        }`}
                      >
                        {mod}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slot Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#111312]">
                    Selecciona un bloque de preferencia:
                  </label>
                  <div className="space-y-2">
                    {[
                      'Mañana 09:00 - 12:00 (AM)',
                      'Tarde 14:00 - 17:00 (PM)',
                      'Urgente: Contactar hoy mismo en < 15 min'
                    ].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`w-full p-3 text-left text-xs rounded-sm border flex items-center justify-between transition-all ${
                          selectedTimeSlot === slot
                            ? 'bg-[#0F5132] text-white border-[#0F5132] font-medium'
                            : 'bg-white text-[#111312] border-[#111312]/20 hover:border-[#0F5132]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Clock className="w-4 h-4 shrink-0" />
                          {slot}
                        </span>
                        {selectedTimeSlot === slot && <CheckCircle2 className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="bg-[#0F5132] hover:bg-[#0B3D26] text-white text-sm font-medium px-6 py-2.5 rounded-sm"
                  >
                    Siguiente: Datos de contacto &rarr;
                  </button>
                </div>

              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="space-y-1">
                  <label htmlFor="diag-nombre" className="block text-xs font-semibold text-[#111312]">
                    Tu nombre completo <span className="text-[#0F5132]">*</span>
                  </label>
                  <input
                    id="diag-nombre"
                    type="text"
                    placeholder="Ej. Rodrigo Tapia"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-[#111312]/20 rounded-sm text-xs text-[#111312]"
                  />
                  {errors.nombre && <span className="text-[11px] text-red-600">{errors.nombre}</span>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="diag-empresa" className="block text-xs font-semibold text-[#111312]">
                      Empresa <span className="text-[#0F5132]">*</span>
                    </label>
                    <input
                      id="diag-empresa"
                      type="text"
                      placeholder="Ej. Logística Sur SpA"
                      value={formData.empresa}
                      onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-[#111312]/20 rounded-sm text-xs text-[#111312]"
                    />
                    {errors.empresa && <span className="text-[11px] text-red-600">{errors.empresa}</span>}
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="diag-equipos" className="block text-xs font-semibold text-[#111312]">
                      Cantidad de equipos
                    </label>
                    <select
                      id="diag-equipos"
                      value={formData.equipos}
                      onChange={(e) => setFormData({ ...formData, equipos: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-[#111312]/20 rounded-sm text-xs text-[#111312]"
                    >
                      <option value="1 a 10 equipos">1 a 10 equipos</option>
                      <option value="11 a 25 equipos">11 a 25 equipos</option>
                      <option value="26 a 50 equipos">26 a 50 equipos</option>
                      <option value="Más de 50 equipos">Más de 50 equipos</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="diag-telefono" className="block text-xs font-semibold text-[#111312]">
                      Teléfono (+56) <span className="text-[#0F5132]">*</span>
                    </label>
                    <input
                      id="diag-telefono"
                      type="tel"
                      placeholder="+56 9 1234 5678"
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-[#111312]/20 rounded-sm text-xs text-[#111312]"
                    />
                    {errors.telefono && <span className="text-[11px] text-red-600">{errors.telefono}</span>}
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="diag-correo" className="block text-xs font-semibold text-[#111312]">
                      Correo <span className="text-[#0F5132]">*</span>
                    </label>
                    <input
                      id="diag-correo"
                      type="email"
                      placeholder="contacto@empresa.cl"
                      value={formData.correo}
                      onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-[#111312]/20 rounded-sm text-xs text-[#111312]"
                    />
                    {errors.correo && <span className="text-[11px] text-red-600">{errors.correo}</span>}
                  </div>
                </div>

                {submitError && (
                  <div className="text-[11px] text-red-600 flex items-start gap-1.5 bg-red-50 border border-red-200 rounded-sm p-2.5">
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="pt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-[#111312]/70 hover:underline"
                  >
                    &larr; Volver a bloque de tiempo
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#0F5132] hover:bg-[#0B3D26] text-white text-xs font-medium px-6 py-2.5 rounded-sm inline-flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Confirmando...</span>
                      </>
                    ) : (
                      <span>Confirmar cita gratuita</span>
                    )}
                  </button>
                </div>

              </form>
            )}
          </>
        )}

      </div>
    </div>
  );
};
