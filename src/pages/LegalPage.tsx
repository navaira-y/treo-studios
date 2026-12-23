import React from 'react';
import { SITE } from '../config/site';

export const PrivacyPage: React.FC = () => (
  <div className="studio-container py-32 max-w-3xl">
    <span className="editorial-kicker">PRIVACY</span>
    <h1 className="section-title mt-3">Privacy policy</h1>
    <p className="mt-3 text-sm text-slate-500">Last updated: 23 December 2026</p>
    <div className="mt-6 space-y-4 text-slate-700 leading-relaxed">
      <p>We collect only what you choose to send us through the contact form, WhatsApp or a booking link: your name, email, phone (if you provide it), the service you are interested in, your message and the appointment details you share.</p>
      <p>We use this information to reply to your enquiry, arrange a call and deliver the work you engage us for. We do not sell your information, and we do not add you to marketing lists without your consent.</p>
      <p>Contact form submissions are sent by email to {SITE.email}. Gmail processes that data to deliver the messages. Vercel hosts this website, and your chosen calendar provider processes booking details. These providers process information only to provide their services.</p>
      <p>We use Vercel Analytics to understand aggregate website usage, such as pages visited and technical visit information. We do not use advertising trackers. If you would like us to delete your enquiry or booking details, email {SITE.email} and we will remove them, subject to any records we need to keep for a legitimate business purpose.</p>
      <p>Questions about this policy: {SITE.email}.</p>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="studio-container py-32 max-w-3xl">
    <span className="editorial-kicker">TERMS</span>
    <h1 className="section-title mt-3">Terms of use</h1>
    <p className="mt-3 text-sm text-slate-500">Last updated: 23 December 2026</p>
    <div className="mt-6 space-y-4 text-slate-700 leading-relaxed">
      <p>Content on this site describes the services Treo Studios offers. Project examples marked &ldquo;sample data&rdquo; or &ldquo;illustrative&rdquo; are concepts, not client results or measured performance claims.</p>
      <p>Prices shown are starting points in AUD. A fixed quote for your project is agreed in writing before work begins and is the price that applies. Typical timelines are estimates until your scope and schedule are confirmed.</p>
      <p>Work is delivered under a written proposal covering scope, timeline, payment stages, ownership of the delivered work, third-party licences, support and maintenance. Nothing on this site creates a contract until a proposal is accepted.</p>
      <p>Questions about these terms: {SITE.email}.</p>
    </div>
  </div>
);
