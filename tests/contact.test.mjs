// Builder test: security + backend checks for /api/contact and /api/health
// Run: node --experimental-strip-types tests/contact.test.mjs
import handler from '../api/contact.ts';
import health from '../api/health.ts';
import nodemailer from 'nodemailer';

let pass = 0, fail = 0;
function check(name, cond, extra = '') {
  if (cond) { pass++; console.log(`  PASS ${name}`); }
  else { fail++; console.log(`  FAIL ${name} ${extra}`); }
}
function mockRes() {
  return {
    statusCode: 0, body: null, headers: {},
    setHeader(k, v) { this.headers[k] = v; },
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; return this; },
  };
}
const req = (method, body, ip = '1.2.3.4') => ({ method, body, headers: { 'x-forwarded-for': ip }, socket: {} });

console.log('== /api/contact ==');
// 1. GET rejected
let r = mockRes(); await handler(req('GET', {}), r);
check('GET returns 405', r.statusCode === 405, `got ${r.statusCode}`);

// 2. Invalid email -> 400 with field errors, no stack leak
r = mockRes(); await handler(req('POST', { name: 'Test User', email: 'not-an-email', message: 'Hello, I need a website please.' }), r);
check('bad email returns 400', r.statusCode === 400 && r.body.errors?.email, JSON.stringify(r.body));
check('no stack/secret leak in 400', !JSON.stringify(r.body).includes('SMTP') && !JSON.stringify(r.body).includes('at '));

r = mockRes(); await handler(req('POST', { name: 'Test User', email: 'visitor@example.com(Bcc:victim)', message: 'Hello, I need a website please.' }, '4.4.4.4'), r);
check('commented recipient is rejected', r.statusCode === 400 && !!r.body.errors?.email);

// 3. Short message -> 400
r = mockRes(); await handler(req('POST', { name: 'Test User', email: 'a@b.com', message: 'hi' }), r);
check('short message returns 400', r.statusCode === 400 && !!r.body.errors?.message);

// 4. Honeypot filled -> fake 200 (bots get no info)
r = mockRes(); await handler(req('POST', { name: 'Bot', email: 'bot@spam.com', message: 'spam spam spam spam', website: 'http://spam.example' }), r);
check('honeypot returns fake 200', r.statusCode === 200 && r.body.ok === true);

// 5. Valid but SMTP not configured -> 503, no crash, no leak
delete process.env.SMTP_HOST; delete process.env.SMTP_USER; delete process.env.SMTP_PASS; delete process.env.MAIL_TO;
r = mockRes(); await handler(req('POST', { name: 'Test User', email: 'visitor@example.com', message: 'Hello, I need a website for my shop.' }), r);
check('valid + no SMTP returns 503', r.statusCode === 503, `got ${r.statusCode} ${JSON.stringify(r.body)}`);
check('503 does not leak credentials', !JSON.stringify(r.body).includes('SMTP_PASS'));

// 6. Header injection attempt in name -> stripped, still reaches validation (503 not 500)
r = mockRes(); await handler(req('POST', { name: 'Evil\r\nBcc: victim@x.com', email: 'visitor@example.com', message: 'Hello, I need a website for my shop.' }), r);
check('CRLF in name does not crash (503, not 500)', r.statusCode === 503, `got ${r.statusCode}`);

// 7. XSS payload in message -> accepted as data (escaped at send time), no crash
r = mockRes(); await handler(req('POST', { name: 'Test', email: 'visitor@example.com', message: '<script>alert(1)</script> Hello there, need help.' }, '2.2.2.2'), r);
check('XSS payload handled safely (503, not 500)', r.statusCode === 503, `got ${r.statusCode}`);

// 8. Oversized body -> 400
r = mockRes(); await handler(req('POST', { name: 'Test', email: 'a@b.com', message: 'x'.repeat(20000) }, '3.3.3.3'), r);
check('oversized body rejected', r.statusCode === 400, `got ${r.statusCode}`);

// 9. Rate limit: 6th request from same IP in window -> 429
let last = null;
for (let i = 0; i < 6; i++) { last = mockRes(); await handler(req('POST', { name: 'Test User', email: 'bad', message: 'hi' }, '9.9.9.9'), last); }
check('rate limit kicks in (429)', last.statusCode === 429, `got ${last.statusCode}`);

// 10. Fake SMTP configured but unreachable -> 502, no internal error leak
process.env.SMTP_HOST = '127.0.0.1'; process.env.SMTP_PORT = '59999';
process.env.SMTP_USER = 'test@example.com'; process.env.SMTP_PASS = 'fake'; process.env.MAIL_TO = 'owner@example.com';
r = mockRes(); await handler(req('POST', { name: 'Test User', email: 'visitor@example.com', message: 'Hello, I need a website for my shop.' }, '5.5.5.5'), r);
check('unreachable SMTP returns 502', r.statusCode === 502, `got ${r.statusCode}`);
check('502 does not leak SMTP details', !JSON.stringify(r.body).includes('59999') && !JSON.stringify(r.body).includes('fake'));

console.log('== /api/health ==');
r = mockRes(); await health(req('GET', {}), r);
check('health returns ok + mailConfigured flag, no secrets', r.statusCode === 200 && r.body.ok === true && typeof r.body.mailConfigured === 'boolean' && !JSON.stringify(r.body).includes('fake'));

console.log('== successful enquiry / exactly two emails ==');
const originalCreateTransport = nodemailer.createTransport;
const sent = [];
nodemailer.createTransport = () => ({ sendMail: async (mail) => { sent.push(mail); return { messageId: 'test-message' }; } });
process.env.SMTP_HOST = 'smtp.test';
process.env.SMTP_PORT = '587';
process.env.SMTP_USER = 'treostudios@gmail.com';
process.env.SMTP_PASS = 'test-app-password';
process.env.MAIL_FROM = 'Treo Studios <treostudios@gmail.com>';
process.env.MAIL_TO = 'treostudios@gmail.com';
r = mockRes();
await handler(req('POST', { name: 'Test User', email: 'visitor@example.com', phone: '', service: 'A website or redesign', message: '<script>alert(1)</script> Hello, I need a website for my shop.' }, '7.7.7.7'), r);
check('valid enquiry returns 200', r.statusCode === 200 && r.body.ok === true, JSON.stringify(r.body));
check('exactly two emails sent', sent.length === 2, `sent ${sent.length}`);
check('first email is studio notification', sent[0]?.to === 'treostudios@gmail.com' && sent[0]?.replyTo === 'visitor@example.com');
check('second email is visitor confirmation', sent[1]?.to === 'visitor@example.com' && sent[1]?.replyTo === 'treostudios@gmail.com');
check('both emails use the studio Gmail account', sent.every(mail => mail.from.includes('treostudios@gmail.com')));
check('user HTML is escaped', !sent[0]?.html.includes('<script>') && sent[0]?.html.includes('&lt;script&gt;'));
check('subject has no header injection', !sent[0]?.subject.includes('\\r') && !sent[0]?.subject.includes('\\n'));
nodemailer.createTransport = originalCreateTransport;

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
