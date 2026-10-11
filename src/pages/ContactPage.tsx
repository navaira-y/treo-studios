import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck, Send } from 'lucide-react';
import { sounds } from '../utils/sound';
import { openWhatsAppModal } from '../utils/whatsapp';
import { CountryCodePicker } from '../components/CountryCodePicker';
import { CallToAction } from '../components/CallToAction';
import { Reveal } from '../components/Reveal';
import {
  CountryCode,
  DEFAULT_COUNTRY_ISO2,
  getCountryByIso2,
} from '../data/countryCodes';

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

const SERVICE_OPTIONS = [
  'Not sure yet - help me work it out',
  'Starting a business or launching a product',
  'Understanding or improving an existing business',
  'Building a website, app or internal system',
  'Automating repeated work',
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

  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [draftUrl, setDraftUrl] = useState('');

  const updateField = <K extends keyof typeof formData>(key: K, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key as keyof typeof errors] ? { ...prev, [key]: undefined } : prev));
  };

  const validate = () => {
    const nextErrors: { name?: string; email?: string; phone?: string; message?: string } = {};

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

    if (!formData.message.trim()) nextErrors.message = 'Tell us what you want to launch or improve.';

    setErrors(nextErrors);
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors = validate();
    if (nextErrors.name || nextErrors.email || nextErrors.phone || nextErrors.message) {
      sounds.playClick();
      const firstInvalid = (['name', 'email', 'phone', 'message'] as const).find((key) => nextErrors[key]);
      if (firstInvalid) {
        document.getElementById(`contact-${firstInvalid}`)?.focus();
      }
      return;
    }

    sounds.playClick();
    const body = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Phone: +${phoneCountry.dialCode} ${formData.phone.trim()}`,
      `Looking for: ${formData.serviceInterest}`,
      '',
      formData.message.trim(),
    ].join('\n');
    setDraftUrl(`mailto:treostudios@gmail.com?subject=${encodeURIComponent('20-minute call request')}&body=${encodeURIComponent(body)}`);
    // This site has no message-delivery backend. Prepare a draft, not a receipt.
    setSubmitted(true);
  };

  return (
    <div className="w-full bg-white min-h-screen pt-24 sm:pt-28 pb-16 sm:pb-24 text-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">

        {/* Header */}
        <div className="max-w-2xl mb-8 sm:mb-12 space-y-3">
          <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
            Contact Us
          </span>
          <Reveal mask><h1 className="display-title">Let’s talk about what’s next.</h1></Reveal>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Tell us what you want to launch, build or improve. We will use the first call to discuss the requirements and whether Treo is the right team for the next step.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">

          {/* Left Column: Direct channels */}
          <div className="lg:col-span-5 space-y-6">

            {/* Quick WhatsApp Block */}
            <div className="petrol-card p-5 sm:p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-2.5 text-peach">
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span className="font-mono text-xs font-bold uppercase">
                  A direct message
                </span>
              </div>
              <h3 className="font-display font-medium text-lg sm:text-xl text-white">
                Talk on WhatsApp
              </h3>
              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
                Your message goes to the people reading your process and writing the actual code.
              </p>
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  openWhatsAppModal();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg btn-peach text-xs font-semibold tracking-wide cursor-pointer"
              >
                <span>WhatsApp us</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Details & SLA */}
            <div className="editorial-card p-5 sm:p-6 rounded-2xl space-y-4 font-mono text-xs bg-white border border-slate-200">
              <div className="text-slate-400 uppercase tracking-wider">The studio</div>

              <div className="space-y-2.5 text-slate-600">
                <div className="flex flex-col gap-0.5 py-1.5 border-b border-slate-100 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-slate-400 shrink-0">EMAIL:</span>
                  <a href="mailto:treostudios@gmail.com" className="text-petrol font-semibold hover:underline break-all sm:text-right">
                    treostudios@gmail.com
                  </a>
                </div>

                {/* Location row: stacks on phones so the long value never squeezes */}
                <div className="flex flex-col gap-0.5 py-1.5 border-b border-slate-100 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-slate-400 shrink-0">WORKING FROM:</span>
                  <span className="text-slate-800 break-words sm:text-right">
                    Pakistan &amp; Australia - working US and EU hours
                  </span>
                </div>

                <div className="flex flex-col gap-0.5 py-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-slate-400 shrink-0">REPLY TIME:</span>
                  <span className="text-petrol font-semibold sm:text-right">Within one working day</span>
                </div>
              </div>

              <div className="pt-2 text-[11px] text-slate-500 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-petrol shrink-0 mt-px" />
                <span>Send sample records, not live customer details, until we agree how to share them.</span>
              </div>
            </div>

          </div>

          {/* Right Column: Clean Short Form */}
          <div className="lg:col-span-7">
            <div id="contact-brief" className="editorial-card p-5 sm:p-8 rounded-2xl shadow-md bg-white border border-slate-200 scroll-mt-28">

              {submitted ? (
                <div className="py-10 sm:py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-peach/20 text-petrol border border-peach mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-petrol">
                    Your email draft
                  </h3>
                  <p className="text-slate-600 text-sm max-w-sm mx-auto leading-relaxed">
                    This prepares an email draft. Open it in your email app and send it to request a call.
                  </p>
                  <div className="pt-4 flex flex-wrap justify-center gap-3">
                    <a href={draftUrl} className="px-5 py-2.5 rounded-lg btn-peach text-xs font-semibold">Open email draft →</a>
                    <button type="button" onClick={() => setSubmitted(false)} className="px-5 py-2.5 rounded-lg btn-petrol text-xs">Edit your note</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="font-display font-medium text-base sm:text-lg text-petrol">
                      Request a 20-minute call
                    </h3>
                    <p className="text-slate-500 text-xs">
                      A rough idea or a description of the current problem is enough to start.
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
                      National number only - we&apos;ll add {phoneCountry.name} (+{phoneCountry.dialCode}) for you.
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
                      What do you want to launch or improve? <span className="text-[#E28B6D]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="What do you want to launch, build or improve?"
                      value={formData.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`${inputBase} leading-relaxed`}
                    />
                    {errors.message && <p id="contact-message-error" className="text-[11px] text-red-600">{errors.message}</p>}
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    className="w-full py-3 rounded-lg btn-peach text-sm font-semibold flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
                  >
                    <span>Prepare email draft</span><Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    This prepares an email draft. Open it in your email app and send it to request a call.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
      <div className="mt-16 sm:mt-24 -mb-16 sm:-mb-24">
        <CallToAction onNavigate={onNavigate} onBook={() => {
          setSubmitted(false);
          document.getElementById('contact-brief')?.scrollIntoView({ behavior: 'smooth' });
          window.requestAnimationFrame(() => document.getElementById('contact-name')?.focus({ preventScroll: true }));
        }} />
      </div>
    </div>
  );
};
