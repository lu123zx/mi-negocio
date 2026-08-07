import React, { useState } from 'react';
import { ContactFormData, FormErrors } from '../types';
import { Send, CheckCircle2, AlertCircle, Loader2, Phone, Mail } from 'lucide-react';
import { CONTACT } from '../data/content';
import { sendLeadToWhatsApp } from '../utils/whatsapp';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    nombre: '',
    empresa: '',
    equipos: '',
    telefono: '',
    correo: '',
    mensaje: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'Ingresa tu nombre completo';
    } else if (formData.nombre.trim().length < 3) {
      newErrors.nombre = 'El nombre debe tener al menos 3 caracteres';
    }

    if (!formData.empresa.trim()) {
      newErrors.empresa = 'Ingresa el nombre de tu empresa';
    }

    if (!formData.equipos) {
      newErrors.equipos = 'Selecciona la cantidad de equipos';
    }

    if (!formData.telefono.trim()) {
      newErrors.telefono = 'Ingresa un número de teléfono de contacto';
    } else if (formData.telefono.trim().length < 8) {
      newErrors.telefono = 'Ingresa un teléfono válido (ej. +56 9 8765 4321)';
    }

    if (!formData.correo.trim()) {
      newErrors.correo = 'El correo electrónico es obligatorio';
    } else if (!formData.correo.includes('@')) {
      newErrors.correo = 'El correo necesita un @ y un dominio válido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.correo)) {
      newErrors.correo = 'Formato de correo no válido (ej. contacto@tuempresa.cl)';
    }

    if (!formData.mensaje.trim()) {
      newErrors.mensaje = 'Por favor escribe un breve mensaje o describe tu consulta';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // No backend is deployed with this site, so the lead is forwarded
    // straight to the team's WhatsApp — the same channel advertised
    // everywhere else on the page — instead of silently disappearing.
    setTimeout(() => {
      const opened = sendLeadToWhatsApp('Hola TechFlow, quiero agendar una evaluación para mi pyme:', {
        Nombre: formData.nombre,
        Empresa: formData.empresa,
        Equipos: formData.equipos,
        Teléfono: formData.telefono,
        Correo: formData.correo,
        Mensaje: formData.mensaje,
      });

      setIsSubmitting(false);

      if (!opened) {
        setSubmitError('Tu navegador bloqueó la ventana de WhatsApp. Escríbenos directo al ' + CONTACT.whatsappDisplay + ' o a ' + CONTACT.email + '.');
        return;
      }

      setSubmitSuccess(true);
      setFormData({
        nombre: '',
        empresa: '',
        equipos: '',
        telefono: '',
        correo: '',
        mensaje: ''
      });
    }, 900);
  };

  return (
    <section id="contacto" className="py-24 lg:py-32 bg-[#FAFAF8] text-[#111312] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-2xl space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#0F5132] font-semibold">
            // CONTACTO DIRECTO
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#111312] tracking-tight">
            Agendemos una evaluación sin costo.
          </h2>
          <p className="text-base text-[#111312]/70">
            Cuéntanos sobre tu pyme. Te responderemos en menos de 15 minutos para iniciar tu evaluación 100% online.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Direct Contact Details Column */}
          <div className="lg:col-span-5 space-y-8 bg-[#111312] text-[#FAFAF8] p-8 sm:p-10 rounded-sm">
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-normal text-white">
                Atención y Cobertura
              </h3>
              <p className="text-xs text-[#FAFAF8]/70">
                Operamos de forma netamente online y remota con cobertura para pymes en todo Chile.
              </p>
            </div>

            <div className="space-y-6 text-xs sm:text-sm pt-4 border-t border-white/10">
              
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#0F5132] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-white">Teléfono & WhatsApp:</span>
                  <a href={`https://wa.me/${CONTACT.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="text-[#FAFAF8]/80 hover:text-[#0F5132] transition-colors">
                    {CONTACT.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#0F5132] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold block text-white">Correo Corporativo:</span>
                  <a href={`mailto:${CONTACT.email}`} className="text-[#FAFAF8]/80 hover:text-[#0F5132] transition-colors">
                    {CONTACT.email}
                  </a>
                </div>
              </div>

            </div>

            {/* SLA Commitment badge */}
            <div className="p-4 bg-white/5 border border-white/10 rounded-xs space-y-1 text-xs">
              <span className="text-[#0F5132] font-semibold font-mono block uppercase">
                Garantía de respuesta rápida:
              </span>
              <p className="text-[#FAFAF8]/70">
                Si envías tu solicitud entre 8:30 y 18:30 hrs, te llamaremos o escribiremos en máximo 15 minutos.
              </p>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-[#FAFAF8] border border-[#111312]/20 p-8 sm:p-10 rounded-sm">
            
            {submitSuccess ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 bg-[#0F5132]/10 text-[#0F5132] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-3xl text-[#111312]">
                    ¡Solicitud recibida exitosamente!
                  </h3>
                  <p className="text-sm text-[#111312]/80 max-w-md mx-auto">
                    Gracias por escribirnos. Abrimos WhatsApp con tus datos para que confirmes el envío; un especialista de TechFlow te contactará en breve al número o correo proporcionado.
                  </p>
                </div>
                <button
                  onClick={() => setSubmitSuccess(false)}
                  type="button"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F5132] underline hover:text-[#0B3D26]"
                >
                  Enviar otro mensaje o consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Nombre */}
                  <div className="space-y-1.5">
                    <label htmlFor="nombre" className="block text-xs font-semibold text-[#111312]">
                      Tu nombre completo <span className="text-[#0F5132]">*</span>
                    </label>
                    <input
                      id="nombre"
                      type="text"
                      placeholder="Ej. Matías Silva"
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className={`w-full px-3.5 py-2.5 bg-white border rounded-sm text-sm text-[#111312] placeholder-[#111312]/40 focus:outline-hidden ${
                        errors.nombre ? 'border-red-600' : 'border-[#111312]/20 focus:border-[#0F5132]'
                      }`}
                    />
                    {errors.nombre && (
                      <span className="text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.nombre}
                      </span>
                    )}
                  </div>

                  {/* Empresa */}
                  <div className="space-y-1.5">
                    <label htmlFor="empresa" className="block text-xs font-semibold text-[#111312]">
                      Nombre de tu empresa <span className="text-[#0F5132]">*</span>
                    </label>
                    <input
                      id="empresa"
                      type="text"
                      placeholder="Ej. Comercializadora Santiago SpA"
                      value={formData.empresa}
                      onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                      className={`w-full px-3.5 py-2.5 bg-white border rounded-sm text-sm text-[#111312] placeholder-[#111312]/40 focus:outline-hidden ${
                        errors.empresa ? 'border-red-600' : 'border-[#111312]/20 focus:border-[#0F5132]'
                      }`}
                    />
                    {errors.empresa && (
                      <span className="text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.empresa}
                      </span>
                    )}
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Equipos (Select) */}
                  <div className="space-y-1.5">
                    <label htmlFor="equipos" className="block text-xs font-semibold text-[#111312]">
                      Cantidad de equipos o usuarios <span className="text-[#0F5132]">*</span>
                    </label>
                    <select
                      id="equipos"
                      value={formData.equipos}
                      onChange={(e) => setFormData({ ...formData, equipos: e.target.value })}
                      className={`w-full px-3.5 py-2.5 bg-white border rounded-sm text-sm text-[#111312] focus:outline-hidden ${
                        errors.equipos ? 'border-red-600' : 'border-[#111312]/20 focus:border-[#0F5132]'
                      }`}
                    >
                      <option value="">-- Selecciona un rango --</option>
                      <option value="1 a 10 equipos">1 a 10 equipos</option>
                      <option value="11 a 25 equipos">11 a 25 equipos</option>
                      <option value="26 a 50 equipos">26 a 50 equipos</option>
                      <option value="Más de 50 equipos">Más de 50 equipos</option>
                    </select>
                    {errors.equipos && (
                      <span className="text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.equipos}
                      </span>
                    )}
                  </div>

                  {/* Teléfono */}
                  <div className="space-y-1.5">
                    <label htmlFor="telefono" className="block text-xs font-semibold text-[#111312]">
                      Teléfono de contacto <span className="text-[#0F5132]">*</span>
                    </label>
                    <input
                      id="telefono"
                      type="tel"
                      placeholder="Ej. +56 9 8765 4321"
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      className={`w-full px-3.5 py-2.5 bg-white border rounded-sm text-sm text-[#111312] placeholder-[#111312]/40 focus:outline-hidden ${
                        errors.telefono ? 'border-red-600' : 'border-[#111312]/20 focus:border-[#0F5132]'
                      }`}
                    />
                    {errors.telefono && (
                      <span className="text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.telefono}
                      </span>
                    )}
                  </div>

                </div>

                {/* Correo */}
                <div className="space-y-1.5">
                  <label htmlFor="correo" className="block text-xs font-semibold text-[#111312]">
                    Correo electrónico corporativo <span className="text-[#0F5132]">*</span>
                  </label>
                  <input
                    id="correo"
                    type="email"
                    placeholder="Ej. gerencia@empresa.cl"
                    value={formData.correo}
                    onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-white border rounded-sm text-sm text-[#111312] placeholder-[#111312]/40 focus:outline-hidden ${
                      errors.correo ? 'border-red-600' : 'border-[#111312]/20 focus:border-[#0F5132]'
                    }`}
                  />
                  {errors.correo && (
                    <span className="text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.correo}
                    </span>
                  )}
                </div>

                {/* Mensaje */}
                <div className="space-y-1.5">
                  <label htmlFor="mensaje" className="block text-xs font-semibold text-[#111312]">
                    ¿Cuál es el principal problema técnico o requerimiento actual? <span className="text-[#0F5132]">*</span>
                  </label>
                  <textarea
                    id="mensaje"
                    rows={4}
                    placeholder="Ej. Se nos cae constantemente el Wi-Fi en la oficina y queremos revisar si nuestros respaldos están funcionando bien..."
                    value={formData.mensaje}
                    onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-white border rounded-sm text-sm text-[#111312] placeholder-[#111312]/40 focus:outline-hidden ${
                      errors.mensaje ? 'border-red-600' : 'border-[#111312]/20 focus:border-[#0F5132]'
                    }`}
                  />
                  {errors.mensaje && (
                    <span className="text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.mensaje}
                    </span>
                  )}
                </div>

                {submitError && (
                  <div className="text-xs text-red-600 flex items-start gap-1.5 bg-red-50 border border-red-200 rounded-sm p-3">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Submit button */}
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 bg-[#0F5132] hover:bg-[#0B3D26] text-white text-base font-medium py-3.5 rounded-sm transition-all shadow-xs disabled:opacity-70 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Enviando solicitud...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Enviar y agendar diagnóstico gratuito</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-[#111312]/60 text-center">
                  Respetamos la privacidad de tu pyme. Nunca compartiremos tus datos con terceros.
                </p>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
