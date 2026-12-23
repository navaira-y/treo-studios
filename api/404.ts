// JSON response for unknown API routes. Valid API functions are matched by Vercel first.
export default function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.status(404).json({ ok: false, error: 'API route not found.' });
}
