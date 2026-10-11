import React from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles, Search, Code2, Clock } from 'lucide-react';
import { sounds } from '../utils/sound';
import { openWhatsAppModal } from '../utils/whatsapp';
import { StandingRobotWithEyes } from '../components/StandingRobotWithEyes';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-white min-h-screen pt-28 sm:pt-36 pb-20 text-slate-900 selection:bg-peach selection:text-petrol font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 space-y-12 sm:space-y-20">
        
        {/* 1. HERO HEADER */}
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
            About Treo Studios
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-4xl lg:text-5xl text-petrol tracking-tight leading-tight">
            We build the software and systems around how <span className="text-[#E28B6D]">your business runs</span>.
          </h1>
          <p className="text-slate-600 text-sm sm:text-lg leading-relaxed font-sans">
            Treo Studios is an independent software and AI studio. We work with founders and operators of growing businesses, usually between 5 and 200 people, whose backend is held together by spreadsheets, chat threads and a few people's memory.
          </p>
        </div>

        {/* 2. HOW WE WORK: PROCESS, NOT INTENTIONS */}
        <div className="rounded-2xl sm:rounded-3xl bg-[#FAF8F5] border border-[#FAAA8C]/40 p-6 sm:p-12 space-y-6 sm:space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#FAAA8C]/60 text-[#E28B6D] font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider shadow-sm">
              <Search className="w-3.5 h-3.5 text-[#E28B6D]" />
              <span>HOW WE WORK</span>
            </div>
            <h2 className="font-display font-bold text-xl sm:text-3xl text-petrol">
              The order of the work does not change
            </h2>
            <p className="text-slate-600 text-xs sm:text-base leading-relaxed font-sans">
              Analysis first, then the build, then automation where it earns its place. Most of the value sits in the first two, and we would rather say that than sell you the third.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 font-sans">
            
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-petrol/10 text-petrol flex items-center justify-center font-bold">
                <Search className="w-5 h-5 text-petrol" />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-petrol">
                We look before we quote
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                The first part of a project is spent with your data and the people who use it. You get a written brief. If the brief says you do not need new software yet, that is the answer we give.
              </p>
            </div>

            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-petrol/10 text-petrol flex items-center justify-center font-bold">
                <Clock className="w-5 h-5 text-petrol" />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-petrol">
                It ships in pieces
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                You see a working build every two weeks on a staging link, and you can change the order of what comes next between them. Nothing gets saved up for a big reveal at the end.
              </p>
            </div>

            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-petrol/10 text-petrol flex items-center justify-center font-bold">
                <Code2 className="w-5 h-5 text-petrol" />
              </div>
              <h3 className="font-display font-bold text-base sm:text-lg text-petrol">
                You keep the code and the data
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                The repository and the database accounts are in your name from the first week, with notes explaining what each part does. Leaving should be as easy as staying.
              </p>
            </div>

          </div>
        </div>

        {/* 3. WHO WE HELP */}
        <div className="space-y-4 sm:space-y-6">
          <div className="border-b border-slate-200 pb-2 sm:pb-3 max-w-xl">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              Partnerships
            </span>
            <h2 className="font-display font-bold text-xl sm:text-3xl text-petrol mt-1">
              Who We Work With
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 font-sans">
            
            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 space-y-2.5">
              <span className="text-[11px] font-mono text-petrol font-bold uppercase bg-petrol/10 px-2 py-0.5 rounded">
                Founders & Startups
              </span>
              <h3 className="font-display font-bold text-base sm:text-lg text-petrol">
                Launching New Products
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Turning validated concepts into fast, scalable web apps, mobile apps, and interactive digital experiences ready for market.
              </p>
              <div className="pt-2 text-xs font-mono text-slate-500 space-y-1">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-petrol" />
                  <span>React, Next.js, Flutter</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-petrol" />
                  <span>Fast go-to-market pace</span>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 space-y-2.5">
              <span className="text-[11px] font-mono text-petrol font-bold uppercase bg-petrol/10 px-2 py-0.5 rounded">
                Growing Businesses
              </span>
              <h3 className="font-display font-bold text-base sm:text-lg text-petrol">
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

            <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 space-y-2.5">
              <span className="text-[11px] font-mono text-petrol font-bold uppercase bg-petrol/10 px-2 py-0.5 rounded">
                Teams sitting on data
              </span>
              <h3 className="font-display font-bold text-base sm:text-lg text-petrol">
                Records and no system
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                They have years of orders, stock counts, patient files or student results sitting in spreadsheets and old tools. The data is real, and none of it is doing any work yet.
              </p>
              <div className="pt-2 text-xs font-mono text-slate-500 space-y-1">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-petrol" />
                  <span>Exports we can read as they are</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-petrol" />
                  <span>No migration project to begin</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 4. WHAT THE WORK LOOKS LIKE WEEK TO WEEK */}
        <div className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-[#F8FAFC] border border-slate-200 space-y-4 sm:space-y-6">
          <div className="max-w-xl space-y-1">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              Working Together
            </span>
            <h2 className="font-display font-bold text-xl sm:text-3xl text-petrol">
              What the work looks like week to week
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-sans">
              Four things that stay the same on every project:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 font-sans text-xs">
            <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 space-y-1.5">
              <span className="font-mono font-bold text-petrol">01 / DIRECT ACCESS</span>
              <p className="text-slate-600 leading-relaxed">
                You communicate directly with the engineers building your software, not account managers.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 space-y-1.5">
              <span className="font-mono font-bold text-petrol">02 / FIXED PRICING</span>
              <p className="text-slate-600 leading-relaxed">
                Clear milestones and agreed scopes before work begins. No hidden charges or surprise invoices.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 space-y-1.5">
              <span className="font-mono font-bold text-petrol">03 / WEEKLY DEMOS</span>
              <p className="text-slate-600 leading-relaxed">
                Every Friday, test an updated build on private staging to give feedback as features are built.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 space-y-1.5">
              <span className="font-mono font-bold text-petrol">04 / PLAIN LANGUAGE</span>
              <p className="text-slate-600 leading-relaxed">
                We explain architecture and trade-offs in plain, simple business terms without technical jargon.
              </p>
            </div>
          </div>
        </div>

        {/* 5. AI, USED CAREFULLY */}
        <div className="p-6 sm:p-10 rounded-2xl sm:rounded-3xl bg-[#FAF8F5] border border-[#FAAA8C]/40 space-y-5 sm:space-y-7">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono font-bold text-[#E28B6D] uppercase tracking-wider">
              AI, Used Carefully
            </span>
            <h2 className="font-display font-bold text-xl sm:text-3xl text-petrol">
              Where it earns its place
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
              We treat a model as one more component, like a database or an API key. It goes in when the task is repetitive, bounded, and easy for a person to check.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 font-sans">
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <h3 className="font-display font-bold text-base text-petrol">
                It goes in last
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Automation and AI come last, after the data is clean and the process is written down. They depend on both.
              </p>
            </div>

            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <h3 className="font-display font-bold text-base text-petrol">
                A person stays on the decision
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Models handle the repetitive part: sorting, reading, matching, drafting a first pass. Anything involving pricing, credit, health or law stays with your team.
              </p>
            </div>

            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-2">
              <h3 className="font-display font-bold text-base text-petrol">
                If a rule does the job, we build the rule
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                A fair amount of what is sold as AI is a saved query, a form or a weekly report. We will say so before you pay for a model, and build the simpler thing.
              </p>
            </div>
          </div>
        </div>

        {/* 6. MEET TREO-BOT: STUDIO MASCOT COMPANION */}
        <section className="relative isolate overflow-hidden rounded-2xl sm:rounded-3xl bg-[#014E62] text-white shadow-sm">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-peach/10 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-white/5 blur-3xl" />

          <div className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-5 sm:gap-8 p-6 sm:p-10">
            <div className="max-w-xl space-y-4 sm:space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-peach/40 bg-white/10 px-3 py-1 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider text-peach">
                <Sparkles className="w-3.5 h-3.5" />
                Studio mascot & creative companion
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                Meet <span className="text-peach">Treo-Bot</span>
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-sans">
                Treo-Bot is our friendly studio mascot and creative companion. Curious, upbeat, and ready for big ideas, he represents the human side of the technology we build.
              </p>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-sans">
                He is a reminder that even complex digital systems can feel approachable when they are designed thoughtfully around people.
              </p>
              <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px] sm:text-[11px] font-bold tracking-wide">
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-white">CURIOUS BY DESIGN</span>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-white">BUILT FOR BIG IDEAS</span>
              </div>
            </div>

            <div className="relative flex min-h-[340px] items-end justify-center sm:min-h-[360px]">
              <div aria-hidden="true" className="absolute bottom-8 h-48 w-48 rounded-full bg-peach/15 blur-3xl" />
              <StandingRobotWithEyes width={203} height={340} className="relative z-10" />
            </div>
          </div>
        </section>

        {/* 7. CALL TO ACTION */}
        <div className="p-6 sm:p-12 rounded-2xl sm:rounded-3xl text-center space-y-4 sm:space-y-5 bg-[#014E62] text-white">
          <h2 className="font-display font-bold text-2xl sm:text-4xl text-white">
            Have a project in mind? <span className="text-peach">Let's build together</span>.
          </h2>
          <p className="text-slate-200 text-xs sm:text-base max-w-lg mx-auto leading-relaxed font-sans">
            Tell us what you want to achieve. We'll outline the technical path, answer your questions, and provide a clear quote within 24 hours.
          </p>

          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 pt-2 font-sans">
            <button
              onClick={() => {
                sounds.playClick();
                onNavigate('/contact');
              }}
              className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-lg btn-peach text-xs font-bold tracking-wide flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <span>Talk to us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                openWhatsAppModal();
              }}
              className="px-5 sm:px-6 py-3 sm:py-3.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-semibold text-white tracking-wide flex items-center gap-2 transition-all cursor-pointer"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-peach" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
