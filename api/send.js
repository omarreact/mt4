'use strict';
/**
 * POST /api/send  — receives the site's contact, quote and subscribe forms and
 * sends them by email through Google SMTP (Gmail / Google Workspace).
 *
 * Environment variables (set them in Vercel → Project → Settings → Environment Variables):
 *   SMTP_USER  the Gmail / Workspace address that sends the mail (e.g. you@gmail.com)
 *   SMTP_PASS  a Google *App Password* for that account (16 characters, 2-Step Verification required)
 *   MAIL_TO    where enquiries are delivered (optional, defaults to SMTP_USER)
 *   SMTP_HOST  optional, default smtp.gmail.com
 *   SMTP_PORT  optional, default 465
 */
const nodemailer = require('nodemailer');

const SERVICES = [
  'MT4 Grey Label', 'MT5 Grey Label', 'MT4 White Label', 'MT5 White Label', 'Admin License',
  'Turnkey Brokerage', 'Forex CRM', 'Liquidity', 'Trading Platforms', 'Company and License',
  'Branding and Marketing', 'Not sure yet',
];
const BUDGETS = ['Prefer to discuss', 'Lean setup', 'Full stack', 'Admin or multi-brand'];
const MAX = { name: 100, email: 254, phone: 40, country: 80, company: 120, service: 80, budget: 60, message: 4000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s().-]{5,39}$/;

const FORMS = {
  'contact-form': { subject: 'New contact message', fields: ['name', 'email', 'phone', 'country', 'company', 'message'], required: ['name', 'email', 'country', 'message', 'consent'] },
  'quote-form': { subject: 'New quote request', fields: ['name', 'email', 'phone', 'country', 'company', 'service', 'budget', 'message'], required: ['name', 'email', 'country', 'service', 'message', 'consent'] },
  'subscribe-form': { subject: 'New guide subscriber', fields: ['email'], required: ['email'] },
};
const LABELS = { name: 'Name', email: 'Email', phone: 'Phone', country: 'Country', company: 'Company', service: 'Service', budget: 'Budget', message: 'Message' };

const hits = new Map(); // best-effort per-instance rate limit
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 6;
}

const oneLine = (v) => String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').trim();
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function validate(spec, body) {
  const errors = {};
  const clean = {};
  for (const f of spec.fields) {
    const raw = body[f];
    let v = typeof raw === 'string' ? raw.trim() : '';
    if (f !== 'message') v = oneLine(v);
    if (v.length > MAX[f]) { errors[f] = 'This is too long.'; continue; }
    clean[f] = v;
    if (spec.required.includes(f) && !v) { errors[f] = 'This field is required.'; continue; }
    if (!v) continue;
    if (f === 'email' && !EMAIL_RE.test(v)) errors[f] = 'Enter a valid email address.';
    if (f === 'phone' && !PHONE_RE.test(v)) errors[f] = 'Enter a valid phone number.';
    if (f === 'service' && !SERVICES.includes(v)) errors[f] = 'Choose a service from the list.';
    if (f === 'budget' && !BUDGETS.includes(v)) errors[f] = 'Choose a budget from the list.';
    if (f === 'message' && v.length < 10) errors[f] = 'Please write at least 10 characters.';
  }
  if (spec.required.includes('consent') && !(body.consent === true || body.consent === 'on' || body.consent === 'true')) {
    errors.consent = 'Please accept the privacy policy.';
  }
  return { errors, clean };
}

function transport() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;
  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (_) { body = null; } }
  if (!body || typeof body !== 'object') return res.status(400).json({ ok: false, error: 'bad_request' });

  const spec = FORMS[body.form];
  if (!spec) return res.status(400).json({ ok: false, error: 'unknown_form' });

  // Honeypot: real visitors never fill this field. Pretend success so bots learn nothing.
  if (body.website) return res.status(200).json({ ok: true });

  const ip = oneLine((req.headers['x-forwarded-for'] || '').split(',')[0]) || 'unknown';
  if (limited(ip)) return res.status(429).json({ ok: false, error: 'too_many_requests' });

  const { errors, clean } = validate(spec, body);
  if (Object.keys(errors).length) return res.status(400).json({ ok: false, errors });

  const tx = transport();
  if (!tx) return res.status(503).json({ ok: false, error: 'not_configured' });

  const who = clean.name || clean.email;
  const rows = spec.fields.filter((f) => clean[f]);
  const text = rows.map((f) => `${LABELS[f]}: ${clean[f]}`).join('\n') + `\n\nSent from the ${body.form} on mt4greylabel.io`;
  const html = `<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map((f) => `<tr><td style="padding:6px 14px 6px 0;color:#555;vertical-align:top"><b>${LABELS[f]}</b></td><td style="padding:6px 0;white-space:pre-wrap">${esc(clean[f])}</td></tr>`)
    .join('')}</table><p style="color:#888;font-size:12px">Sent from the ${esc(body.form)} on mt4greylabel.io</p>`;

  try {
    await tx.sendMail({
      from: `"MT4 Grey Label Website" <${process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO || process.env.SMTP_USER,
      replyTo: clean.email,
      subject: `[MT4 Grey Label] ${spec.subject} — ${oneLine(who).slice(0, 80)}`,
      text,
      html,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('SMTP send failed:', err && err.code, err && err.responseCode);
    return res.status(502).json({ ok: false, error: 'send_failed' });
  }
};

module.exports._validate = validate; // exposed for tests
