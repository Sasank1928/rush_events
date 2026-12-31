import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE_CONFIG } from '../data/siteConfig';

export default function LoadingScreen({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1150);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="rush-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, #650B20 0%, #3B0715 58%, #17100D 100%)',
          }}
        >
          {/* Ambient gold glow */}
          <div
            className="pointer-events-none absolute h-80 w-80 rounded-full opacity-30 blur-3xl"
            style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }}
          />

          {/* Medallion Logo */}
          <motion.div
            initial={{ scale: 0.84, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-6"
          >
            <div className="absolute -inset-3 rounded-full border border-gold-champagne/40 animate-ping" style={{ animationDuration: '2.4s' }} />
            <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-gold-champagne shadow-[0_0_40px_rgba(212,175,55,0.45)] sm:h-32 sm:w-32 bg-cream">
              <img
                src={SITE_CONFIG.logo}
                alt="RUSH Events Logo"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Script Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="font-script text-3xl text-gold-light sm:text-4xl"
          >
            Unforgettable Celebrations
          </motion.p>

          {/* Thin golden progress track */}
          <div className="mt-5 h-[2px] w-48 overflow-hidden rounded-full bg-gold-champagne/25">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full bg-gradient-to-r from-gold-dark via-gold-light to-gold-champagne"
            />
          </div>

          <p className="mt-4 text-[11px] font-medium tracking-[0.28em] text-ivory/75 uppercase">
            Plan • Celebrate • Create Memories
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
