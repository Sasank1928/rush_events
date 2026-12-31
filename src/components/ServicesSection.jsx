import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Crown,
  LayoutTemplate,
  PartyPopper,
  Flower2,
  Lightbulb,
  UtensilsCrossed,
  Camera,
  Music2,
  Heart,
  Cake,
  Briefcase,
  ArrowRight,
  X,
  CheckCircle2,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { useEventTheme } from '../context/EventThemeContext';

const SERVICE_ICONS = {
  Sparkles,
  Crown,
  LayoutTemplate,
  PartyPopper,
  Flower2,
  Lightbulb,
  UtensilsCrossed,
  Camera,
  Music2,
  Heart,
  Cake,
  Briefcase,
};

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState(null);
  const { openBookingFor } = useEventTheme();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="services" className="poster-backdrop relative overflow-hidden py-20 sm:py-24 lg:py-28">
      {/* Subtle decorative gold glow */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="poster-pill inline-flex items-center gap-2 rounded-full px-5 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Our Signature Offerings</span>
          </span>

          <h2 className="mt-4 font-display text-3xl font-semibold text-burgundy-deep sm:text-4xl lg:text-5xl">
            Bespoke Event{' '}
            <span className="font-script text-4xl font-normal gold-text-gradient sm:text-5xl lg:text-6xl">
              Services
            </span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-base">
            Every craft required for a flawless celebration—designed, coordinated, and delivered
            under one trusted burgundy-and-gold roof.
          </p>
        </motion.div>

        {/* 12 Service Cards Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES_DATA.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconName] || Sparkles;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.48, delay: (idx % 4) * 0.06 }}
                className="luxury-card group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-champagne hover:shadow-[0_22px_48px_-18px_rgba(59,7,21,0.34)]"
              >
                {/* Image Thumbnail */}
                <div className="relative h-48 overflow-hidden bg-burgundy-deep">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                    style={{ filter: 'sepia(12%) saturate(1.06)' }}
                    onError={(e) => {
                      e.currentTarget.src = '/images/rush-poster.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/80 via-burgundy-deep/20 to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full border border-gold-champagne/60 bg-burgundy-deep/75 px-3 py-1 text-[10px] font-semibold tracking-wider text-gold-light uppercase backdrop-blur-sm">
                    {service.category}
                  </span>
                  <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold-champagne bg-cream/95 text-burgundy shadow-md transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-lg font-semibold leading-snug text-burgundy-deep transition-colors group-hover:text-burgundy">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink/75 sm:text-[13px]">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-gold-champagne/30 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-burgundy uppercase transition-all group-hover:gap-2.5"
                    >
                      <span>Explore More</span>
                      <ArrowRight className="h-3.5 w-3.5 text-gold-dark" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border-2 border-gold-champagne bg-cream shadow-[0_32px_80px_-20px_rgba(0,0,0,0.75)]"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-gold-champagne/70 bg-burgundy-deep/85 text-cream transition-colors hover:bg-burgundy"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="h-full w-full object-cover"
                  style={{ filter: 'sepia(10%)' }}
                  onError={(e) => {
                    e.currentTarget.src = '/images/rush-poster.jpg';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep via-burgundy-deep/35 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <span className="rounded-full border border-gold-light/60 bg-gold-champagne/25 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-gold-light uppercase backdrop-blur-sm">
                    {selectedService.category}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-cream sm:text-3xl">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-ink/82 sm:text-[15px]">
                  {selectedService.fullDesc}
                </p>

                <div className="gold-divider my-5" />

                <p className="text-xs font-bold tracking-[0.18em] text-burgundy uppercase">
                  What&apos;s Included
                </p>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {selectedService.inclusions.map((inc) => (
                    <div
                      key={inc}
                      className="flex items-center gap-2 rounded-xl border border-gold-champagne/35 bg-ivory/80 px-3.5 py-2.5 text-xs font-semibold text-burgundy-deep"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const svc = selectedService;
                      setSelectedService(null);
                      openBookingFor({
                        themeId: svc.themeId,
                        category: svc.bookingCategory,
                        note: `Service Enquiry: ${svc.title}`,
                      });
                    }}
                    className="btn-luxury-primary"
                  >
                    <span>Book This Service</span>
                    <ArrowRight className="h-4 w-4 text-gold-light" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="rounded-full border border-gold-champagne/60 px-6 py-3 text-xs font-semibold tracking-wider text-burgundy uppercase transition-colors hover:bg-ivory"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
