import React from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, Sparkles, HeartHandshake, Award, Code2, Clock, Users2 } from 'lucide-react';
import { sounds } from '../utils/sound';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-white min-h-screen pt-28 sm:pt-36 pb-24 text-slate-900 selection:bg-peach selection:text-petrol">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-16 sm:space-y-20">
        
        {/* 1. HERO HEADER - CONFIDENT, CONCISE, AND HUMBLE */}
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
            About Treo Studios
          </span>
          <h1 className="font-display font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-petrol tracking-tight leading-[1.08]">
            We build digital systems that help <span className="italic text-[#E28B6D]">ambitious businesses</span> grow.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-sans">
            Treo Studios is an independent software engineering studio. We partner with founders and growing teams to build high-performance web applications, mobile products, and custom operational tools.
          </p>
        </div>

        {/* 2. OUR PROMISE: THE BEST RESULTS GUARANTEE (PROMINENT & CONFIDENT) */}
        <div className="rounded-3xl bg-[#FAF8F5] border border-[#FAAA8C]/40 p-8 sm:p-12 space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#FAAA8C]/60 text-[#E28B6D] font-mono text-xs font-bold uppercase tracking-wider shadow-sm">
              <Award className="w-3.5 h-3.5 text-[#E28B6D]" />
              <span>OUR CLIENT PROMISE</span>
            </div>
            <h2 className="font-display font-serif text-3xl sm:text-4xl font-normal text-petrol">
              We promise you the <span className="italic text-[#E28B6D]">best results</span>.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              We treat your product like our own. When you partner with us, we commit fully to delivering measurable value, robust engineering, and a smooth, enjoyable process from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-petrol/10 text-petrol flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5 text-petrol" />
              </div>
              <h3 className="font-display font-serif text-xl font-normal text-petrol">
                High-Performance Build
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Fast load times, responsive layouts, and clean code architecture designed to scale with your user growth without breaking.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-petrol/10 text-petrol flex items-center justify-center font-bold">
                <Clock className="w-5 h-5 text-petrol" />
              </div>
              <h3 className="font-display font-serif text-xl font-normal text-petrol">
                Delivered on Schedule
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Clear milestones, fixed scopes, and weekly working builds on private staging links so you always know exactly where things stand.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-petrol/10 text-petrol flex items-center justify-center font-bold">
                <Code2 className="w-5 h-5 text-petrol" />
              </div>
              <h3 className="font-display font-serif text-xl font-normal text-petrol">
                100% Code Ownership
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Every line of code, design asset, and database schema belongs to you. Zero vendor lock-in, fully documented for your team.
              </p>
            </div>

          </div>
        </div>

        {/* 3. WHO WE HELP (SHORT, SCANNABLE) */}
        <div className="space-y-6">
          <div className="border-b border-slate-200 pb-3 max-w-xl">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              Partnerships
            </span>
            <h2 className="font-display font-serif text-2xl sm:text-3xl font-normal text-petrol mt-1">
              Who We Work With
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
            
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
              <span className="text-[11px] font-mono text-petrol font-bold uppercase bg-petrol/10 px-2 py-0.5 rounded">
                Founders & Startups
              </span>
              <h3 className="font-display font-serif text-lg font-normal text-petrol">
                Launching New Products
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Turning validated concepts into fast, scalable web apps, mobile apps, and e-commerce platforms ready for market.
              </p>
              <div className="pt-2 text-xs font-mono text-slate-500 space-y-1">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-petrol" />
                  <span>Next.js, Flutter, React</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-petrol" />
                  <span>Fast go-to-market pace</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
              <span className="text-[11px] font-mono text-petrol font-bold uppercase bg-petrol/10 px-2 py-0.5 rounded">
                Growing Businesses
              </span>
              <h3 className="font-display font-serif text-lg font-normal text-petrol">
                Modernizing Operations
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Replacing chaotic spreadsheets and manual WhatsApp messages with custom operating dashboards, order routing, and inventory sync.
              </p>
              <div className="pt-2 text-xs font-mono text-slate-500 space-y-1">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-petrol" />
                  <span>Custom CRMs & portals</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-petrol" />
                  <span>Zero per-seat software fees</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
              <span className="text-[11px] font-mono text-petrol font-bold uppercase bg-petrol/10 px-2 py-0.5 rounded">
                Enterprises in Pakistan
              </span>
              <h3 className="font-display font-serif text-lg font-normal text-petrol">
                Compliance & Governance
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Combining bespoke software with verified SECP statutory filings (Form A & 29) and monthly FBR Iris sales tax e-invoicing.
              </p>
              <div className="pt-2 text-xs font-mono text-slate-500 space-y-1">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-petrol" />
                  <span>SECP & FBR e-filing desk</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-petrol" />
                  <span>Audit-ready digital records</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 4. HOW WE WORK (CONCISE PRINCIPLES) */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#F8FAFC] border border-slate-200 space-y-6">
          <div className="max-w-xl space-y-1">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              Working Together
            </span>
            <h2 className="font-display font-serif text-2xl sm:text-3xl font-normal text-petrol">
              Simple, Honest Collaboration
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-sans">
              We keep the entire process easy, collaborative, and completely transparent:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-sans text-xs">
            <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
              <span className="font-mono font-bold text-petrol">01 / DIRECT ACCESS</span>
              <p className="text-slate-600 leading-relaxed">
                You communicate directly with the engineers building your software, not account managers.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
              <span className="font-mono font-bold text-petrol">02 / FIXED PRICING</span>
              <p className="text-slate-600 leading-relaxed">
                Clear milestones and agreed scopes before work begins. No hidden charges or surprise invoices.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
              <span className="font-mono font-bold text-petrol">03 / WEEKLY DEMOS</span>
              <p className="text-slate-600 leading-relaxed">
                Every Friday, test an updated build on private staging to give feedback as features are built.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
              <span className="font-mono font-bold text-petrol">04 / PLAIN LANGUAGE</span>
              <p className="text-slate-600 leading-relaxed">
                We explain architecture and trade-offs in plain, simple business terms without technical jargon.
              </p>
            </div>
          </div>
        </div>

        {/* 5. MASCOT & STUDIO SPIRIT (COMPACT & CHARMING) */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#F1F7F9] border border-peach/50 shrink-0 p-1">
            <img
              src="/assets/robot/treo-bot-avatar.png"
              alt="Treo Bot Mascot"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <div className="space-y-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h3 className="font-display font-serif text-xl font-normal text-petrol">
                Meet Treo-Bot
              </h3>
              <span className="text-[10px] font-mono font-bold text-peach bg-petrol px-2 py-0.5 rounded-full">
                OFFICIAL MASCOT
              </span>
            </div>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans max-w-xl">
              Our studio companion represents what we believe software should be: smart, responsive, hardworking, and a genuine pleasure to interact with every day.
            </p>
          </div>
        </div>

        {/* 6. CALL TO ACTION */}
        <div className="petrol-card p-8 sm:p-12 rounded-3xl text-center space-y-5">
          <h2 className="font-display font-serif text-3xl sm:text-4xl font-normal text-white">
            Have a project in mind? <span className="italic text-peach">Let's build together</span>.
          </h2>
          <p className="text-slate-200 text-sm sm:text-base max-w-lg mx-auto leading-relaxed font-sans">
            Tell us what you want to achieve. We'll outline the technical path, answer your questions, and provide a clear quote within 24 hours.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2 font-sans">
            <button
              onClick={() => {
                sounds.playClick();
                onNavigate('/contact');
              }}
              className="px-7 py-3.5 rounded-lg btn-peach text-xs font-bold tracking-wide flex items-center gap-2 shadow-sm"
            >
              <span>Talk to us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href="https://wa.me/?text=Hi%20Treo%20Studios,%20I'd%20like%20to%20discuss%20a%20project%20for%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sounds.playClick()}
              className="px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-semibold text-white tracking-wide flex items-center gap-2 transition-all"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-peach" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
