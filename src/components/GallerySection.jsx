import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Expand, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/galleryData';

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeFilter]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, filteredItems.length]);

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28 bg-ivory"
    >
      <div className="gold-divider absolute inset-x-0 top-0" />
      <div
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-champagne/60 bg-cream px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-burgundy uppercase">
            <Camera className="h-3.5 w-3.5 text-gold-dark" />
            <span>Curated Portfolio</span>
          </span>

          <h2 className="mt-4 font-display text-3xl font-semibold text-burgundy-deep sm:text-4xl lg:text-5xl">
            Event{' '}
            <span className="font-script text-4xl font-normal gold-text-gradient sm:text-5xl lg:text-6xl">
              Gallery
            </span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-base">
            Explore moments bathed in warm candlelight, lush floral arches, champagne balloons, and
            radiant celebration energy.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="mt-10 flex items-center justify-start gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={`shrink-0 rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                  isActive
                    ? 'poster-pill text-cream'
                    : 'border border-gold-champagne/45 bg-cream/90 text-burgundy-deep hover:border-burgundy/60 hover:bg-peach/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Gallery Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[220px] sm:auto-rows-[235px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden rounded-3xl border border-gold-champagne/40 bg-burgundy-deep text-left shadow-card focus:outline-none focus:ring-2 focus:ring-gold-champagne ${
                  activeFilter === 'All' ? item.span : ''
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  style={{ filter: 'sepia(10%) saturate(1.06)' }}
                  onError={(e) => {
                    e.currentTarget.src = '/images/rush-poster.jpg';
                  }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/90 via-burgundy-deep/20 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-95" />

                {/* Expand badge */}
                <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-gold-light/70 bg-burgundy-deep/65 text-gold-light opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>

                {/* Caption */}
                <div className="absolute inset-x-4 bottom-4">
                  <span className="inline-block rounded-full border border-gold-champagne/50 bg-burgundy-deep/60 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-gold-light uppercase backdrop-blur-sm">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-semibold leading-tight text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-ivory/80">{item.subtitle}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-gold-champagne/70 bg-burgundy-deep/90 text-cream transition-colors hover:bg-burgundy"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-gold-champagne/60 bg-burgundy-deep/80 text-gold-light transition-colors hover:bg-burgundy"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-gold-champagne/60 bg-burgundy-deep/80 text-gold-light transition-colors hover:bg-burgundy"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <motion.div
              key={currentItem.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-4xl overflow-hidden rounded-[2rem] border-2 border-gold-champagne bg-burgundy-deep shadow-[0_32px_90px_-15px_rgba(0,0,0,0.85)]"
            >
              <div className="max-h-[70vh] w-full overflow-hidden bg-ink">
                <img
                  src={currentItem.image}
                  alt={currentItem.title}
                  className="max-h-[70vh] w-full object-contain"
                  onError={(e) => {
                    e.currentTarget.src = '/images/rush-poster.jpg';
                  }}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gold-champagne/40 bg-burgundy-deep px-6 py-4">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-gold-light uppercase">
                    {currentItem.category}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-cream">
                    {currentItem.title}
                  </h3>
                  <p className="text-xs text-ivory/80">{currentItem.subtitle}</p>
                </div>
                <span className="rounded-full border border-gold-champagne/40 bg-cream/10 px-3.5 py-1 text-xs font-medium text-gold-light">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
