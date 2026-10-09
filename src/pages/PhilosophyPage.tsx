import React from 'react';
import { ShieldCheck, ArrowRight, Zap, AlertCircle, Compass, CheckCircle2, Lock } from 'lucide-react';
import { sounds } from '../utils/sound';

interface PhilosophyPageProps {
  onNavigate: (page: string) => void;
}

export const PhilosophyPage: React.FC<PhilosophyPageProps> = ({ onNavigate }) => {
  return (
    <div className="relative min-h-screen pt-28 pb-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Header / Thesis Hook */}
      <div className="space-y-4 mb-16 text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs">
          <Compass className="w-3.5 h-3.5" />
          <span>STRATEGIC MANIFESTO // CLAUSE & CODE DISCIPLINE</span>
        </div>
        
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
          We exist to fix what scaling companies keep ignoring.
        </h1>

        <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed pt-2">
          Most businesses look impressive on the surface. But look under the hood: operations are running on chaotic spreadsheets, client data is lost in chat logs, and corporate tax compliance is a ticking time bomb.
        </p>
      </div>

      {/* Editorial Content Blocks */}
      <div className="space-y-12 text-slate-300 leading-relaxed text-sm sm:text-base">
        
        {/* Section 1: The Illusion */}
        <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-8 sm:p-10 space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            1. The Facade of the Modern Brand
          </h2>
          <p>
            Here is the dirty secret of modern commerce: a brand can do $1,000,000 in GMV and still be 30 days away from operational collapse.
          </p>
          <p className="text-slate-400">
            They hired a boutique design studio to make an award-winning Shopify theme or a slick mobile UI. But the warehouse inventory isn't synced. Orders are manually verified by an intern on WhatsApp. Leads captured on the website sit in an unread spreadsheet for three days.
          </p>
          <p className="text-slate-400">
            And because the founders were busy firefighting customer complaints, they forgot their SECP Form 29 statutory return was due six months ago, and their FBR sales tax returns are unreconciled.
          </p>
        </div>

        {/* Section 2: Why We Combine Software and E-Filing */}
        <div className="rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/30 p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              2. Why Digital Code & Corporate E-Filing Belong Together
            </h2>
          </div>

          <p>
            When founders ask: <em className="text-white">"Why does a high-end web & app development studio also handle SECP and FBR corporate e-filing?"</em>—our answer is simple:
          </p>

          <div className="p-5 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 font-mono text-cyan-200 text-sm leading-relaxed">
            "Because code powers your scaling velocity, but legal and tax compliance protects your sovereign equity. If you build software that makes millions but your corporate filings are non-compliant, you don't have an enterprise—you have a target."
          </div>

          <p className="text-slate-400">
            In Pakistan's modern commercial ecosystem, scaling an e-commerce platform, SaaS portal, or enterprise service requires active integration with:
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-mono text-slate-300">
            <li className="flex items-center gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>SECP Statutory Corporate Registers</span>
            </li>
            <li className="flex items-center gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>FBR Iris Automated Digital Invoicing</span>
            </li>
            <li className="flex items-center gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Withholding Tax Reconciliation</span>
            </li>
            <li className="flex items-center gap-2 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Audit-Proof Corporate Structuring</span>
            </li>
          </ul>

          <p className="text-slate-400">
            By building the custom software AND the compliance pipelines together, Treo eliminates the friction between your developers and your corporate lawyers.
          </p>
        </div>

        {/* Section 3: The Four Silent Killers */}
        <div className="space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            3. The Four Silent Killers We Eliminate
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-cyan-400">01 // THE VANITY TRAP</div>
              <h3 className="font-bold text-white text-base">Pretty Websites With Zero Systems</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                A design agency hands over a Figma file and leaves you stranded with manual order entry, broken customer states, and zero back-office integration.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-cyan-400">02 // THE SAAS SPRAWL</div>
              <h3 className="font-bold text-white text-base">The $2,500/Month Tool Tax</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Duct-taping 12 different subscriptions (HubSpot, Zapier, Airtable, Typeform) instead of owning a single high-performance bespoke CRM.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-cyan-400">03 // AI INVISIBILITY</div>
              <h3 className="font-bold text-white text-base">The Death of 10 Blue Links</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Ranking for keywords is no longer enough. If your site lacks Generative Engine Optimization (GEO), Perplexity and ChatGPT won't recommend you.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
              <div className="text-xs font-mono text-cyan-400">04 // REGULATORY AMBUSH</div>
              <h3 className="font-bold text-white text-base">Missed SECP & FBR Notices</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Ignoring statutory filings until bank accounts freeze or tax penalties erode 6 months of profit. We turn compliance into automated infrastructure.
              </p>
            </div>
          </div>
        </div>

        {/* Section 4: Who We Are For */}
        <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-8 sm:p-10 space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            4. We Are Not For Everyone
          </h2>
          <p className="text-slate-400">
            If you are looking for a $199 WordPress template, a Fiverr gig worker, or quick shortcuts that break under pressure, there are thousands of commodity agencies ready to take your money.
          </p>
          <p className="text-slate-300 font-medium">
            Treo Studios is for the business owner, founder, or enterprise executive who:
          </p>
          <div className="space-y-2 text-xs sm:text-sm font-mono">
            <div className="flex items-center gap-2 text-cyan-300">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Knows they have high revenue potential but feels trapped in operational admin</span>
            </div>
            <div className="flex items-center gap-2 text-cyan-300">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Refuses to accept brittle off-the-shelf tools that don't scale</span>
            </div>
            <div className="flex items-center gap-2 text-cyan-300">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Demands bulletproof corporate governance and automated tax e-filing</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom CTA */}
      <div className="mt-16 text-center space-y-4">
        <h3 className="font-display text-2xl font-bold text-white">
          Ready to engineer your sovereign stack?
        </h3>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => {
              sounds.playClick();
              onNavigate('/diagnostic');
            }}
            className="px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm shadow-[0_0_20px_rgba(0,210,255,0.3)] transition-all flex items-center gap-2"
          >
            <Zap className="w-4 h-4 fill-current" />
            <span>Scope Your Architecture</span>
          </button>
          <button
            onClick={() => {
              sounds.playClick();
              onNavigate('/contact');
            }}
            className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-mono text-sm transition-all"
          >
            Direct Executive Dispatch →
          </button>
        </div>
      </div>

    </div>
  );
};
