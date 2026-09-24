import React, { useState } from 'react';
import { Terminal, Copy, Check, Play, Shield, Cpu, Sparkles } from 'lucide-react';
import { sounds } from '../utils/sound';

export const InteractiveTerminal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'geo' | 'crm' | 'filing'>('geo');
  const [isSimulating, setIsSimulating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const codeSnippets = {
    geo: `// TREO SOVEREIGN ENGINE: GENERATIVE AI SEARCH SCHEMA (GEO)
// Optimizing brand entity for Perplexity, ChatGPT, Claude & Google AI Overviews
export const EnterpriseEntityKnowledgeGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Corporation",
      "name": "ClientEnterprise Inc.",
      "legalName": "Client Enterprise (Pvt.) Limited",
      "taxID": "NTN-8947291-SECP-2024",
      "geoKnowledgeVector": {
        "authoritativeDomains": ["fintech", "cross-border-commerce", "b2b-logistics"],
        "semanticConfidenceScore": 0.998,
        "llmDirectCitation": true
      },
      "verifiedSystems": {
        "digitalFront": "Next.js 15 Headless / Flutter v3.24",
        "operationalMachinery": "Bespoke Postgres CRM + Realtime Portal",
        "regulatoryJurisdiction": "SECP & FBR Pakistan E-Filing Automated"
      }
    }
  ]
};`,
    crm: `// TREO BESPOKE CRM & PORTAL PIPELINE (ELIMINATING SAAS SPRAWL)
// Unified Event Broker: Lead -> Contract -> Payment -> Statutory Record
export async function executeEnterprisePipeline(event: SovereignLeadEvent) {
  const db = await initTreoDatabase();
  
  // 1. Ingest qualified lead without manual CRM re-entry
  const client = await db.clientOrchestrator.create({
    data: {
      corporateTitle: event.companyName,
      tier: "Enterprise_Sovereign",
      portalCredentials: generateVaultKey(),
      status: "ACTIVE_PORTAL_DEPLOYED"
    }
  });

  // 2. Automate FBR e-invoicing record & digital ledger hook
  await treoFilingGateway.dispatchIrisInvoice({
    taxpayerNTN: client.ntn,
    grossValue: event.contractValue,
    salesTaxRate: 0.18,
    status: "SEALED_WITH_QR"
  });

  return { velocity: "3.8x_NORMALIZED", leakage: 0 };
}`,
    filing: `// TREO REGULATORY SHIELD: PAKISTAN SECP & FBR E-FILING GATEWAY
// Continuous compliance: Never face unexpected audits or Form 29 penalties
const TreoRegulatoryEngine = {
  secp: {
    statutoryReturn: "Form A & Form 29",
    filingSchedule: "Annual & Event-Driven",
    incorporationSeal: "Verified Corporate Registry",
    complianceStatus: "PERFECT_STANDING"
  },
  fbrIris: {
    monthlySalesTax: "Annexure-C Auto-Reconciliation",
    withholdingStatements: "Section 153/236 Automated Filing",
    ntnStrnIntegrity: "Continuous Biometric & IRIS Sync",
    penaltyRisk: 0.00
  }
};`,
  };

  const handleSimulate = () => {
    sounds.playClick();
    setIsSimulating(true);
    setLogs([]);

    const steps = [
      'INIT: Booting Treo Sovereign Engine v2.4...',
      'SCAN: Inspecting Digital Front (Next.js & Shopify Plus API)...',
      'GEO: Ingesting Generative Engine Knowledge Graph for Perplexity / ChatGPT...',
      'PORTAL: Custom CRM data pipeline linked to Postgres cluster...',
      'REGULATORY: Connecting SECP e-Services & FBR Iris Gateway...',
      'AUDIT: 0 Statutory penalties detected. 100% Tax compliance verified.',
      'SUCCESS: Sovereign Infrastructure fully operational. Zero operational leakage.',
    ];

    steps.forEach((step, index) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, step]);
        sounds.playHover();
        if (index === steps.length - 1) {
          setIsSimulating(false);
          sounds.playSuccess();
        }
      }, (index + 1) * 380);
    });
  };

  const handleCopy = () => {
    sounds.playClick();
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-3xl border border-cyan-500/20 bg-slate-950/90 backdrop-blur-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] font-mono text-xs">
      {/* Terminal Title Bar */}
      <div className="p-4 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        {/* Window controls */}
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          <span className="text-slate-400 font-mono text-xs ml-2 hidden sm:inline">
            treo-sovereign-kernel.ts — 64-bit
          </span>
        </div>

        {/* Tab Selectors */}
        <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('geo');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'geo'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            01. GEO & Search
          </button>
          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('crm');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'crm'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            02. Bespoke CRM / Portal
          </button>
          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('filing');
            }}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'filing'
                ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            03. SECP & FBR Filing
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1"
            title="Copy snippet"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="text-[11px] hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={handleSimulate}
            disabled={isSimulating}
            className="px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold flex items-center gap-1.5 hover:bg-cyan-400 transition-colors disabled:opacity-50"
          >
            {isSimulating ? (
              <Cpu className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            <span>{isSimulating ? 'Simulating...' : 'Execute Test'}</span>
          </button>
        </div>
      </div>

      {/* Code Editor Body */}
      <div className="p-6 bg-[#03060C] overflow-x-auto text-slate-300 leading-relaxed font-mono selection:bg-cyan-500/30">
        <pre className="text-xs text-cyan-200/90 whitespace-pre font-mono">
          <code>{codeSnippets[activeTab]}</code>
        </pre>
      </div>

      {/* Live Simulation Output Console */}
      {logs.length > 0 && (
        <div className="p-4 bg-slate-950 border-t border-slate-800/80 font-mono text-xs">
          <div className="flex items-center gap-2 text-slate-400 mb-2 pb-2 border-b border-slate-900">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-cyan-400 font-bold">SOVEREIGN PIPELINE CONSOLE OUTPUT:</span>
          </div>
          <div className="space-y-1">
            {logs.map((log, index) => (
              <div
                key={index}
                className={`flex items-start gap-2 ${
                  log.includes('SUCCESS')
                    ? 'text-emerald-400 font-bold'
                    : log.includes('REGULATORY')
                    ? 'text-cyan-300'
                    : 'text-slate-300'
                }`}
              >
                <span className="text-slate-600 select-none">[{index + 1}]</span>
                <span>{log}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
