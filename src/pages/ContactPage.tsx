import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/sound';
import { openWhatsAppModal } from '../utils/whatsapp';
import { CountryCodePicker } from '../components/CountryCodePicker';
import {
  CountryCode,
  DEFAULT_COUNTRY_ISO2,
  getCountryByIso2,
} from '../data/countryCodes';

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

const SERVICE_OPTIONS = [
  'Both Engineering (Web/App/CRM) & SECP/FBR E-Filing',
  'Custom Web & Mobile App Development',
  'Custom CRM / Internal Operations Portal',
  'E-Commerce Store (Shopify / WordPress)',
  'Pakistan Corporate SECP & FBR E-Filing Only',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const inputBase =
  'w-full px-3.5 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-slate-900 text-sm placeholder:text-slate-400 focus:border-petrol focus:bg-white focus:outline-none focus:ring-2 focus:ring-petrol/15 transition-colors';

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceInterest: SERVICE_OPTIONS[0],
    message: '',
  });

  // The selected country (and therefore its calling code) lives with the phone
  // field state so it survives re-renders and editing of the other inputs.
  const [phoneCountry, setPhoneCountry] = useState<CountryCode>(
    () => getCountryByIso2(DEFAULT_COUNTRY_ISO2)
  );

  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const updateField = <K extends keyof typeof formData>(key: K, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key as keyof typeof errors] ? { ...prev, [key]: undefined } : prev));
  };

  const validate = () => {
    const nextErrors: { name?: string; email?: string; phone?: string } = {};

    if (!formData.name.trim()) {
      nextErrors.name = 'Please tell us your name.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address, e.g. alex@example.com';
    }

    const digits = formData.phone.replace(/\D/g, '');
    if (!digits) {
      nextErrors.phone = 'Please enter your phone or WhatsApp number.';
    } else if (digits.length < 7) {
      nextErrors.phone = 'That number looks too short. Please check it.';
    }

    setErrors(nextErrors);
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors = validate();
    if (nextErrors.name || nextErrors.email || nextErrors.phone) {
      sounds.playClick();
      const firstInvalid = (['name', 'email', 'phone'] as const).find((key) => nextErrors[key]);
      if (firstInvalid) {
        document.getElementById(`contact-${firstInvalid}`)?.focus();
      }
      return;
    }

    sounds.playClick();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      sounds.playSuccess();
      confetti({
        particleCount: 50,
        spread: 70,
        colors: ['#FAAA8C', '#014E62', '#ffffff'],
      });
    }, 800);
  };

  return (
    <div className="w-full bg-white min-h-screen pt-24 sm:pt-28 pb-16 sm:pb-24 text-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-8 sm:mb-12 space-y-3">
          <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
            Contact Us
          </span>
          <h1 className="font-display font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-petrol leading-tight">
            Let’s Talk About Your <span className="italic">Business</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Whether you need a custom web or mobile app, an internal CRM to clean up operations, or corporate SECP & FBR tax e-filing in Pakistan—we respond within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">

          {/* Left Column: Direct channels and guarantee */}
          <div className="lg:col-span-5 space-y-6">

            {/* Quick WhatsApp Block */}
            <div className="petrol-card p-5 sm:p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-2.5 text-peach">
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span className="font-mono text-xs font-bold uppercase">
                  Fastest Response
                </span>
              </div>
              <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                Prefer WhatsApp?
              </h3>
              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                Message us directly. A senior lead will review your message and reply promptly.
              </p>
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  openWhatsAppModal();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg btn-peach text-xs font-bold tracking-wide cursor-pointer"
              >
                <span>Chat on WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Details & SLA */}
            <div className="editorial-card p-5 sm:p-6 rounded-2xl space-y-4 font-mono text-xs bg-white border border-slate-200">
              <div className="text-slate-400 uppercase tracking-wider">Direct Coordinates:</div>

              <div className="space-y-2.5 text-slate-600">
                <div className="flex flex-col gap-0.5 py-1.5 border-b border-slate-100 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-slate-400 shrink-0">EMAIL:</span>
                  <a href="mailto:treostudios@gmail.com" className="text-petrol font-semibold hover:underline break-all sm:text-right">
                    treostudios@gmail.com
                  </a>
                </div>

                {/* Jurisdiction row: stacks on phones so the long value never squeezes */}
                <div className="flex flex-col gap-0.5 py-1.5 border-b border-slate-100 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-slate-400 shrink-0">JURISDICTION:</span>
                  <span className="text-slate-800 break-words sm:text-right">
                    Pakistan (Lahore / Islamabad) &amp; Global
                  </span>
                </div>

                <div className="flex flex-col gap-0.5 py-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-slate-400 shrink-0">REPLY SLA:</span>
                  <span className="text-petrol font-semibold sm:text-right">Within 24 Hours</span>
                </div>
              </div>

              <div className="pt-2 text-[11px] text-slate-500 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-petrol shrink-0 mt-px" />
                <span>Strict mutual non-disclosure &amp; confidential review</span>
              </div>
            </div>

          </div>

          {/* Right Column: Clean Short Form */}
          <div className="lg:col-span-7">
            <div className="editorial-card p-5 sm:p-8 rounded-2xl shadow-md bg-white border border-slate-200">

              {submitted ? (
                <div className="py-10 sm:py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-petrol">
                    Message Received!
                  </h3>
                  <p className="text-slate-600 text-sm max-w-sm mx-auto leading-relaxed">
                    Thanks for reaching out, <span className="text-petrol font-bold">{formData.name}</span>. A senior partner will review your notes and contact you within 24 hours.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => {
                        sounds.playClick();
                        onNavigate('/');
                      }}
                      className="px-5 py-2.5 rounded-lg btn-peach text-xs font-bold"
                    >
                      Back to Home →
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="font-display font-bold text-base sm:text-lg text-petrol">
                      Tell Us About Your Project
                    </h3>
                    <p className="text-slate-500 text-xs">
                      Short form, no spam, direct communication.
                    </p>
                  </div>

                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-mono text-slate-700 font-semibold">
                      Your Name <span className="text-[#E28B6D]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      autoCapitalize="words"
                      enterKeyHint="next"
                      placeholder="Alex Morgan"
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`${inputBase} ${errors.name ? 'border-red-300 focus:border-red-400' : ''}`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="text-[11px] text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-mono text-slate-700 font-semibold">
                      Email Address <span className="text-[#E28B6D]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="next"
                      placeholder="alex@example.com"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`${inputBase} ${errors.email ? 'border-red-300 focus:border-red-400' : ''}`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="text-[11px] text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone / WhatsApp with searchable country code picker */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="block text-xs font-mono text-slate-700 font-semibold">
                      Phone / WhatsApp Number <span className="text-[#E28B6D]">*</span>
                    </label>

                    <div className="flex items-start gap-2">
                      <div className="w-[104px] sm:w-[128px] shrink-0">
                        <CountryCodePicker
                          value={phoneCountry.iso2}
                          onChange={setPhoneCountry}
                          label="Country calling code"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          required
                          inputMode="tel"
                          autoComplete="tel-national"
                          enterKeyHint="next"
                          placeholder="202 555 0143"
                          value={formData.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'contact-phone-error' : 'contact-phone-hint'}
                          className={`${inputBase} ${errors.phone ? 'border-red-300 focus:border-red-400' : ''}`}
                        />
                      </div>
                    </div>

                    <p id="contact-phone-hint" className="text-[11px] text-slate-500">
                      National number only — we&apos;ll add {phoneCountry.name} (+{phoneCountry.dialCode}) for you.
                    </p>
                    {errors.phone && (
                      <p id="contact-phone-error" className="text-[11px] text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* What do you need? */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-service" className="block text-xs font-mono text-slate-700 font-semibold">
                      What are you looking for?
                    </label>
                    <select
                      id="contact-service"
                      name="serviceInterest"
                      value={formData.serviceInterest}
                      onChange={(e) => updateField('serviceInterest', e.target.value)}
                      className={inputBase}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-xs font-mono text-slate-700 font-semibold">
                      Brief note about what you are building or fixing <span className="text-[#E28B6D]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us a little bit about what you do, what challenges you are facing, and what timeline you have in mind..."
                      value={formData.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      className={`${inputBase} leading-relaxed`}
                    />
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-lg btn-peach text-sm font-bold flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Submitting...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
