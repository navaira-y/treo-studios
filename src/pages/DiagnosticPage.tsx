import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Zap, 
  Check, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  Copy, 
  FileCheck, 
  Terminal, 
  RefreshCw, 
  Clock 
} from 'lucide-react';
import { sounds } from '../utils/sound';

interface DiagnosticPageProps {
  onNavigate: (page: string) => void;
  onSetBrief?: (brief: string) => void;
}

export const DiagnosticPage: React.FC<DiagnosticPageProps> = ({ onNavigate, onSetBrief }) => {
  // Selections
  const [selectedFront, setSelectedFront] = useState<string[]>([
    'web-app',
    'geo-engine',
  ]);
  const [selectedMachinery, setSelectedMachinery] = useState<string[]>([
    'custom-crm',
  ]);
  const [selectedCompliance, setSelectedCompliance] = useState<string[]>([
    'secp-annual',
    'fbr-tax',
  ]);

  const [companyStage, setCompanyStage] = useState<'scaling' | 'enterprise' | 'established'>('scaling');
  const [copied, setCopied] = useState(false);

  const frontOptions = [
    { id: 'web-app', label: 'Bespoke Next.js / React Web App', desc: 'Sub-second edge rendered portal or product' },
    { id: 'mobile-app', label: 'Cross-Platform Flutter Mobile App', desc: 'Native iOS & Android with 60FPS fluid UI' },
    { id: 'shopify-plus', label: 'Shopify Plus / Headless Commerce', desc: 'High-volume checkout without plugin drag' },
    { id: 'wordpress-vip', label: 'Enterprise WordPress / Headless CMS', desc: 'High-security editorial architecture' },
    { id: 'geo-engine', label: 'Generative Engine Optimization (GEO)', desc: 'AI answer engine citation for Perplexity & ChatGPT' },
    { id: 'ui-ux-design', label: 'Cognitive UI/UX Design System', desc: 'Figma token library & conversion prototypes' },
  ];

  const machineryOptions = [
    { id: 'custom-crm', label: 'Bespoke CRM & Lead Pipeline', desc: 'Own your customer data without SaaS seat limits' },
    { id: 'client-portal', label: 'Encrypted Client Extranet & Vault', desc: 'Role-based access, document signoffs, statements' },
    { id: 'erp-sync', label: 'Multi-Warehouse & ERP Integrations', desc: 'Real-time stock syncing and inventory dispatch' },
    { id: 'automations', label: 'Webhook Pipelines & Alert Bots', desc: 'Instant WhatsApp / Slack / Email triggers' },
  ];

  const complianceOptions = [
    { id: 'secp-annual', label: 'SECP Annual Statutory Returns (Form A / 29)', desc: 'Audit-ready corporate standing & director records' },
    { id: 'fbr-tax', label: 'FBR Iris Corporate Income Tax E-Filing', desc: 'Tax return optimization and NTN structuring' },
    { id: 'sales-tax', label: 'Monthly Sales Tax (Annexure-C & STRN)', desc: 'Reconciled e-filing with zero penalty exposure' },
    { id: 'digital-pos', label: 'FBR Digital POS & Invoicing API Hook', desc: 'Automated QR-stamped invoice reporting' },
  ];

  const toggleSelection = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    id: string
  ) => {
    sounds.playClick();
    if (list.includes(id)) {
      setList(list.filter((x) => x !== id));
    } else {
      setList([...list, id]);
    }
  };

  // Calculations
  const totalModules = selectedFront.length + selectedMachinery.length + selectedCompliance.length;
  const estimatedVelocity = Math.min(100, Math.round(50 + totalModules * 5.5));
  const estimatedShieldIndex = Math.min(100, Math.round(selectedCompliance.length * 25));
  const estimatedTimeline = totalModules <= 3 ? '4–6 Weeks' : totalModules <= 6 ? '7–10 Weeks' : '10–14 Weeks';

  const generateBriefSummary = () => {
    const frontLabels = frontOptions.filter((o) => selectedFront.includes(o.id)).map((o) => o.label);
    const machLabels = machineryOptions.filter((o) => selectedMachinery.includes(o.id)).map((o) => o.label);
    const compLabels = complianceOptions.filter((o) => selectedCompliance.includes(o.id)).map((o) => o.label);

    return `TREO SOVEREIGN ARCHITECTURE SCOPE BRIEF
Company Maturity: ${companyStage.toUpperCase()}
Calculated Velocity: ${estimatedVelocity}%
Regulatory Shield Index: ${estimatedShieldIndex}%
Estimated Production Timeline: ${estimatedTimeline}

1. SURFACE ENGINEERING:
${frontLabels.length ? frontLabels.map((l) => ` - ${l}`).join('\n') : ' - None selected'}

2. OPERATIONAL MACHINERY:
${machLabels.length ? machLabels.map((l) => ` - ${l}`).join('\n') : ' - None selected'}

3. REGULATORY E-FILING & COMPLIANCE:
${compLabels.length ? compLabels.map((l) => ` - ${l}`).join('\n') : ' - None selected'}
`;
  };

  const handleTransferToDispatch = () => {
    sounds.playSuccess();
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00F0FF', '#38BDF8', '#2563EB', '#ffffff'],
    });

    const brief = generateBriefSummary();
    if (onSetBrief) {
      onSetBrief(brief);
    }
    // Navigate to contact with brief
    setTimeout(() => {
      onNavigate('/contact');
    }, 400);
  };

  const handleCopy = () => {
    sounds.playClick();
    navigator.clipboard.writeText(generateBriefSummary());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative min-h-screen pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Background ambient lighting */}
      <div className="absolute top-20 left-1/3 w-[600px] h-[300px] bg-cyan-600/10 blur-[130px] pointer-events-none rounded-full" />

      {/* Header */}
      <div className="max-w-3xl mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 font-mono text-xs">
          <Zap className="w-3.5 h-3.5" />
          <span>INTERACTIVE ARCHITECTURE CONFIGURATOR</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Treo Scope Architect & Diagnostic
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Instead of guessing which services to buy, configure your organization’s digital front, operational machinery, and corporate compliance needs. Generate a structured enterprise brief in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 8 Cols: The Architectural Matrix */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Company Maturity Level */}
          <div className="p-6 rounded-3xl bg-slate-950/80 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-slate-400">ORGANIZATION MATURITY:</span>
              <span className="text-cyan-400">STAGE SELECTOR</span>
            </div>
            <div className="grid grid-cols-3 gap-3 font-mono text-xs">
              {[
                { id: 'scaling', label: 'High-Growth Scaling', desc: '$200k - $2M GMV' },
                { id: 'enterprise', label: 'Enterprise Holding', desc: '$2M - $20M GMV' },
                { id: 'established', label: 'Market Leader', desc: 'National / Cross-Border' },
              ].map((stage) => (
                <button
                  key={stage.id}
                  onClick={() => {
                    sounds.playClick();
                    setCompanyStage(stage.id as any);
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    companyStage === stage.id
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_15px_rgba(0,210,255,0.2)]'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="font-bold">{stage.label}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{stage.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Section 1: Surface Engineering */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <h3 className="font-display text-lg font-bold text-white">
                  01. Surface Engineering & Digital Front
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-400">
                {selectedFront.length} selected
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {frontOptions.map((opt) => {
                const isSelected = selectedFront.includes(opt.id);
                return (
                  <div
                    key={opt.id}
                    onClick={() => toggleSelection(selectedFront, setSelectedFront, opt.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 select-none ${
                      isSelected
                        ? 'bg-cyan-950/40 border-cyan-400/80 shadow-[0_0_15px_rgba(0,210,255,0.15)]'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-medium text-xs sm:text-sm text-white">
                        {opt.label}
                      </div>
                      <div
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-cyan-400 border-cyan-400 text-slate-950'
                            : 'border-slate-700 bg-slate-900'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 font-mono">{opt.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Operational Machinery */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
                <h3 className="font-display text-lg font-bold text-white">
                  02. Internal Machinery & Custom Portals
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-400">
                {selectedMachinery.length} selected
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {machineryOptions.map((opt) => {
                const isSelected = selectedMachinery.includes(opt.id);
                return (
                  <div
                    key={opt.id}
                    onClick={() => toggleSelection(selectedMachinery, setSelectedMachinery, opt.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 select-none ${
                      isSelected
                        ? 'bg-blue-950/40 border-blue-400/80 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-medium text-xs sm:text-sm text-white">
                        {opt.label}
                      </div>
                      <div
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-blue-400 border-blue-400 text-slate-950'
                            : 'border-slate-700 bg-slate-900'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 font-mono">{opt.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 3: Regulatory & SECP/FBR Compliance */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <h3 className="font-display text-lg font-bold text-white">
                  03. Pakistan SECP & FBR E-Filing Shield
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-400">
                {selectedCompliance.length} selected
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {complianceOptions.map((opt) => {
                const isSelected = selectedCompliance.includes(opt.id);
                return (
                  <div
                    key={opt.id}
                    onClick={() => toggleSelection(selectedCompliance, setSelectedCompliance, opt.id)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 select-none ${
                      isSelected
                        ? 'bg-emerald-950/40 border-emerald-400/80 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-medium text-xs sm:text-sm text-white">
                        {opt.label}
                      </div>
                      <div
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-emerald-400 border-emerald-400 text-slate-950'
                            : 'border-slate-700 bg-slate-900'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 font-mono">{opt.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right 4 Cols: Live Telemetry & Blueprint Output Card */}
        <div className="lg:col-span-4 sticky top-28 space-y-6">
          <div className="rounded-3xl border border-cyan-500/30 bg-slate-950/90 backdrop-blur-2xl p-6 shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="font-mono text-xs text-white font-bold">
                  SCOPE TELEMETRY
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-500/30">
                ACTIVE
              </span>
            </div>

            {/* Metrics */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center text-xs font-mono mb-1">
                  <span className="text-slate-400">System Velocity Score</span>
                  <span className="text-cyan-400 font-bold">{estimatedVelocity}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
                    style={{ width: `${estimatedVelocity}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs font-mono mb-1">
                  <span className="text-slate-400">Regulatory Shield Index</span>
                  <span className="text-emerald-400 font-bold">{estimatedShieldIndex}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
                    style={{ width: `${estimatedShieldIndex}%` }}
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-cyan-400" />
                  Estimated Timeline
                </span>
                <span className="text-white font-bold">{estimatedTimeline}</span>
              </div>
            </div>

            {/* Structured Scope Summary Preview */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-400">ARCHITECTURE SPEC</span>
                <button
                  onClick={handleCopy}
                  className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[10px] text-slate-400 max-h-36 overflow-y-auto whitespace-pre-line leading-relaxed">
                {generateBriefSummary()}
              </div>
            </div>

            {/* Direct Dispatch CTA */}
            <div className="space-y-2 pt-2">
              <button
                onClick={handleTransferToDispatch}
                className="w-full py-3.5 px-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-display font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(0,210,255,0.35)] transition-all flex items-center justify-center gap-2"
              >
                <span>Dispatch Brief To Studio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[10px] text-center font-mono text-slate-500">
                Prepopulates executive review under confidential NDA.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
