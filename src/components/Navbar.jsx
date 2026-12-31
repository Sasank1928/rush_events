import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, CalendarHeart, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useEventTheme } from '../context/EventThemeContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { openBookingFor } = useEventTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 border-b border-gold-champagne/40 ${
        scrolled
          ? 'bg-burgundy-deep/95 shadow-[0_12px_34px_-12px_rgba(23,16,13,0.65)] backdrop-blur-md py-2.5'
          : 'bg-burgundy-deep/85 backdrop-blur-md py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo Lockup */}
        <Link
          to="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="RUSH Events Home"
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-gold-champagne shadow-[0_4px_14px_rgba(212,175,55,0.45)] transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12 bg-cream">
            <img
              src={SITE_CONFIG.logo}
              alt="RUSH Events"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-none">
            <span className="block font-display text-lg font-bold tracking-wide text-white sm:text-xl">
              RUSH <span className="font-script text-2xl font-normal text-gold-light">Events</span>
            </span>
            <span className="hidden text-[10px] font-medium tracking-[0.2em] text-white/80 uppercase sm:block">
              Smooth &amp; Lucid
            </span>
          </div>
        </Link>

        {/* Desktop Links — Crisp White Typography */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {SITE_CONFIG.navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `group relative px-3.5 py-2 text-[13px] font-semibold tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-gold-light' : 'text-white hover:text-gold-light'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute inset-x-3.5 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-gold-dark via-gold-champagne to-gold-light transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openBookingFor()}
            className="hidden items-center gap-2 rounded-full border-[1.5px] border-gold-light bg-gradient-to-r from-gold-dark via-gold-champagne to-gold-light px-5 py-2.5 text-xs font-bold tracking-wider text-ink uppercase shadow-[0_8px_22px_-8px_rgba(212,175,55,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(240,215,140,0.65)] sm:inline-flex"
          >
            <CalendarHeart className="h-3.5 w-3.5" />
            <span>Book Your Event</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-champagne/70 bg-burgundy/70 text-white transition-colors hover:bg-gold-champagne hover:text-ink lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-gold-champagne/35 bg-burgundy-deep/98 backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-5 py-5">
              {SITE_CONFIG.navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-gold-champagne/20 text-gold-light border border-gold-champagne/50'
                        : 'text-white hover:bg-burgundy/60 hover:text-gold-light'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-gold-light" />}
                    </>
                  )}
                </NavLink>
              ))}

              <div className="pt-3 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openBookingFor();
                  }}
                  className="btn-luxury-gold w-full"
                >
                  <CalendarHeart className="h-4 w-4" />
                  Book Your Event
                </button>
                <a
                  href={`tel:${SITE_CONFIG.phones[0]}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold-champagne/70 bg-burgundy/60 py-3 text-xs font-semibold tracking-wider text-white uppercase"
                >
                  <Phone className="h-3.5 w-3.5 text-gold-light" />
                  Call {SITE_CONFIG.phones[0]}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
