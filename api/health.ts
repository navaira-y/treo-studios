// GET /api/health — confirms the backend is deployed and SMTP is configured (no secrets leaked).
export default function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); res.status(405).json({ ok: false }); return; }
  const configured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.MAIL_TO);
  res.status(200).json({ ok: true, mailConfigured: configured });
}
