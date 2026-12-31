import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarHeart,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { useEventTheme } from '../context/EventThemeContext';
import { buildBookingWhatsAppMessage, buildWhatsAppUrl } from '../data/siteConfig';

const BUDGET_OPTIONS = [
  'Under ₹25,000',
  '₹25,000 – ₹75,000',
  '₹75,000 – ₹2,00,000',
  '₹2,00,000 – ₹5,00,000',
  '₹5,00,000 – ₹10,00,000',
  '₹10,00,000+ (Luxury Grand)',
  'Flexible / Need Consultation',
];

function getTodayDateString() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function BookingSection() {
  const { themes, activeTheme, selectTheme, bookingPrefill } = useEventTheme();

  const [form, setForm] = useState({
    customerName: '',
    mobileNumber: '',
    email: '',
    eventCategory: activeTheme.bookingCategory,
    eventSubcategory: activeTheme.bookingSubcategories[0],
    eventDate: '',
    eventLocation: '',
    guestCount: '',
    budget: '',
    decorationPreferences: '',
    additionalRequirements: '',
  });
  const [extraValues, setExtraValues] = useState({});
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null); // { ok, referenceId, message, emailSent, submittedData }

  const selectedTheme = useMemo(
    () => themes.find((t) => t.bookingCategory === form.eventCategory) || activeTheme,
    [themes, form.eventCategory, activeTheme]
  );

  // Sync booking form when user clicks "Book This Experience" / "Plan Your Event" from any card
  useEffect(() => {
    if (!bookingPrefill || bookingPrefill.nonce === 0) return;
    const matchedTheme = themes.find((t) => t.bookingCategory === bookingPrefill.category);
    const validSub =
      matchedTheme && matchedTheme.bookingSubcategories.includes(bookingPrefill.subcategory)
        ? bookingPrefill.subcategory
        : matchedTheme?.bookingSubcategories[0] || '';

    setForm((prev) => ({
      ...prev,
      eventCategory: bookingPrefill.category || prev.eventCategory,
      eventSubcategory: validSub || prev.eventSubcategory,
      additionalRequirements: bookingPrefill.note
        ? prev.additionalRequirements
          ? `${bookingPrefill.note}\n${prev.additionalRequirements}`
          : bookingPrefill.note
        : prev.additionalRequirements,
    }));
    setExtraValues({});
    setSubmitResult(null);
    setErrors({});
  }, [bookingPrefill, themes]);

  const handleCategoryChange = (newCategory) => {
    const targetTheme = themes.find((t) => t.bookingCategory === newCategory);
    if (targetTheme) {
      selectTheme(targetTheme.id);
    }
    setForm((prev) => ({
      ...prev,
      eventCategory: newCategory,
      eventSubcategory: targetTheme ? targetTheme.bookingSubcategories[0] : '',
    }));
    setExtraValues({});
    setErrors((prev) => ({ ...prev, eventCategory: undefined, eventSubcategory: undefined }));
  };

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateClient = () => {
    const next = {};
    if (form.customerName.trim().length < 2) {
      next.customerName = 'Please enter your full name.';
    }
    const digits = form.mobileNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.eventCategory) next.eventCategory = 'Please choose an event category.';
    if (!form.eventSubcategory) next.eventSubcategory = 'Please choose an event subcategory.';
    if (!form.eventDate) {
      next.eventDate = 'Please select your preferred event date.';
    } else if (form.eventDate < getTodayDateString()) {
      next.eventDate = 'Please select today or an upcoming date.';
    }
    if (form.eventLocation.trim().length < 2) {
      next.eventLocation = 'Please enter the venue or city/location.';
    }
    if (!form.guestCount || Number(form.guestCount) < 1) {
      next.guestCount = 'Please enter the expected number of guests.';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitResult(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    const payload = {
      ...form,
      themeSpecificDetails: extraValues,
    };

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok || !data?.success) {
        if (data?.errors) {
          setErrors(data.errors);
        }
        setSubmitResult({
          ok: false,
          message:
            data?.message ||
            'Unable to submit your booking enquiry to the server right now. Please try again or send your details directly on WhatsApp.',
          submittedData: payload,
        });
        return;
      }

      setSubmitResult({
        ok: true,
        referenceId: data.referenceId,
        emailSent: data.emailSent,
        message: data.message,
        submittedData: payload,
      });
      setErrors({});
    } catch {
      // Honest failure reporting — never fake a booking confirmation!
      setSubmitResult({
        ok: false,
        message:
          'Could not connect to the booking server. Your booking has NOT been recorded yet. Please ensure the backend server is running, or send your enquiry directly on WhatsApp below.',
        submittedData: payload,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm({
      customerName: '',
      mobileNumber: '',
      email: '',
      eventCategory: activeTheme.bookingCategory,
      eventSubcategory: activeTheme.bookingSubcategories[0],
      eventDate: '',
      eventLocation: '',
      guestCount: '',
      budget: '',
      decorationPreferences: '',
      additionalRequirements: '',
    });
    setExtraValues({});
    setErrors({});
    setSubmitResult(null);
  };

  const whatsappFallbackUrl = buildWhatsAppUrl(
    buildBookingWhatsAppMessage(submitResult?.submittedData || { ...form, themeSpecificDetails: extraValues }, submitResult?.referenceId)
  );

  return (
    <section
      id="booking"
      className="poster-backdrop relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div className="gold-divider absolute inset-x-0 top-0" />
      <div
        className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #B76E79 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="poster-pill inline-flex items-center gap-2 rounded-full px-5 py-1.5 text-[11px] font-semibold tracking-[0.22em] text-gold-light uppercase">
            <CalendarHeart className="h-3.5 w-3.5" />
            <span>Reserve Your Celebration</span>
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold text-burgundy-deep sm:text-4xl lg:text-5xl">
            Book Your{' '}
            <span className="font-script text-4xl font-normal gold-text-gradient sm:text-5xl lg:text-6xl">
              Dream Event
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-base">
            Share your celebration vision below. Selecting a category automatically updates
            subcategories and tailored planning fields to match your occasion.
          </p>
        </motion.div>

        {/* Booking Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65 }}
          className="luxury-card mt-12 overflow-hidden rounded-[2rem]"
        >
          {/* Active Theme Ribbon inside Booking Form */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 text-cream sm:px-9"
            style={{
              background: 'linear-gradient(125deg, #3B0715 0%, #650B20 60%, #4F0919 100%)',
              borderBottom: '1.5px solid #D4AF37',
            }}
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-gold-light" />
              <span className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-light">
                Active Enquiry Form:
              </span>
              <span className="font-serif text-lg italic text-cream">{selectedTheme.heading}</span>
            </div>
            <span className="rounded-full border border-gold-champagne/50 bg-cream/10 px-3 py-1 text-[10px] font-semibold tracking-wider text-gold-light uppercase">
              {selectedTheme.bookingSubcategories.length} Subcategories
            </span>
          </div>

          <div className="p-6 sm:p-9 lg:p-11">
            {/* Success Confirmation View */}
            <AnimatePresence mode="wait">
              {submitResult?.ok ? (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-8 text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-champagne bg-burgundy text-gold-light shadow-gold">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-semibold text-burgundy-deep">
                    Enquiry Received!
                  </h3>
                  <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink/78">
                    {submitResult.message}
                  </p>

                  <div className="mx-auto mt-6 max-w-md rounded-2xl border border-gold-champagne/55 bg-cream p-5 text-left shadow-card">
                    <div className="flex items-center justify-between border-b border-gold-champagne/30 pb-3">
                      <span className="text-[11px] font-semibold tracking-[0.2em] text-burgundy uppercase">
                        Reference ID
                      </span>
                      <span className="font-mono text-sm font-bold text-burgundy-deep">
                        {submitResult.referenceId}
                      </span>
                    </div>
                    <dl className="mt-3 space-y-1.5 text-xs text-ink/80">
                      <div className="flex justify-between gap-2">
                        <dt className="text-ink/60">Name</dt>
                        <dd className="font-semibold text-right">{submitResult.submittedData.customerName}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-ink/60">Event</dt>
                        <dd className="font-semibold text-right">
                          {submitResult.submittedData.eventCategory} — {submitResult.submittedData.eventSubcategory}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-ink/60">Preferred Date</dt>
                        <dd className="font-semibold text-right">{submitResult.submittedData.eventDate}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-ink/60">Guests &amp; Location</dt>
                        <dd className="font-semibold text-right">
                          {submitResult.submittedData.guestCount} • {submitResult.submittedData.eventLocation}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappFallbackUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-luxury-gold"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Details on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-2 rounded-full border border-gold-champagne/60 bg-ivory px-6 py-3.5 text-xs font-semibold tracking-wider text-burgundy uppercase transition-colors hover:bg-peach/40"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Submit Another Enquiry</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  {/* Honest Error Banner (only when submission genuinely failed) */}
                  {submitResult && !submitResult.ok && (
                    <div
                      role="alert"
                      className="rounded-2xl border border-burgundy/60 bg-burgundy/10 p-4 text-sm text-burgundy-deep"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" />
                        <div className="flex-1">
                          <p className="font-semibold">Booking Submission Failed</p>
                          <p className="mt-1 text-xs leading-relaxed text-ink/85">
                            {submitResult.message}
                          </p>
                          <a
                            href={whatsappFallbackUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-2 rounded-full bg-burgundy px-4 py-2 text-[11px] font-semibold tracking-wider text-cream uppercase transition-colors hover:bg-burgundy-deep"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-gold-light" />
                            <span>Send These Details via WhatsApp Instead</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Row 1: Customer Details */}
                  <div className="grid gap-5 sm:grid-cols-3">
                    <FieldWrapper label="Customer Name" required error={errors.customerName}>
                      <input
                        type="text"
                        value={form.customerName}
                        onChange={(e) => handleFieldChange('customerName', e.target.value)}
                        placeholder="Your full name"
                        className="luxury-input"
                        autoComplete="name"
                      />
                    </FieldWrapper>

                    <FieldWrapper label="Mobile Number" required error={errors.mobileNumber}>
                      <input
                        type="tel"
                        value={form.mobileNumber}
                        onChange={(e) => handleFieldChange('mobileNumber', e.target.value)}
                        placeholder="10-digit mobile number"
                        className="luxury-input"
                        autoComplete="tel"
                      />
                    </FieldWrapper>

                    <FieldWrapper label="Email Address" required error={errors.email}>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="you@example.com"
                        className="luxury-input"
                        autoComplete="email"
                      />
                    </FieldWrapper>
                  </div>

                  {/* Row 2: Event Category & Auto-Updating Subcategory */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FieldWrapper label="Event Category" required error={errors.eventCategory}>
                      <select
                        value={form.eventCategory}
                        onChange={(e) => handleCategoryChange(e.target.value)}
                        className="luxury-input"
                      >
                        {themes.map((t) => (
                          <option key={t.id} value={t.bookingCategory}>
                            {t.bookingCategory}
                          </option>
                        ))}
                      </select>
                    </FieldWrapper>

                    <FieldWrapper label="Event Subcategory" required error={errors.eventSubcategory}>
                      <select
                        value={form.eventSubcategory}
                        onChange={(e) => handleFieldChange('eventSubcategory', e.target.value)}
                        className="luxury-input"
                      >
                        {selectedTheme.bookingSubcategories.map((sub) => (
                          <option key={sub} value={sub}>
                            {sub}
                          </option>
                        ))}
                      </select>
                    </FieldWrapper>
                  </div>

                  {/* Dynamic Theme-Specific Extra Fields */}
                  {selectedTheme.extraFormFields?.length > 0 && (
                    <div className="rounded-2xl border border-gold-champagne/45 bg-peach/25 p-4 sm:p-5">
                      <p className="mb-3 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] text-burgundy uppercase">
                        <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
                        <span>{selectedTheme.label}-Specific Details (Optional)</span>
                      </p>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {selectedTheme.extraFormFields.map((field) => (
                          <FieldWrapper key={field.key} label={field.label}>
                            <input
                              type="text"
                              value={extraValues[field.key] || ''}
                              onChange={(e) =>
                                setExtraValues((prev) => ({
                                  ...prev,
                                  [field.key]: e.target.value,
                                }))
                              }
                              placeholder={field.placeholder}
                              className="luxury-input"
                            />
                          </FieldWrapper>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Row 3: Date, Location, Guests, Budget */}
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    <FieldWrapper label="Preferred Event Date" required error={errors.eventDate}>
                      <input
                        type="date"
                        min={getTodayDateString()}
                        value={form.eventDate}
                        onChange={(e) => handleFieldChange('eventDate', e.target.value)}
                        className="luxury-input"
                      />
                    </FieldWrapper>

                    <FieldWrapper label="Event Location" required error={errors.eventLocation}>
                      <input
                        type="text"
                        value={form.eventLocation}
                        onChange={(e) => handleFieldChange('eventLocation', e.target.value)}
                        placeholder="Venue or area"
                        className="luxury-input"
                      />
                    </FieldWrapper>

                    <FieldWrapper label="Expected Guests" required error={errors.guestCount}>
                      <input
                        type="number"
                        min="1"
                        value={form.guestCount}
                        onChange={(e) => handleFieldChange('guestCount', e.target.value)}
                        placeholder="e.g., 150"
                        className="luxury-input"
                      />
                    </FieldWrapper>

                    <FieldWrapper label="Approximate Budget">
                      <select
                        value={form.budget}
                        onChange={(e) => handleFieldChange('budget', e.target.value)}
                        className="luxury-input"
                      >
                        <option value="">Select budget range</option>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </FieldWrapper>
                  </div>

                  {/* Row 4: Decor & Requirements */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FieldWrapper label="Decoration Preferences">
                      <textarea
                        rows={3}
                        value={form.decorationPreferences}
                        onChange={(e) => handleFieldChange('decorationPreferences', e.target.value)}
                        placeholder="Floral arches, balloon colors, fairy lights, stage style..."
                        className="luxury-input resize-none"
                      />
                    </FieldWrapper>

                    <FieldWrapper label="Additional Requirements">
                      <textarea
                        rows={3}
                        value={form.additionalRequirements}
                        onChange={(e) => handleFieldChange('additionalRequirements', e.target.value)}
                        placeholder="Catering, DJ, photography, return favors, timings..."
                        className="luxury-input resize-none"
                      />
                    </FieldWrapper>
                  </div>

                  {/* Submit Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gold-champagne/30">
                    <p className="text-xs text-ink/65">
                      Required fields are marked with <span className="font-bold text-burgundy">*</span>.
                      Your details are kept strictly private.
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={whatsappFallbackUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-gold-champagne/65 bg-ivory px-5 py-3 text-xs font-semibold tracking-wider text-burgundy uppercase transition-colors hover:bg-peach/45"
                      >
                        <MessageCircle className="h-4 w-4 text-gold-dark" />
                        <span>WhatsApp Quick Enquiry</span>
                      </a>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn-luxury-primary disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin text-gold-light" />
                            <span>Submitting Enquiry...</span>
                          </>
                        ) : (
                          <>
                            <CalendarHeart className="h-4 w-4 text-gold-light" />
                            <span>Submit Booking Enquiry</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FieldWrapper({ label, required = false, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold tracking-wide text-burgundy-deep">
        {label} {required && <span className="text-burgundy">*</span>}
      </span>
      {children}
      {error && (
        <span className="mt-1 block text-[11px] font-medium text-burgundy" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}
