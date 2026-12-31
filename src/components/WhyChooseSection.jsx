import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Handshake, Heart, Smile } from 'lucide-react';
import AmbientAtmosphere from './AmbientAtmosphere';

const REASONS = [
  {
    title: 'Creative Themes',
    subtitle: 'Original concepts dressed in refined color harmony, bespoke florals, and atmospheric storytelling.',
    icon: Sparkles,
  },
  {
    title: 'Professional Planning',
    subtitle: 'Thoughtful schedules, transparent coordination, and trusted vendor partnerships at every step.',
    icon: Handshake,
  },
  {
    title: 'Seamless Execution',
    subtitle: 'Smooth behind-the-scenes orchestration so every guest experiences pure, stress-free joy.',
    icon: Heart,
  },
  {
    title: 'Memorable Experiences',
    subtitle: 'Emotional sparkle moments crafted to stay warmly etched in your hearts and photographs.',
    icon: Smile,
  },
];

export default function WhyChooseSection() {
  return (
    <section
      className="relative overflow-hidden py-20 sm:py-24"
      style={{
        background: 'linear-gradient(145deg, #3B0715 0%, #650B20 52%, #2B050F 100%)',
      }}
    >
      <div className="gold-divider absolute inset-x-0 top-0" />
      <div className="gold-divider absolute inset-x-0 bottom-0" />
      <AmbientAtmosphere mode="minimal-gold" density={12} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Poster-Inspired Framed Pill Title */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex w-full max-w-3xl items-center gap-4">
            <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-gold-champagne" />
            <span className="rounded-full border-2 border-gold-champagne bg-cream px-6 py-2 font-display text-xl font-bold text-burgundy-deep shadow-[0_10px_28px_rgba(0,0,0,0.35)] sm:px-8 sm:text-2xl">
              Why Choose RUSH Events?
            </span>
            <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-gold-champagne" />
          </div>

          <p className="mt-4 max-w-2xl font-serif text-lg italic text-white sm:text-xl">
            &ldquo;Let&apos;s make your next event extra special!&rdquo;
          </p>
        </motion.div>

        {/* 4 Poster Columns */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="group relative flex flex-col items-center rounded-3xl border border-gold-champagne/40 bg-cream/[0.06] px-6 py-8 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-light hover:bg-cream/[0.11] hover:shadow-[0_18px_40px_-14px_rgba(212,175,55,0.28)]"
              >
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold-champagne bg-gradient-to-br from-cream via-peach/60 to-ivory text-burgundy-deep shadow-[0_0_26px_rgba(212,175,55,0.32)] transition-transform duration-500 group-hover:scale-110">
                  <Icon className="h-9 w-9 stroke-[1.75]" />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {reason.title}
                </h3>
                <div className="gold-divider my-3 w-16" />
                <p className="text-xs leading-relaxed text-white sm:text-[13px]">
                  {reason.subtitle}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
