import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/sound';
import { openWhatsAppModal } from '../utils/whatsapp';

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    name: '',
    contactInfo: '',
    serviceInterest: 'Both Engineering & Compliance',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
    <div className="w-full bg-white min-h-screen pt-28 pb-24 text-slate-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-12 space-y-3">
          <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
            Contact Us
          </span>
          <h1 className="font-display font-serif text-4xl sm:text-5xl font-normal text-petrol">
            Let’s Talk About Your <span className="italic">Business</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Whether you need a custom web or mobile app, an internal CRM to clean up operations, or corporate SECP & FBR tax e-filing in Pakistan—we respond within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct channels and guarantee */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick WhatsApp Block */}
            <div className="petrol-card p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-2.5 text-peach">
                <MessageCircle className="w-5 h-5" />
                <span className="font-mono text-xs font-bold uppercase">
                  Fastest Response
                </span>
              </div>
              <h3 className="font-display font-bold text-xl text-white">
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
            <div className="editorial-card p-6 rounded-2xl space-y-4 font-mono text-xs bg-white border border-slate-200">
              <div className="text-slate-400 uppercase tracking-wider">Direct Coordinates:</div>

              <div className="space-y-2 text-slate-600">
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-400">EMAIL:</span>
                  <a href="mailto:treostudios@gmail.com" className="text-petrol font-semibold hover:underline">treostudios@gmail.com</a>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-400">JURISDICTION:</span>
                  <span className="text-slate-800">Pakistan (Lahore / Islamabad) & Global</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-400">REPLY SLA:</span>
                  <span className="text-petrol font-semibold">Within 24 Hours</span>
                </div>
              </div>

              <div className="pt-2 text-[11px] text-slate-500 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-petrol shrink-0" />
                <span>Strict mutual non-disclosure & confidential review</span>
              </div>
            </div>

          </div>

          {/* Right Column: Clean Short Form */}
          <div className="lg:col-span-7">
            <div className="editorial-card p-8 rounded-2xl shadow-md bg-white border border-slate-200">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-petrol">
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
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="font-display font-bold text-lg text-petrol">
                      Tell Us About Your Project
                    </h3>
                    <p className="text-slate-500 text-xs">
                      Short form, no spam, direct communication.
                    </p>
                  </div>

                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-slate-700 font-semibold">
                      Your Name <span className="text-[#E28B6D]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tariq Khan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 focus:border-petrol focus:bg-white focus:outline-none text-slate-900 text-sm"
                    />
                  </div>

                  {/* Email or WhatsApp */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-slate-700 font-semibold">
                      Email or WhatsApp Number <span className="text-[#E28B6D]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="tariq@example.com or +92 300 1234567"
                      value={formData.contactInfo}
                      onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 focus:border-petrol focus:bg-white focus:outline-none text-slate-900 text-sm"
                    />
                  </div>

                  {/* What do you need? */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-slate-700 font-semibold">
                      What are you looking for?
                    </label>
                    <select
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 focus:border-petrol focus:bg-white focus:outline-none text-slate-900 text-sm"
                    >
                      <option>Both Engineering (Web/App/CRM) & SECP/FBR E-Filing</option>
                      <option>Custom Web & Mobile App Development</option>
                      <option>Custom CRM / Internal Operations Portal</option>
                      <option>E-Commerce Store (Shopify / WordPress)</option>
                      <option>Pakistan Corporate SECP & FBR E-Filing Only</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-slate-700 font-semibold">
                      Brief note about what you are building or fixing <span className="text-[#E28B6D]">*</span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us a little bit about what you do, what challenges you are facing, and what timeline you have in mind..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 focus:border-petrol focus:bg-white focus:outline-none text-slate-900 text-sm leading-relaxed"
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
