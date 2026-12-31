import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Handshake, Heart, Smile, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useEventTheme } from '../context/EventThemeContext';

const PILLARS = [
  {
    title: 'Creative Themes',
    description: 'Bespoke palettes, floral artistry, and concept staging crafted around your story.',
    icon: Sparkles,
  },
  {
    title: 'Professional Planning',
    description: 'Structured timelines, curated vendors, and calm precision behind every milestone.',
    icon: Handshake,
  },
  {
    title: 'Seamless Execution',
    description: 'Dedicated on-site coordinators keeping every cue, arrival, and reveal effortless.',
    icon: Heart,
  },
  {
    title: 'Memorable Experiences',
    description: 'Warm hospitality and cinematic moments guests smile about for years to come.',
    icon: Smile,
  },
];

export default function AboutSection() {
  const { openBookingFor } = useEventTheme();

  return (
    <section id="about" className="poster-backdrop relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="gold-divider absolute inset-x-0 top-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Layered Photography */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Decorative offset gold border frame */}
              <div className="absolute -top-4 -left-4 h-full w-full rounded-[2rem] border border-gold-champagne/55 hidden sm:block" />

              {/* Main editorial image */}
              <div className="relative overflow-hidden rounded-[2rem] border-2 border-gold-champagne shadow-luxury bg-burgundy-deep">
                <img
                  src="/images/about-craft.jpg"
                  alt="RUSH Events celebration styling"
                  loading="lazy"
                  className="h-[380px] w-full object-cover sm:h-[460px]"
                  style={{ filter: 'sepia(12%) saturate(1.06)' }}
                  onError={(e) => {
                    e.currentTarget.src = '/images/rush-poster.jpg';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/65 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
                  <div className="rounded-2xl border border-gold-champagne/50 bg-burgundy-deep/80 px-4 py-2.5 backdrop-blur-md">
                    <p className="font-script text-2xl text-gold-light leading-none">RUSH Events</p>
                    <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-ivory/85 uppercase">
                      Where Events Go Smooth &amp; Lucid
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Reference Poster Card */}
              <motion.div
                initial={{ opacity: 0, y: 24, rotate: -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 2 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="absolute -bottom-8 -right-3 hidden w-36 overflow-hidden rounded-2xl border-2 border-gold-champagne bg-cream shadow-[0_20px_40px_-14px_rgba(59,7,21,0.5)] sm:block md:w-44"
              >
                <img
                  src={SITE_CONFIG.poster}
                  alt="RUSH Events Official Poster"
                  className="h-auto w-full object-cover"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Story & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <span className="poster-pill inline-flex items-center gap-2 rounded-full px-5 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>About RUSH Events</span>
            </span>

            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-burgundy-deep sm:text-4xl lg:text-[2.75rem]">
              Creating Memories,{' '}
              <span className="block font-script text-4xl font-normal gold-text-gradient sm:text-5xl pt-1">
                One Celebration at a Time
              </span>
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-ink/80 sm:text-base">
              RUSH Events is dedicated to transforming your special occasions into unforgettable
              experiences. We believe every celebration deserves creativity, careful planning,
              professional execution, and attention to detail.
            </p>

            <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-[15px]">
              Whether you are hosting an intimate candlelit dinner, a joyful first birthday, a
              breathtaking royal wedding, an energetic campus festival, or an executive corporate
              gala—our team brings warmth, discipline, and signature elegance to every square foot.
            </p>

            {/* 4 Highlights Grid */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="luxury-card group flex items-start gap-3.5 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-gold-champagne"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-champagne bg-gradient-to-br from-burgundy to-burgundy-deep text-gold-light shadow-gold transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-burgundy-deep">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink/72">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openBookingFor()}
                className="btn-luxury-primary"
              >
                <span>Start Planning With Us</span>
                <ArrowRight className="h-4 w-4 text-gold-light" />
              </button>
              <Link
                to="/contact"
                className="text-xs font-bold tracking-[0.18em] text-burgundy uppercase underline decoration-gold-champagne underline-offset-4 transition-colors hover:text-gold-dark"
              >
                Speak With Our Team
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
