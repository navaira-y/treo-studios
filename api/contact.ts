// Vercel serverless function: POST /api/contact
// Sends (1) notification to the studio inbox and (2) confirmation to the visitor.
// Requires SMTP_* env vars (see SETUP.md). Never exposes SMTP credentials or stack traces.
import nodemailer from 'nodemailer';

const SERVICES = [
  'Help me work it out',
  'A website or redesign',
  'Software for our business',
  'AI & automation',
  'A new business or product',
];

// Keep addresses to a single, uncommented addr-spec; no angle brackets, commas,
// semicolons, parentheses or whitespace that could be reparsed as another recipient.
const EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,63}$/;
const MAX_BODY = 10_000; // bytes

// Simple in-memory rate limit: 5 requests / 10 min / IP (per serverless instance).
const hits = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  if (list.length >= 5) return true;
  list.push(now);
  hits.set(ip, list);
  return false;
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
}
// Strip CR/LF so user input can never inject email headers (subject / reply-to).
function oneLine(s: string): string {
  return s.replace(/[\r\n]+/g, ' ').trim();
}

function validate(body: any): { ok: boolean; errors?: Record<string, string>; data?: any } {
  const errors: Record<string, string> = {};
  const name = typeof body?.name === 'string' ? oneLine(body.name).slice(0, 80) : '';
  const email = typeof body?.email === 'string' ? oneLine(body.email).slice(0, 120) : '';
  const phone = typeof body?.phone === 'string' ? oneLine(body.phone).slice(0, 40) : '';
  const service = typeof body?.service === 'string' && SERVICES.includes(body.service) ? body.service : SERVICES[0];
  const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 2000) : '';

  if (name.length < 2) errors.name = 'Please tell us your name.';
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (phone && phone.replace(/\D/g, '').length < 7) errors.phone = 'Please check your phone number, or leave it blank.';
  if (message.length < 10) errors.message = 'Tell us a little about what you have in mind (10+ characters).';

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, data: { name, email, phone, service, message } };
}

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  const ip = (req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').toString().split(',')[0].trim();
  if (rateLimited(ip)) {
    res.status(429).json({ ok: false, error: 'Too many requests. Please try again in a few minutes.' });
    return;
  }

  // Body may arrive parsed (Vercel) or raw — handle both, enforce size.
  let body = req.body;
  try {
    if (typeof body === 'string') {
      if (body.length > MAX_BODY) throw new Error('too-large');
      body = JSON.parse(body);
    } else if (body && JSON.stringify(body).length > MAX_BODY) {
      throw new Error('too-large');
    }
  } catch {
    res.status(400).json({ ok: false, error: 'Invalid request.' });
    return;
  }
  if (!body || typeof body !== 'object') {
    res.status(400).json({ ok: false, error: 'Invalid request.' });
    return;
  }

  // Honeypot: real users never fill this hidden field.
  if (body.website) {
    res.status(200).json({ ok: true }); // pretend success to bots
    return;
  }

  const { ok, errors, data } = validate(body);
  if (!ok) {
    res.status(400).json({ ok: false, errors });
    return;
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO) {
    console.error('SMTP not configured');
    res.status(503).json({ ok: false, error: 'Email service is not configured yet. Please email us directly.' });
    return;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    disableFileAccess: true,
    disableUrlAccess: true,
  });

  const subject = `New enquiry: ${data.service} — ${data.name}`;
  const textBody = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : null,
    `Looking for: ${data.service}`,
    '',
    data.message,
  ].filter(Boolean).join('\n');

  const htmlBody = `<p><strong>Name:</strong> ${esc(data.name)}<br/>
<strong>Email:</strong> ${esc(data.email)}<br/>
${data.phone ? `<strong>Phone:</strong> ${esc(data.phone)}<br/>` : ''}<strong>Looking for:</strong> ${esc(data.service)}</p>
<p>${esc(data.message).replace(/\n/g, '<br/>')}</p>`;

  try {
    // 1) Notification to the studio
    await transporter.sendMail({
      from: MAIL_FROM || SMTP_USER,
      to: MAIL_TO,
      replyTo: data.email,
      subject,
      text: textBody,
      html: htmlBody,
    });
    // 2) Confirmation to the visitor
    await transporter.sendMail({
      from: MAIL_FROM || SMTP_USER,
      to: data.email,
      replyTo: MAIL_TO,
      subject: 'Thanks — we got your message | Treo Studios',
      text: `Hi ${data.name},\n\nThanks for getting in touch. We have received your message about "${data.service}" and will reply within 1 business day.\n\nIf it is urgent, you can also WhatsApp us on +61 478 509 964.\n\n— Treo Studios`,
      html: `<p>Hi ${esc(data.name)},</p><p>Thanks for getting in touch. We have received your message about &ldquo;${esc(data.service)}&rdquo; and will reply within 1 business day.</p><p>If it is urgent, WhatsApp us on +61 478 509 964.</p><p>— Treo Studios</p>`,
    });
  } catch (err) {
    console.error('Mail send failed', err instanceof Error ? err.message : err);
    res.status(502).json({ ok: false, error: 'We could not send your message right now. Please email us directly.' });
    return;
  }

  res.status(200).json({ ok: true });
}
