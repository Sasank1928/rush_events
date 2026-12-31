import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDownRight, Sparkles, Cake, Heart, Music, GraduationCap, Briefcase, Flame } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useEventTheme } from '../context/EventThemeContext';
import AmbientAtmosphere from './AmbientAtmosphere';

const QUICK_ICON_MAP = {
  Cake,
  Heart,
  Flame,
  Music,
  GraduationCap,
  Briefcase,
};

export default function HeroSection() {
  const navigate = useNavigate();
  const { themes, activeTheme, selectTheme, openBookingFor } = useEventTheme();

  const jumpToTheme = (themeId) => {
    selectTheme(themeId);
    navigate('/events');
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 lg:pt-24"
    >
      {/* Full-bleed background photography with gentle warm tint */}
      <motion.div
        key={activeTheme.id}
        initial={{ scale: 1.07, opacity: 0.7 }}
        animate={{ scale: 1.0, opacity: 1 }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={activeTheme.image}
          alt={activeTheme.heading}
          className="h-full w-full object-cover object-center"
          style={{ filter: 'sepia(14%) saturate(1.08) contrast(1.03)' }}
          onError={(e) => {
            e.currentTarget.src = '/images/rush-poster.jpg';
          }}
        />
      </motion.div>

      {/* Burgundy & champagne-gold cinematic overlays inspired by the reference poster */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{
          background:
            'linear-gradient(108deg, rgba(23,16,13,0.9) 0%, rgba(59,7,21,0.78) 46%, rgba(101,11,32,0.48) 78%, rgba(23,16,13,0.68) 100%)',
        }}
      />
      {/* Top-right warm fairy glow matching poster */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F0D78C 0%, rgba(212,175,55,0.2) 45%, transparent 72%)' }}
      />
      {/* Bottom-left deep burgundy velvet glow */}
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 h-96 w-96 rounded-full opacity-55 blur-3xl"
        style={{ background: 'radial-gradient(circle, #650B20 0%, transparent 70%)' }}
      />

      {/* Subtle gold particle atmosphere */}
      <AmbientAtmosphere mode={activeTheme.atmosphere === 'confetti' ? 'confetti' : 'sparkles'} density={18} />

      {/* Content Grid */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-champagne/55 bg-burgundy-deep/65 px-4 py-1.5 backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold-light" />
              <span className="text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase">
                RUSH Events • Premier Celebration Studio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-semibold leading-[1.12] tracking-tight text-cream sm:text-5xl lg:text-[3.65rem]"
            >
              Where Every Celebration Becomes a{' '}
              <span className="block font-script text-5xl font-normal gold-text-shimmer sm:text-6xl lg:text-[4.4rem] leading-[1.18] pt-1">
                Beautiful Memory
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="mt-4 font-serif text-xl italic text-gold-light sm:text-2xl"
            >
              &ldquo;Your One-Stop Destination for Unforgettable Celebrations!&rdquo;
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ivory/88 sm:text-base lg:mx-0"
            >
              From birthdays and weddings to private parties and college celebrations, we transform
              your special moments into extraordinary experiences.
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <Link to="/events" className="btn-luxury-gold">
                <span>Explore Our Events</span>
                <ArrowDownRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => openBookingFor()}
                className="btn-luxury-outline"
              >
                <span>Plan Your Event</span>
              </button>
            </motion.div>

            {/* Poster Tagline Pill */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-medium tracking-[0.22em] text-ivory/75 uppercase lg:justify-start"
            >
              <span>Plan</span>
              <span className="h-1 w-1 rounded-full bg-gold-champagne" />
              <span>Celebrate</span>
              <span className="h-1 w-1 rounded-full bg-gold-champagne" />
              <span>Create Memories</span>
            </motion.div>
          </div>

          {/* Right Signature Crest Card (Poster homage) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative rounded-[2rem] border border-gold-champagne/45 bg-burgundy-deep/60 p-6 backdrop-blur-md shadow-[0_24px_60px_-18px_rgba(0,0,0,0.65)] sm:p-8 w-full max-w-md">
              {/* Decorative golden corner ticks */}
              <span className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t-2 border-l-2 border-gold-light/65 rounded-tl-md" />
              <span className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t-2 border-r-2 border-gold-light/65 rounded-tr-md" />
              <span className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-gold-light/65 rounded-bl-md" />
              <span className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-gold-light/65 rounded-br-md" />

              {/* Center Medallion Logo */}
              <div className="mx-auto mb-5 h-32 w-32 overflow-hidden rounded-full border-[3px] border-gold-champagne shadow-[0_0_38px_rgba(212,175,55,0.45)] sm:h-36 sm:w-36 bg-cream animate-float-slow">
                <img
                  src={SITE_CONFIG.logo}
                  alt="RUSH Events Official Medallion Logo"
                  className="h-full w-full object-cover"
                />
              </div>

              <p className="text-center font-serif text-sm italic text-ivory/90">
                Choose an atmosphere to transform the experience:
              </p>

              {/* Quick Theme Preview Buttons */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {themes.map((theme) => {
                  const Icon = QUICK_ICON_MAP[theme.iconName] || Sparkles;
                  const isActive = activeTheme.id === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => jumpToTheme(theme.id)}
                      className={`group flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 text-center transition-all duration-300 ${
                        isActive
                          ? 'border-gold-light bg-gold-champagne/25 text-cream shadow-[0_0_18px_rgba(212,175,55,0.38)]'
                          : 'border-gold-champagne/30 bg-ink/35 text-ivory/85 hover:border-gold-light/80 hover:bg-burgundy/65'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                          isActive
                            ? 'border-gold-light bg-gold-champagne text-ink'
                            : 'border-gold-champagne/45 bg-cream/10 text-gold-light group-hover:bg-gold-champagne/20'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="text-[11px] font-semibold tracking-wide leading-tight">
                        {theme.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="gold-divider my-5" />
              <p className="text-center text-[11px] font-medium tracking-[0.2em] text-gold-light/90 uppercase">
                Live Atmosphere: <span className="text-cream">{activeTheme.label}</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <Link
        to="/events"
        aria-label="Explore event themes page"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-gold-light/80 transition-opacity hover:opacity-100 md:flex"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase">Explore</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="h-5 w-[1.5px] bg-gradient-to-b from-gold-light to-transparent"
        />
      </Link>
    </section>
  );
}
