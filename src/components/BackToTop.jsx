import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteConfig';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-center gap-3">
      <AnimatePresence>
        {visible && (
          <motion.button
            key="back-to-top"
            initial={{ opacity: 0, y: 14, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.85 }}
            transition={{ duration: 0.25 }}
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold-champagne bg-burgundy-deep/95 text-gold-light shadow-[0_12px_28px_-10px_rgba(59,7,21,0.65)] backdrop-blur-sm transition-transform hover:-translate-y-1 hover:bg-burgundy"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={buildWhatsAppUrl('Hello RUSH Events! I would like to enquire about planning an event.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with RUSH Events"
        className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-cream bg-gradient-to-br from-gold-dark via-gold-champagne to-gold-light text-ink shadow-[0_12px_30px_-8px_rgba(212,175,55,0.65)] transition-transform hover:-translate-y-1 hover:scale-105"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}
