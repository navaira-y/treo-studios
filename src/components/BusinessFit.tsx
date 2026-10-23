import React from 'react';
import { ArrowDown, ArrowUpRight, Check, FileText, MessageSquare, Workflow } from 'lucide-react';
import { Reveal } from './Reveal';

export const BusinessFit: React.FC<{ onNavigate: (path: string) => void }> = ({ onNavigate }) => (
  <section id="services" className="business-fit scroll-mt-24" aria-labelledby="services-heading">
    <div className="studio-container">
      <div className="section-eyebrow"><span>01 / BUILT AROUND YOUR BUSINESS</span></div>
      <div className="business-fit-grid">
        <div className="business-fit-copy">
          <Reveal><h2 id="services-heading">Less chasing.<br /><span className="peach-underline">More getting done.</span></h2></Reveal>
          <Reveal delay={100}><p>Chasing updates. Finding the right file. Entering the same details again. Work around the work takes time from your customers and your team.</p>
            <p>We find where things get stuck, then build or improve the systems, websites and connections around the way your business works.</p>
          </Reveal>
          <a href="#process" className="studio-text-link">See how we approach it <ArrowUpRight size={19} /></a>
        </div>
        <Reveal className="workflow-board" delay={140}>
          <div className="board-heading"><span>A FAMILIAR STARTING POINT</span><span aria-hidden="true">↗</span></div>
          <div className="scattered-work" aria-label="Disconnected enquiries, records and updates">
            <div className="work-note note-one"><MessageSquare size={19} /><strong>“Any update?”</strong><small>Another message to chase.</small></div>
            <div className="work-note note-two"><FileText size={19} /><strong>Records_final_v3</strong><small>Which version is right?</small></div>
            <div className="work-note note-three"><span className="note-check">✓</span><strong>Enter it. Again.</strong><small>Same detail. Different tool.</small></div>
          </div>
          <div className="workflow-connector"><span /><ArrowDown size={26} /><span /></div>
          <div className="connected-work">
            <div className="connected-heading"><Workflow size={23} /><span>A clearer way to work</span><span className="live-dot" /></div>
            <div className="connected-steps">{['Enquiry', 'Assigned', 'Updated'].map(label => <span key={label}><Check size={13} />{label}</span>)}</div>
            <p>The right information. A clear next step.</p>
          </div>
          <div className="board-footer"><span>DISCONNECTED → CONNECTED</span><span>Illustrative workflow</span></div>
        </Reveal>
      </div>
      <div className="founder-footnote">
        <span className="founder-symbol" aria-hidden="true">↗</span>
        <div><h3>Starting something new?</h3><p>We can help plan your first version and build its website, store or product.</p></div>
        <button type="button" onClick={() => onNavigate('/contact')}>Let’s talk about it <ArrowUpRight size={18} /></button>
      </div>
    </div>
  </section>
);
