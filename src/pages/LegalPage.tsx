import React from 'react';
import { SITE } from '../config/site';

export const PrivacyPage: React.FC = () => (
  <div className="treo-page">
    <div className="studio-container treo-legal">
      <span className="editorial-kicker">PRIVACY</span>
      <h1>Privacy policy</h1>
      <p className="treo-legal-date">Last updated: 25 December 2026</p>
      <div className="treo-legal-copy">
        <p>We collect only what you choose to send us through the contact form, email, WhatsApp or the booking page. That can include your name, email address, phone number if you provide it, company name, company website, the service you are interested in, your message and appointment details.</p>
        <p>We use this information to reply to your enquiry, prepare for and arrange a call, and deliver work you engage us for. We do not sell your information, and we do not add you to marketing lists without your consent.</p>
        <p>Bookings are made through Google Calendar, and calls use Google Meet. Google processes the booking and meeting details needed to provide those services. Contact form submissions are sent by email to {SITE.email}, and Gmail processes those messages to deliver them. Vercel hosts this website.</p>
        <p>We use Vercel Analytics to understand aggregate website usage, such as pages visited and technical visit information. We do not use advertising trackers.</p>
        <p>If you would like us to delete your enquiry or booking details, email {SITE.email} and we will remove them, subject to any records we need to keep for a legitimate business purpose.</p>
        <p>Questions about this policy: {SITE.email}.</p>
      </div>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="treo-page">
    <div className="studio-container treo-legal">
      <span className="editorial-kicker">TERMS</span>
      <h1>Terms of use</h1>
      <p className="treo-legal-date">Last updated: 25 December 2026</p>
      <div className="treo-legal-copy">
        <p>Content on this site describes the services Treo Studios offers. Project examples marked as sample data or illustrative are examples of capability and approach, not client results or measured performance claims.</p>
        <p>Prices shown are starting points in AUD for a focused first version. A fixed quote for your project is agreed in writing before work begins and is the price that applies to the agreed scope.</p>
        <p>Work is delivered under a written proposal covering scope, payment stages, ownership of the delivered work, third-party licences, support and maintenance. Nothing on this site creates a contract until a proposal is accepted.</p>
        <p>Questions about these terms: {SITE.email}.</p>
      </div>
    </div>
  </div>
);
