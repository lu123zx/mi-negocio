import React from 'react';
import { TESTIMONIALS } from '../data/content';
import { Quote, MapPin } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonios" className="py-24 lg:py-32 bg-[#111312] text-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-2xl space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#0F5132] font-semibold">
            // CASOS REALES EN CHILE
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#FAFAF8] tracking-tight">
            Lo que dicen dueños y gerentes de pymes.
          </h2>
          <p className="text-base text-[#FAFAF8]/70">
            Empresas y pymes a lo largo del país que recuperaron la tranquilidad operativa con TechFlow.
          </p>
        </div>

        {/* 2 Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="p-8 bg-[#111312] border border-white/15 rounded-sm flex flex-col justify-between space-y-8 relative group hover:border-[#0F5132]/80 transition-colors duration-300"
            >
              {/* Quote Icon & Body */}
              <div className="space-y-6">
                <Quote className="w-8 h-8 text-[#0F5132]" aria-hidden="true" />
                <blockquote className="font-display text-xl sm:text-2xl text-[#FAFAF8] font-normal leading-relaxed italic">
                  "{t.quote}"
                </blockquote>
              </div>

              {/* Author Footer (Initials Circle instead of Stock Photos) */}
              <div className="pt-6 border-t border-white/10 flex items-center gap-4">
                
                {/* Initials Circle */}
                <div className="w-12 h-12 rounded-full bg-[#0F5132] text-white flex items-center justify-center font-mono font-bold text-base shrink-0 shadow-xs">
                  {t.initials}
                </div>

                {/* Author Info */}
                <div className="space-y-0.5">
                  <div className="font-semibold text-base text-[#FAFAF8]">
                    {t.author}
                  </div>
                  <div className="text-xs text-[#FAFAF8]/80 font-medium">
                    {t.role} — <span className="text-white">{t.company}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-[#FAFAF8]/50 font-mono pt-0.5">
                    <MapPin className="w-3 h-3 text-[#0F5132]" />
                    <span>{t.location}</span>
                  </div>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
