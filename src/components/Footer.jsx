import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Phone, Mail, Instagram, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { useEventTheme } from '../context/EventThemeContext';

export default function Footer() {
  const navigate = useNavigate();
  const { themes, selectTheme } = useEventTheme();
  const year = new Date().getFullYear();

  const jumpToTheme = (themeId) => {
    selectTheme(themeId);
    navigate('/events');
  };

  return (
    <footer
      className="relative overflow-hidden text-ivory"
      style={{
        background: 'linear-gradient(180deg, #2A050E 0%, #17100D 100%)',
      }}
    >
      <div className="gold-divider absolute inset-x-0 top-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3.5">
              <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-gold-champagne bg-cream shadow-[0_0_24px_rgba(212,175,55,0.35)]">
                <img
                  src={SITE_CONFIG.logo}
                  alt="RUSH Events Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-xl font-bold text-cream">
                  RUSH <span className="font-script text-2xl font-normal text-gold-light">Events</span>
                </p>
                <p className="text-[10px] font-medium tracking-[0.2em] text-gold-light/85 uppercase">
                  Smooth &amp; Lucid
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ivory/75 sm:text-[13px]">
              Transforming birthdays, weddings, engagements, private dinners, college fests, and
              corporate galas into unforgettable champagne-gold memories.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow RUSH Events on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-champagne/60 bg-burgundy-deep text-gold-light transition-colors hover:bg-gold-champagne hover:text-ink"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a
                href={buildWhatsAppUrl('Hello RUSH Events! I would love to plan an event.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with RUSH Events on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-champagne/60 bg-burgundy-deep text-gold-light transition-colors hover:bg-gold-champagne hover:text-ink"
              >
                <MessageCircle className="h-4.5 w-4.5" />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email RUSH Events"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-champagne/60 bg-burgundy-deep text-gold-light transition-colors hover:bg-gold-champagne hover:text-ink"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-display text-base font-semibold tracking-wide text-gold-light">
              Quick Links
            </h3>
            <div className="gold-divider my-3 w-12" />
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-ivory/80 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/booking" className="text-gold-light font-medium hover:underline">
                  Book Your Event
                </Link>
              </li>
            </ul>
          </div>

          {/* Event Categories */}
          <div>
            <h3 className="font-display text-base font-semibold tracking-wide text-gold-light">
              Event Categories
            </h3>
            <div className="gold-divider my-3 w-12" />
            <ul className="space-y-2.5 text-sm">
              {themes.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => jumpToTheme(t.id)}
                    className="text-left text-ivory/80 transition-colors hover:text-gold-light"
                  >
                    {t.bookingCategory}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-display text-base font-semibold tracking-wide text-gold-light">
              Contact Us
            </h3>
            <div className="gold-divider my-3 w-12" />
            <ul className="space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-champagne" />
                <div className="flex flex-col gap-0.5">
                  {SITE_CONFIG.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num}`}
                      className="transition-colors hover:text-gold-light"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold-champagne" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="truncate transition-colors hover:text-gold-light"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-gold-champagne" />
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-light"
                >
                  @{SITE_CONFIG.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Tagline & Copyright Bar */}
        <div className="mt-14 pt-7 border-t border-gold-champagne/25 text-center">
          <p className="font-display text-xs font-semibold tracking-[0.26em] text-gold-light uppercase sm:text-sm">
            {SITE_CONFIG.footerTagline}
          </p>
          <p className="mt-2 font-serif text-sm italic text-ivory/75">
            &ldquo;{SITE_CONFIG.finalTagline}&rdquo;
          </p>
          <p className="mt-4 text-[11px] text-ivory/55">
            &copy; {year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
