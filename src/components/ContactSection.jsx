import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  Instagram,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import AmbientAtmosphere from './AmbientAtmosphere';

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { ok, message, referenceId }

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    const nextErr = {};
    if (form.name.trim().length < 2) nextErr.name = 'Please enter your name.';
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) nextErr.phone = 'Enter a valid 10-digit mobile number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) nextErr.email = 'Enter a valid email address.';
    if (form.message.trim().length < 10) nextErr.message = 'Please enter at least 10 characters.';

    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        if (data?.errors) setErrors(data.errors);
        setStatus({
          ok: false,
          message:
            data?.message ||
            'Unable to send your message right now. Please call or WhatsApp us directly.',
        });
        return;
      }
      setStatus({ ok: true, message: data.message, referenceId: data.referenceId });
      setForm({ name: '', phone: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch {
      setStatus({
        ok: false,
        message:
          'Could not reach the server to deliver your message. Please contact us via phone, email, or WhatsApp.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28 text-cream"
      style={{
        background: 'linear-gradient(155deg, #2A050E 0%, #650B20 50%, #3B0715 100%)',
      }}
    >
      <div className="gold-divider absolute inset-x-0 top-0" />
      <AmbientAtmosphere mode="sparkles" density={14} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-champagne/60 bg-cream/10 px-5 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase backdrop-blur-sm">
            <Phone className="h-3.5 w-3.5" />
            <span>Connect With RUSH Events</span>
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-cream sm:text-4xl lg:text-5xl">
            Let&apos;s Craft Your{' '}
            <span className="font-script text-4xl font-normal gold-text-shimmer sm:text-5xl lg:text-6xl">
              Next Celebration
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ivory/82 sm:text-base">
            Reach out via phone, WhatsApp, email, or Instagram—or send us a quick message below and
            our planners will respond promptly.
          </p>
        </motion.div>

        {/* Contact Grid */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left Direct Info Column (Poster Homage Pills) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="space-y-5 lg:col-span-5"
          >
            {/* Phone Numbers */}
            <div className="rounded-3xl border border-gold-champagne/50 bg-burgundy-deep/75 p-6 backdrop-blur-md shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)]">
              <div className="flex items-center gap-3 text-gold-light">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-champagne/70 bg-gold-champagne/15">
                  <Phone className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">Call Us Anytime</p>
                  <p className="text-xs text-ivory/70">Direct planner lines</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {SITE_CONFIG.phones.map((num) => (
                  <a
                    key={num}
                    href={`tel:${num}`}
                    className="inline-flex items-center gap-2 rounded-full border border-gold-champagne/55 bg-cream/10 px-4 py-2 text-sm font-semibold tracking-wide text-cream transition-all hover:border-gold-light hover:bg-gold-champagne hover:text-ink"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{num}</span>
                  </a>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {SITE_CONFIG.phones.slice(0, 2).map((num) => (
                  <a
                    key={`wa-${num}`}
                    href={`https://wa.me/91${num}?text=${encodeURIComponent(
                      'Hello RUSH Events! I would like to enquire about event planning.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gold-light/70 bg-gradient-to-r from-gold-dark via-gold-champagne to-gold-light px-4 py-2 text-xs font-bold tracking-wider text-ink uppercase transition-transform hover:-translate-y-0.5"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp {num}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Email & Instagram Pills matching the Poster */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="group flex items-center gap-4 rounded-3xl border border-gold-champagne/50 bg-burgundy-deep/75 p-5 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-gold-light"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-champagne bg-gold-champagne/15 text-gold-light transition-colors group-hover:bg-gold-champagne group-hover:text-ink">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-light uppercase">
                    Email Us
                  </p>
                  <p className="truncate text-sm font-semibold text-cream sm:text-base">
                    {SITE_CONFIG.email}
                  </p>
                </div>
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-3xl border-2 border-gold-champagne bg-burgundy-deep/85 p-5 backdrop-blur-md shadow-[0_0_24px_rgba(212,175,55,0.2)] transition-all hover:-translate-y-1 hover:shadow-[0_0_32px_rgba(212,175,55,0.38)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-light bg-cream/10 text-gold-light transition-colors group-hover:bg-gold-champagne group-hover:text-ink">
                  <Instagram className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-serif text-sm italic text-ivory/85">Follow us on Instagram</p>
                  <p className="text-lg font-bold tracking-wide text-cream">
                    @{SITE_CONFIG.instagramHandle}
                  </p>
                </div>
              </a>
            </div>

            {/* Studio Location & Hours */}
            <div className="rounded-3xl border border-gold-champagne/40 bg-burgundy-deep/60 p-5 backdrop-blur-md">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" />
                <div>
                  <p className="text-sm font-semibold text-cream">{SITE_CONFIG.address.line1}</p>
                  <p className="text-xs text-ivory/80">{SITE_CONFIG.address.line2}</p>
                  <p className="text-xs text-ivory/80">{SITE_CONFIG.address.cityState}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-gold-light">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{SITE_CONFIG.address.hours}</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form + Embedded Map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            <div className="rounded-[2rem] border border-gold-champagne/55 bg-cream p-6 text-ink shadow-luxury sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-burgundy-deep">
                Send a Quick Message
              </h3>
              <p className="mt-1 text-xs text-ink/70 sm:text-sm">
                Questions about packages, dates, or custom ideas? Write to us directly.
              </p>

              {status && (
                <div
                  role="alert"
                  className={`mt-4 flex items-start gap-2.5 rounded-2xl border p-3.5 text-xs ${
                    status.ok
                      ? 'border-gold-champagne bg-ivory text-burgundy-deep'
                      : 'border-burgundy/60 bg-burgundy/10 text-burgundy-deep'
                  }`}
                >
                  {status.ok ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-burgundy" />
                  )}
                  <div>
                    <p className="font-semibold">
                      {status.ok ? `Message Sent (${status.referenceId})` : 'Message Not Sent'}
                    </p>
                    <p className="mt-0.5 leading-relaxed">{status.message}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-burgundy-deep">
                      Your Name <span className="text-burgundy">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder="Full name"
                      className="luxury-input"
                    />
                    {errors.name && <p className="mt-1 text-[11px] text-burgundy">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-burgundy-deep">
                      Mobile Number <span className="text-burgundy">*</span>
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder="10-digit number"
                      className="luxury-input"
                    />
                    {errors.phone && <p className="mt-1 text-[11px] text-burgundy">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-burgundy-deep">
                      Email Address <span className="text-burgundy">*</span>
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      placeholder="you@example.com"
                      className="luxury-input"
                    />
                    {errors.email && <p className="mt-1 text-[11px] text-burgundy">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-burgundy-deep">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => update('subject', e.target.value)}
                      placeholder="e.g., Wedding Decor Consultation"
                      className="luxury-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-burgundy-deep">
                    Message <span className="text-burgundy">*</span>
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Tell us about your event date, idea, or question..."
                    className="luxury-input resize-none"
                  />
                  {errors.message && <p className="mt-1 text-[11px] text-burgundy">{errors.message}</p>}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-luxury-primary disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-gold-light" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 text-gold-light" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                  <a
                    href={buildWhatsAppUrl('Hello RUSH Events! I would like to discuss my upcoming celebration.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-burgundy uppercase underline decoration-gold-champagne underline-offset-4 hover:text-gold-dark"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </form>
            </div>

            {/* Configurable Map Card */}
            <div className="overflow-hidden rounded-[2rem] border border-gold-champagne/55 bg-burgundy-deep/65 shadow-card">
              <iframe
                title="RUSH Events Service Location Map"
                src={SITE_CONFIG.address.mapEmbedUrl}
                className="h-56 w-full border-0"
                style={{ filter: 'sepia(22%) contrast(1.02) saturate(0.9)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
