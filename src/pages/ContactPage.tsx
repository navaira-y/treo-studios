import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Send, 
  CheckCircle2, 
  Clock, 
  Lock, 
  MessageSquare, 
  ArrowUpRight, 
  FileCheck,
  Building,
  Mail,
  User,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/sound';

interface ContactPageProps {
  initialBrief?: string;
  onNavigate: (page: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ initialBrief = '', onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    scale: '$250k - $1M / year',
    brief: initialBrief || '',
    timeline: 'Within 30 Days',
    channel: 'Google Meet / Zoom',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialBrief && !formData.brief) {
      setFormData((prev) => ({ ...prev, brief: initialBrief }));
    }
  }, [initialBrief]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sounds.playClick();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      sounds.playSuccess();
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#00F0FF', '#38BDF8', '#2563EB', '#ffffff'],
      });
    }, 1200);
  };

  return (
    <div className="relative min-h-screen pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Background ambient lighting */}
      <div className="absolute top-20 right-1/3 w-[600px] h-[300px] bg-cyan-600/10 blur-[140px] pointer-events-none rounded-full" />

      {/* Header */}
      <div className="max-w-3xl mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs">
          <Lock className="w-3.5 h-3.5" />
          <span>CONFIDENTIAL INTAKE PROTOCOL</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Initiate Executive Architecture Review
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          No automated junior sales reps. Every dispatch is reviewed directly by a Principal Systems Architect and Corporate Compliance Partner within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Strategic SLAs and Positioning */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="rounded-3xl border border-cyan-500/20 bg-slate-950/80 backdrop-blur-xl p-8 space-y-6">
            <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <span>The Treo Executive SLA</span>
            </h3>

            <div className="space-y-4 text-xs font-mono">
              <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1">
                <div className="text-cyan-300 font-bold flex items-center gap-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span>24-Hour Review Turnaround</span>
                </div>
                <p className="text-slate-400 font-sans leading-relaxed">
                  We analyze your tech stack, friction bottlenecks, and SECP/FBR filing history before our initial conversation.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1">
                <div className="text-cyan-300 font-bold flex items-center gap-2">
                  <Lock className="w-4 h-4 text-cyan-400" />
                  <span>Strict NDA Guarantee</span>
                </div>
                <p className="text-slate-400 font-sans leading-relaxed">
                  All shared financial metrics, software ideas, and corporate structures are protected under mutual confidentiality from moment zero.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-1">
                <div className="text-cyan-300 font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>Feasibility & Architecture Scope</span>
                </div>
                <p className="text-slate-400 font-sans leading-relaxed">
                  You receive an honest technical feasibility roadmap—even if we determine you don't need our engagement.
                </p>
              </div>
            </div>
          </div>

          {/* Direct Coordinate Channels */}
          <div className="p-6 rounded-3xl border border-slate-800 bg-slate-950/60 text-xs font-mono space-y-4">
            <div className="text-slate-400 uppercase tracking-wider">Direct Studio Coordinates:</div>
            
            <div className="space-y-2 text-slate-300">
              <div className="flex justify-between items-center py-2 border-b border-slate-900">
                <span className="text-slate-500">EXECUTIVE DESK:</span>
                <span className="text-cyan-300">partners@treostudios.com</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-900">
                <span className="text-slate-500">REGULATORY DESK:</span>
                <span className="text-emerald-400">compliance@treostudios.com</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-900">
                <span className="text-slate-500">JURISDICTION:</span>
                <span>Lahore • Islamabad • Dubai</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-slate-500">HOURS:</span>
                <span>Mon – Sat / 09:00 – 19:00 PKT</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Intake Dispatch Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-cyan-500/30 bg-slate-950/90 backdrop-blur-2xl p-8 sm:p-10 shadow-2xl relative">
            
            {submitted ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                </div>
                <h3 className="font-display text-3xl font-extrabold text-white">
                  Executive Dispatch Received
                </h3>
                <p className="text-slate-300 max-w-md mx-auto text-sm leading-relaxed">
                  Thank you, <span className="text-cyan-300 font-semibold">{formData.fullName || 'Partner'}</span>. Your technical and regulatory brief has been ingested into our review queue. A partner will contact you at <span className="text-cyan-300 font-semibold">{formData.email}</span> within 24 hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      sounds.playClick();
                      onNavigate('/');
                    }}
                    className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-mono transition-colors"
                  >
                    Return to Studio Home →
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <span className="font-mono text-xs text-white font-bold tracking-wide">
                    VENTURE ARCHITECTURE INTAKE
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-500/30">
                    STAGE 01
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-slate-300">
                      Your Name / Title <span className="text-cyan-400">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="e.g. Tariq Khan, Founder & CEO"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs sm:text-sm font-sans"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-slate-300">
                      Work Email <span className="text-cyan-400">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        placeholder="tariq@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs sm:text-sm font-sans"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Company Name */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-slate-300">
                      Venture / Company Legal Title <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Omnichannel (Pvt.) Ltd."
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs sm:text-sm font-sans"
                    />
                  </div>

                  {/* Revenue / Scale Range */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-slate-300">
                      Current Scale / Velocity Range
                    </label>
                    <select
                      value={formData.scale}
                      onChange={(e) => setFormData({ ...formData, scale: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs sm:text-sm font-sans"
                    >
                      <option>$100k - $500k GMV (Scaling Seed)</option>
                      <option>$500k - $2M GMV (Series A / High Growth)</option>
                      <option>$2M - $10M GMV (Enterprise Holding)</option>
                      <option>$10M+ Enterprise Operation</option>
                      <option>Pre-Revenue / Stealth Architecture</option>
                    </select>
                  </div>
                </div>

                {/* Brief & Systems Requirements */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-mono text-slate-300">
                      Architecture Blueprint & Scope Summary <span className="text-cyan-400">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => onNavigate('/diagnostic')}
                      className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300"
                    >
                      Configure via Scope Architect →
                    </button>
                  </div>
                  <textarea
                    rows={5}
                    required
                    placeholder="Describe your current tech stack, operational bottlenecks, CRM requirements, and SECP/FBR tax filing status..."
                    value={formData.brief}
                    onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                    className="w-full p-4 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs sm:text-sm font-mono leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Desired Timeline */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-slate-300">
                      Deployment Horizon
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs sm:text-sm font-sans"
                    >
                      <option>Immediate (Next 2-4 Weeks)</option>
                      <option>Next Quarter (1-3 Months)</option>
                      <option>Strategic Long-Term Architecture</option>
                    </select>
                  </div>

                  {/* Channel Preference */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-slate-300">
                      Executive Session Preference
                    </label>
                    <select
                      value={formData.channel}
                      onChange={(e) => setFormData({ ...formData, channel: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 focus:border-cyan-400 focus:outline-none text-white text-xs sm:text-sm font-sans"
                    >
                      <option>Google Meet / Zoom (Confidential)</option>
                      <option>Direct WhatsApp Executive Channel</option>
                      <option>In-Person Session (Lahore / Islamabad / Dubai)</option>
                      <option>Asynchronous Written Proposal</option>
                    </select>
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-display font-bold text-sm tracking-wide shadow-[0_0_30px_rgba(0,210,255,0.4)] transition-all flex items-center justify-center gap-2 group disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 animate-spin" />
                        Encrypting & Dispatching Intake...
                      </span>
                    ) : (
                      <>
                        <span>Transmit Strategic Dispatch</span>
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-slate-500">
                  <Lock className="w-3.5 h-3.5 text-cyan-400" />
                  <span>256-Bit Encrypted Transfer • Mutual Non-Disclosure Binding</span>
                </div>

              </form>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};
