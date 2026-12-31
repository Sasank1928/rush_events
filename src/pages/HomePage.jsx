import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Camera, Crown, HeartHandshake } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import WhyChooseSection from '../components/WhyChooseSection';
import { useEventTheme } from '../context/EventThemeContext';

const EXPLORE_CARDS = [
  {
    to: '/events',
    eyebrow: 'Dynamic Themes',
    title: 'Our Events',
    description: 'Switch between Birthdays, Weddings, Private Parties, College, School & Corporate atmospheres.',
    image: '/images/event-wedding.jpg',
    icon: Sparkles,
  },
  {
    to: '/services',
    eyebrow: '12 Offerings',
    title: 'Our Services',
    description: 'Complete planning, stage & floral styling, balloons, lighting, catering, photo & entertainment.',
    image: '/images/decor-stage.jpg',
    icon: Crown,
  },
  {
    to: '/gallery',
    eyebrow: 'Portfolio',
    title: 'Event Gallery',
    description: 'Browse curated celebration frames with category filters and an interactive lightbox.',
    image: '/images/hero-banner.jpg',
    icon: Camera,
  },
  {
    to: '/about',
    eyebrow: 'Our Story',
    title: 'About Us',
    description: 'Discover the craft, passion, and attention to detail behind RUSH Events.',
    image: '/images/about-craft.jpg',
    icon: HeartHandshake,
  },
];

export default function HomePage() {
  const { openBookingFor } = useEventTheme();

  return (
    <>
      <HeroSection />

      {/* Dedicated Explore Pages Strip */}
      <section className="poster-backdrop relative overflow-hidden py-20 sm:py-24">
        <div className="gold-divider absolute inset-x-0 top-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="poster-pill inline-flex items-center gap-2 rounded-full px-5 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Discover RUSH Events</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold text-burgundy-deep sm:text-4xl lg:text-5xl">
              Explore Every{' '}
              <span className="font-script text-4xl font-normal gold-text-gradient sm:text-5xl lg:text-6xl">
                Experience
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-base">
              Visit any dedicated page below to immerse yourself in our event themes, services,
              portfolio gallery, and studio story.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EXPLORE_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.to}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                >
                  <Link
                    to={card.to}
                    className="luxury-card group flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-champagne hover:shadow-[0_22px_48px_-18px_rgba(59,7,21,0.34)]"
                  >
                    <div className="relative h-44 overflow-hidden bg-burgundy-deep">
                      <img
                        src={card.image}
                        alt={card.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        style={{ filter: 'sepia(12%) saturate(1.06)' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/80 via-burgundy-deep/20 to-transparent" />
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-gold-champagne/60 bg-burgundy-deep/75 px-3 py-1 text-[10px] font-semibold tracking-wider text-gold-light uppercase backdrop-blur-sm">
                        <Icon className="h-3 w-3" />
                        {card.eyebrow}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-burgundy-deep group-hover:text-burgundy">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-ink/75 sm:text-[13px]">
                          {card.description}
                        </p>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-burgundy uppercase transition-all group-hover:gap-2.5">
                        Open Page <ArrowRight className="h-3.5 w-3.5 text-gold-dark" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <WhyChooseSection />

      {/* Elegant Booking Call-to-Action Banner */}
      <section className="poster-backdrop relative overflow-hidden py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="luxury-card rounded-[2rem] p-8 sm:p-12">
            <p className="font-script text-3xl gold-text-gradient sm:text-4xl">
              Ready to Celebrate?
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-burgundy-deep sm:text-4xl">
              Let&apos;s Plan Your Unforgettable Event
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink/78 sm:text-base">
              Share your event vision and preferred date—our planners will tailor the theme, decor,
              and hospitality down to every golden detail.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openBookingFor()}
                className="btn-luxury-primary"
              >
                <span>Book Your Event</span>
                <ArrowRight className="h-4 w-4 text-gold-light" />
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-gold-champagne/70 bg-ivory px-7 py-3.5 text-xs font-bold tracking-wider text-burgundy uppercase transition-colors hover:bg-peach/45"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
