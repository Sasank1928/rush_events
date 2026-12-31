import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cake,
  Heart,
  Flame,
  Music,
  GraduationCap,
  Briefcase,
  Sparkles,
  Users,
  ArrowRight,
  CheckCircle2,
  Palette,
} from 'lucide-react';
import { useEventTheme } from '../context/EventThemeContext';
import AmbientAtmosphere from './AmbientAtmosphere';

const ICON_MAP = {
  Cake,
  Heart,
  Flame,
  Music,
  GraduationCap,
  Briefcase,
};

export default function EventThemeStudio() {
  const { themes, activeTheme, selectTheme, openBookingFor } = useEventTheme();
  const isDark = activeTheme.isDarkSurface;
  const palette = activeTheme.palette;

  return (
    <section
      id="events"
      className="event-theme-surface relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{
        background: palette.canvas,
        color: palette.text,
      }}
    >
      {/* Dynamic event-specific atmospheric particle / balloon / spotlight / candle layer */}
      <AmbientAtmosphere mode={activeTheme.atmosphere} density={20} />

      {/* Decorative top & bottom champagne gold separators */}
      <div className="gold-divider absolute inset-x-0 top-0" />
      <div className="gold-divider absolute inset-x-0 bottom-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span
            className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors duration-500"
            style={{
              backgroundColor: palette.chipBg,
              borderColor: palette.border,
              color: palette.chipText,
            }}
          >
            <Palette className="h-3.5 w-3.5" />
            <span>Dynamic Celebration Studio</span>
          </span>

          <h2
            className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl transition-colors duration-500"
            style={{ color: isDark ? '#FFF3DF' : '#3B0715' }}
          >
            Experience Every{' '}
            <span className="font-script text-4xl font-normal sm:text-5xl lg:text-6xl gold-text-gradient">
              Celebration
            </span>
          </h2>

          <p
            className="mt-3 text-sm leading-relaxed sm:text-base transition-colors duration-500"
            style={{ color: palette.muted }}
          >
            Select an event category below and watch the entire atmosphere—palette, lighting,
            animations, photography, services, and booking options—transform instantly while staying
            rooted in RUSH Events luxury.
          </p>
        </motion.div>

        {/* Poster-Inspired Medallion Theme Switcher Ribbon */}
        <div className="mt-10 flex items-center justify-start gap-3 overflow-x-auto pb-3 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0">
          {themes.map((theme) => {
            const Icon = ICON_MAP[theme.iconName] || Sparkles;
            const selected = theme.id === activeTheme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => selectTheme(theme.id)}
                className="group relative flex shrink-0 flex-col items-center gap-2 rounded-2xl px-4 py-3 transition-all duration-300 focus:outline-none sm:min-w-[126px]"
                aria-pressed={selected}
              >
                {selected && (
                  <motion.span
                    layoutId="activeEventPill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-2xl border-2 border-gold-champagne"
                    style={{
                      background: isDark
                        ? 'rgba(212, 175, 55, 0.16)'
                        : 'rgba(101, 11, 32, 0.08)',
                      boxShadow: `0 12px 28px -12px ${palette.glow}`,
                    }}
                  />
                )}
                <span
                  className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 transition-all duration-300 group-hover:scale-105"
                  style={{
                    borderColor: selected ? '#D4AF37' : palette.border,
                    background: selected
                      ? 'linear-gradient(135deg, #3B0715 0%, #650B20 60%, #4F0919 100%)'
                      : isDark
                        ? 'rgba(255, 243, 223, 0.08)'
                        : 'linear-gradient(135deg, #FFF9F0 0%, #F5D5C1 100%)',
                    color: selected ? '#F0D78C' : isDark ? '#F0D78C' : '#650B20',
                    boxShadow: selected
                      ? '0 0 22px rgba(212, 175, 55, 0.45)'
                      : '0 6px 18px -8px rgba(59, 7, 21, 0.2)',
                  }}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <span
                  className="relative z-10 text-xs font-semibold tracking-wide transition-colors duration-300"
                  style={{
                    color: selected
                      ? isDark
                        ? '#F0D78C'
                        : '#3B0715'
                      : palette.muted,
                  }}
                >
                  {theme.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Atmospheric Showcase Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTheme.id}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.985 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 space-y-8"
          >
            {/* Hero Visual Banner for Active Theme */}
            <div
              className="relative overflow-hidden rounded-[2rem] border shadow-luxury"
              style={{ borderColor: palette.border }}
            >
              <div className="grid lg:grid-cols-12">
                {/* Photography Column */}
                <div className="relative min-h-[280px] sm:min-h-[360px] lg:col-span-6 lg:min-h-[430px] overflow-hidden">
                  <img
                    src={activeTheme.image}
                    alt={activeTheme.heading}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    style={{ filter: 'sepia(10%) saturate(1.06)' }}
                    onError={(e) => {
                      e.currentTarget.src = '/images/rush-poster.jpg';
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: palette.heroOverlay }}
                  />
                  {/* Live Atmosphere Badge */}
                  <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-gold-champagne/65 bg-burgundy-deep/80 px-3.5 py-1.5 backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-gold-light animate-pulse" />
                    <span className="text-[11px] font-semibold tracking-wider text-cream uppercase">
                      {activeTheme.badge}
                    </span>
                  </div>
                  {/* Secondary mini gallery previews */}
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <p className="max-w-xs text-xs leading-relaxed text-ivory/92 backdrop-blur-sm rounded-xl bg-ink/45 px-3.5 py-2 border border-gold-champagne/30">
                      {activeTheme.atmosphereNote}
                    </p>
                    <div className="hidden sm:flex items-center gap-2">
                      {activeTheme.secondaryImages.map((imgUrl, idx) => (
                        <div
                          key={imgUrl}
                          className="h-14 w-16 overflow-hidden rounded-xl border border-gold-champagne/60 shadow-lg"
                        >
                          <img
                            src={imgUrl}
                            alt={`${activeTheme.label} preview ${idx + 1}`}
                            className="h-full w-full object-cover"
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.src = activeTheme.image;
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Theme Story Column */}
                <div
                  className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6 lg:p-12"
                  style={{ background: palette.panelBg, backdropFilter: 'blur(14px)' }}
                >
                  <p
                    className="font-script text-3xl sm:text-4xl"
                    style={{ color: isDark ? '#F0D78C' : '#B76E79' }}
                  >
                    {activeTheme.scriptLead}
                  </p>
                  <h3
                    className="mt-1 font-display text-3xl font-semibold leading-tight sm:text-4xl"
                    style={{ color: isDark ? '#FFF3DF' : '#3B0715' }}
                  >
                    {activeTheme.heading}
                  </h3>
                  <p
                    className="mt-2 font-serif text-lg italic"
                    style={{ color: isDark ? '#E8D2B5' : '#650B20' }}
                  >
                    {activeTheme.subtitle}
                  </p>

                  <div className="gold-divider my-5" />

                  <p
                    className="text-sm leading-relaxed sm:text-[15px]"
                    style={{ color: palette.muted }}
                  >
                    {activeTheme.description}
                  </p>

                  {/* Signature Decor Features */}
                  <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {activeTheme.decorFeatures.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold"
                        style={{
                          borderColor: palette.border,
                          backgroundColor: isDark
                            ? 'rgba(255, 243, 223, 0.06)'
                            : 'rgba(255, 255, 255, 0.65)',
                          color: isDark ? '#FFF3DF' : '#3B0715',
                        }}
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-champagne" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Theme Booking Action */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        openBookingFor({
                          themeId: activeTheme.id,
                          category: activeTheme.bookingCategory,
                          subcategory: activeTheme.bookingSubcategories[0],
                        })
                      }
                      className={isDark ? 'btn-luxury-gold' : 'btn-luxury-primary'}
                    >
                      <span>Plan Your {activeTheme.label} Event</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <Link
                      to="/gallery"
                      className="inline-flex items-center gap-1.5 rounded-full border px-5 py-3 text-xs font-semibold tracking-wider uppercase transition-colors hover:border-gold-champagne"
                      style={{
                        borderColor: palette.border,
                        color: isDark ? '#F0D78C' : '#650B20',
                      }}
                    >
                      View Photos
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Event-Specific Subcategory Cards */}
            <div>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p
                    className="text-[11px] font-semibold tracking-[0.22em] uppercase"
                    style={{ color: isDark ? '#F0D78C' : '#650B20' }}
                  >
                    Tailored Experiences
                  </p>
                  <h4
                    className="mt-1 font-display text-2xl font-semibold sm:text-3xl"
                    style={{ color: isDark ? '#FFF3DF' : '#3B0715' }}
                  >
                    {activeTheme.shortLabel} We Craft
                  </h4>
                </div>
                <span
                  className="rounded-full border px-3.5 py-1 text-xs font-medium"
                  style={{
                    borderColor: palette.border,
                    color: palette.muted,
                    backgroundColor: isDark ? 'rgba(255,243,223,0.05)' : 'rgba(255,255,255,0.6)',
                  }}
                >
                  {activeTheme.highlights.length} Signature Formats
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {activeTheme.highlights.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="group flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1.5"
                    style={{
                      background: palette.panelBg,
                      borderColor: palette.border,
                      boxShadow: `0 16px 34px -20px ${palette.glow}`,
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="rounded-full px-3 py-1 text-[10px] font-bold tracking-wider uppercase"
                          style={{
                            backgroundColor: palette.chipBg,
                            color: palette.chipText,
                          }}
                        >
                          {item.tag}
                        </span>
                        <span
                          className="inline-flex items-center gap-1 text-[11px] font-medium"
                          style={{ color: palette.muted }}
                        >
                          <Users className="h-3.5 w-3.5 text-gold-champagne" />
                          {item.guests}
                        </span>
                      </div>

                      <h5
                        className="mt-4 font-display text-xl font-semibold transition-colors"
                        style={{ color: isDark ? '#FFF3DF' : '#3B0715' }}
                      >
                        {item.title}
                      </h5>

                      <p
                        className="mt-2.5 text-sm leading-relaxed"
                        style={{ color: palette.muted }}
                      >
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const matchedSub =
                          activeTheme.bookingSubcategories.find((sub) =>
                            item.title.toLowerCase().includes(sub.toLowerCase().split(' ')[0])
                          ) || activeTheme.bookingSubcategories[0];
                        openBookingFor({
                          themeId: activeTheme.id,
                          category: activeTheme.bookingCategory,
                          subcategory: matchedSub,
                          note: `Interested in: ${item.title}`,
                        });
                      }}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase transition-transform duration-300 group-hover:translate-x-1"
                      style={{ color: isDark ? '#F0D78C' : '#650B20' }}
                    >
                      <span>Book This Experience</span>
                      <ArrowRight className="h-3.5 w-3.5 text-gold-champagne" />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
