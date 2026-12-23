import React, { useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, Mail, MessageCircle, CalendarCheck, CheckCircle2 } from 'lucide-react';
import { openWhatsAppModal } from '../utils/whatsapp';
import { CountryCodePicker } from '../components/CountryCodePicker';
import { CountryCode, DEFAULT_COUNTRY_ISO2, getCountryByIso2 } from '../data/countryCodes';
import { SITE, bookingHref } from '../config/site';

interface ContactPageProps { onNavigate: (page: string) => void; }
const SERVICES = ['Help me work it out', 'A website or redesign', 'Software for our business', 'AI & automation', 'A new business or product'];
type Field = 'name' | 'email' | 'phone' | 'message';
type Status = 'idle' | 'sending' | 'sent' | 'error';

export const ContactPage: React.FC<ContactPageProps> = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', service: SERVICES[0], website: '' });
  const [country, setCountry] = useState<CountryCode>(() => getCountryByIso2(DEFAULT_COUNTRY_ISO2));
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const doneHeading = useRef<HTMLHeadingElement>(null);
  const update = (field: keyof typeof form, value: string) => { setForm(prev => ({ ...prev, [field]: value })); setErrors(prev => ({ ...prev, [field]: undefined })); };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: Partial<Record<Field, string>> = {};
    if (!form.name.trim()) next.name = 'Please tell us your name.';
    if (!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,63}$/.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 7) next.phone = 'Please check your phone number, or leave it blank.';
    if (form.message.trim().length < 10) next.message = 'Tell us a little about what you have in mind (10+ characters).';
    setErrors(next);
    const invalid = (['name', 'email', 'phone', 'message'] as Field[]).find(key => next[key]);
    if (invalid) { document.getElementById(`contact-${invalid}`)?.focus(); return; }

    setStatus('sending');
    setServerError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() ? `+${country.dialCode} ${form.phone.trim()}` : '',
          service: form.service,
          message: form.message.trim(),
          website: form.website, // honeypot — must stay empty
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.error || 'Something went wrong.');
      }
      setStatus('sent');
      requestAnimationFrame(() => doneHeading.current?.focus());
    } catch (err) {
      setStatus('error');
      setServerError(err instanceof Error ? err.message : 'We could not send your message. Please email us directly.');
    }
  };

  const error = (field: Field) => errors[field] && <p className="contact-error" id={`contact-${field}-error`}>{errors[field]}</p>;
  const isExternalBooking = bookingHref.startsWith('http');
  const requestCall = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (isExternalBooking) return;
    event.preventDefault();
    document.getElementById('contact-brief')?.scrollIntoView({ behavior: 'smooth' });
    document.getElementById('contact-message')?.focus();
  };

  return <div className="contact-studio">
    <section className="contact-opening studio-container">
      <span className="editorial-kicker">CONTACT TREO</span>
      <h1>Let’s get<br/><span>into it.</span><ArrowUpRight aria-hidden="true"/></h1>
      <p>The task that takes too long. The website that needs a rethink. The idea you’re ready to build. Tell us where you want to start.</p>
      <p className="mt-3 text-sm font-mono text-slate-500">{SITE.location} · {SITE.businessHours} · {SITE.responsePromise}</p>
    </section>
    <section className="contact-conversation studio-container" aria-label="Start a conversation">
      <div className="contact-direct">
        <div className="flex items-center gap-3 text-petrol"><MessageCircle aria-hidden="true"/><span className="text-lg font-medium">Good work starts with a conversation.</span></div>
        <a className="contact-channel" href={bookingHref} target={isExternalBooking ? '_blank' : undefined} rel={isExternalBooking ? 'noopener noreferrer' : undefined} onClick={requestCall}><CalendarCheck aria-hidden="true"/><span><small>{isExternalBooking ? 'PREFER TO BOOK?' : 'REQUEST A CALL'}</small>{isExternalBooking ? 'Book a free intro call' : 'Request a free intro call'}</span><ArrowUpRight aria-hidden="true"/></a>
        <a className="contact-channel" href={`mailto:${SITE.email}`}><Mail aria-hidden="true"/><span><small>EMAIL US</small>{SITE.email}</span><ArrowUpRight aria-hidden="true"/></a>
        <button className="contact-channel" type="button" onClick={openWhatsAppModal}><MessageCircle aria-hidden="true"/><span><small>MORE OF A MESSAGE PERSON?</small>Let’s talk on WhatsApp</span><ArrowUpRight aria-hidden="true"/></button>
        <div className="contact-next"><h2>And then?</h2><ol><li><span>01</span>We read what you have in mind.</li><li><span>02</span>We arrange a meeting to understand the business and the work.</li><li><span>03</span>We map out the next step, with a clear scope before you commit.</li></ol></div>
      </div>
      <div className="contact-note" id="contact-brief">
        {status === 'sent' ? <div className="contact-draft"><CheckCircle2 aria-hidden="true"/><h2 ref={doneHeading} tabIndex={-1}>Thanks — message sent.</h2><p>We have emailed you a confirmation and will reply within 1 business day. Check your spam folder if it does not arrive in a few minutes.</p><button className="contact-edit" type="button" onClick={() => { setStatus('idle'); setForm({ name: '', email: '', phone: '', message: '', service: SERVICES[0], website: '' }); }}>Send another message</button></div> : <form onSubmit={submit} noValidate>
          <h2>What’s on your mind?</h2><p className="contact-form-intro">A few lines are plenty. No polished brief needed. {SITE.responsePromise}</p>
          {/* Honeypot: hidden from humans, catches bots */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }}>
            <label>Website <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={e => update('website', e.target.value)} /></label>
          </div>
          <div className="contact-field-pair">{(['name','email'] as const).map(field => <div className="contact-field" key={field}><label htmlFor={`contact-${field}`}>{field === 'name' ? 'Your name' : 'Email address'} <span>*</span></label><input id={`contact-${field}`} name={field} type={field === 'email' ? 'email' : 'text'} autoComplete={field} required value={form[field]} onChange={e => update(field,e.target.value)} aria-invalid={!!errors[field]} aria-describedby={errors[field] ? `contact-${field}-error` : undefined}/>{error(field)}</div>)}</div>
          <div className="contact-field"><label htmlFor="contact-service">What are we working on?</label><select id="contact-service" value={form.service} onChange={e => update('service',e.target.value)}>{SERVICES.map(service => <option key={service}>{service}</option>)}</select></div>
          <div className="contact-field"><label htmlFor="contact-message">Tell us a little about it <span>*</span></label><textarea id="contact-message" name="message" rows={4} required placeholder="What does your business do, and what would you like to change or create?" value={form.message} onChange={e => update('message',e.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'contact-message-error' : undefined}/>{error('message')}</div>
          <div className="contact-field"><label htmlFor="contact-phone">Phone / WhatsApp <small>(optional)</small></label><div className="contact-phone-row"><CountryCodePicker value={country.iso2} onChange={setCountry} label="Country calling code"/><input id="contact-phone" name="phone" type="tel" autoComplete="tel-national" placeholder="Your national number" value={form.phone} onChange={e => update('phone',e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'contact-phone-error' : undefined}/></div>{error('phone')}</div>
          {status === 'error' && <p className="contact-error" role="alert">{serverError} You can also email {SITE.email} directly.</p>}
          <p className="contact-draft-explainer">Your message is sent straight to us — no email app needed. We only use your details to reply.</p>
          <button type="submit" className="contact-submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'} <ArrowRight aria-hidden="true"/></button>
        </form>}
      </div>
    </section>
  </div>;
};
