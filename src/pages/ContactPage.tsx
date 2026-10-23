import React, { useRef, useState } from 'react';
import { ArrowUpRight, ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { openWhatsAppModal } from '../utils/whatsapp';
import { CountryCodePicker } from '../components/CountryCodePicker';
import { CountryCode, DEFAULT_COUNTRY_ISO2, getCountryByIso2 } from '../data/countryCodes';

interface ContactPageProps { onNavigate: (page: string) => void; }
const SERVICES = ['Help me work it out', 'A website or redesign', 'Software for our business', 'AI & automation', 'A new business or product'];
type Field = 'name' | 'email' | 'phone' | 'message';
export const ContactPage: React.FC<ContactPageProps> = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', service: SERVICES[0] });
  const [country, setCountry] = useState<CountryCode>(() => getCountryByIso2(DEFAULT_COUNTRY_ISO2));
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [draft, setDraft] = useState('');
  const draftHeading = useRef<HTMLHeadingElement>(null);
  const update = (field: keyof typeof form, value: string) => { setForm(prev => ({ ...prev, [field]: value })); setErrors(prev => ({ ...prev, [field]: undefined })); };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Partial<Record<Field, string>> = {};
    if (!form.name.trim()) next.name = 'Please tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 7) next.phone = 'Please check your phone number, or leave it blank.';
    if (!form.message.trim()) next.message = 'Tell us a little about what you have in mind.';
    setErrors(next);
    const invalid = (['name', 'email', 'phone', 'message'] as Field[]).find(key => next[key]);
    if (invalid) { document.getElementById(`contact-${invalid}`)?.focus(); return; }
    const body = [`Name: ${form.name.trim()}`, `Email: ${form.email.trim()}`, ...(form.phone.trim() ? [`Phone: +${country.dialCode} ${form.phone.trim()}`] : []), `Looking for: ${form.service}`, '', form.message.trim()].join('\n');
    setDraft(`mailto:treostudios@gmail.com?subject=${encodeURIComponent('Let’s talk about a project')}&body=${encodeURIComponent(body)}`);
    requestAnimationFrame(() => draftHeading.current?.focus());
  };
  const error = (field: Field) => errors[field] && <p className="contact-error" id={`contact-${field}-error`}>{errors[field]}</p>;
  return <div className="contact-studio">
    <section className="contact-opening studio-container">
      <span className="editorial-kicker">CONTACT TREO</span>
      <h1>Let’s get<br/><span>into it.</span><ArrowUpRight aria-hidden="true"/></h1>
      <p>The task that takes too long. The website that needs a rethink. The idea you’re ready to build. Tell us where you want to start.</p>
    </section>
    <section className="contact-conversation studio-container" aria-label="Start a conversation">
      <div className="contact-direct">
        <div className="contact-hello"><img src="/assets/robot/treo-friendly-wave.png" alt="Treo’s robot waving hello"/><span>Good work starts<br/>with a conversation.</span></div>
        <a className="contact-channel" href="mailto:treostudios@gmail.com"><Mail aria-hidden="true"/><span><small>EMAIL US</small>treostudios@gmail.com</span><ArrowUpRight aria-hidden="true"/></a>
        <button className="contact-channel" type="button" onClick={openWhatsAppModal}><MessageCircle aria-hidden="true"/><span><small>MORE OF A MESSAGE PERSON?</small>Let’s talk on WhatsApp</span><ArrowUpRight aria-hidden="true"/></button>
        <div className="contact-next"><h2>And then?</h2><ol><li><span>01</span>We read what you have in mind.</li><li><span>02</span>We arrange a meeting to understand the business and the work.</li><li><span>03</span>We map out the next step, with a clear scope before you commit.</li></ol></div>
      </div>
      <div className="contact-note" id="contact-brief">
        {draft ? <div className="contact-draft"><Mail aria-hidden="true"/><h2 ref={draftHeading} tabIndex={-1}>Your note is ready.</h2><p>Open the draft in your email app, then send it to us. Nothing has been sent yet.</p><a className="contact-submit" href={draft}>Open email draft <ArrowUpRight aria-hidden="true"/></a><button className="contact-edit" type="button" onClick={() => { setDraft(''); requestAnimationFrame(() => document.getElementById('contact-name')?.focus()); }}>Edit your note</button></div> : <form onSubmit={submit} noValidate>
          <h2>What’s on your mind?</h2><p className="contact-form-intro">A few lines are plenty. No polished brief needed.</p>
          <div className="contact-field-pair">{(['name','email'] as const).map(field => <div className="contact-field" key={field}><label htmlFor={`contact-${field}`}>{field === 'name' ? 'Your name' : 'Email address'} <span>*</span></label><input id={`contact-${field}`} name={field} type={field === 'email' ? 'email' : 'text'} autoComplete={field} required value={form[field]} onChange={e => update(field,e.target.value)} aria-invalid={!!errors[field]} aria-describedby={errors[field] ? `contact-${field}-error` : undefined}/>{error(field)}</div>)}</div>
          <div className="contact-field"><label htmlFor="contact-service">What are we working on?</label><select id="contact-service" value={form.service} onChange={e => update('service',e.target.value)}>{SERVICES.map(service => <option key={service}>{service}</option>)}</select></div>
          <div className="contact-field"><label htmlFor="contact-message">Tell us a little about it <span>*</span></label><textarea id="contact-message" name="message" rows={4} required placeholder="What does your business do, and what would you like to change or create?" value={form.message} onChange={e => update('message',e.target.value)} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'contact-message-error' : undefined}/>{error('message')}</div>
          <div className="contact-field"><label htmlFor="contact-phone">Phone / WhatsApp <small>(optional)</small></label><div className="contact-phone-row"><CountryCodePicker value={country.iso2} onChange={setCountry} label="Country calling code"/><input id="contact-phone" name="phone" type="tel" autoComplete="tel-national" placeholder="Your national number" value={form.phone} onChange={e => update('phone',e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'contact-phone-error' : undefined}/></div>{error('phone')}</div>
          <p className="contact-draft-explainer">This form prepares an email draft. You’ll send it from your email app.</p><button type="submit" className="contact-submit">Prepare email draft <ArrowRight aria-hidden="true"/></button>
        </form>}
      </div>
    </section>
  </div>;
};
