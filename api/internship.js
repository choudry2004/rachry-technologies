import { ENQUIRY_DOMAINS } from '../src/data/internship/domains.js';
import { buildRegistration, FIELD_ORDER } from '../src/features/internship/application.js';

export default async function intake(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const { INTERNSHIP_SHEET_URL: url, INTERNSHIP_SHEET_SECRET: secret } = process.env;
  if (!url?.startsWith('https://script.google.com/macros/s/') || !secret)
    return res.status(503).json({ error: 'setup' });
  const data = req.body;
  if (
    !req.headers['content-type']?.startsWith('application/json') ||
    !data ||
    !FIELD_ORDER.every((k) => typeof data[k] === 'string' && data[k].length <= 300) ||
    typeof data.referralCode !== 'string' ||
    data.referralCode.length > 32 ||
    typeof data.id !== 'string' ||
    !/^[a-f0-9-]{36}$/i.test(data.id)
  )
    return res.status(400).json({ error: 'invalid' });
  const application = buildRegistration(data);
  if (!application) return res.status(400).json({ error: 'invalid' });
  const type = ENQUIRY_DOMAINS.includes(application.domain) ? 'Enquiry' : 'Application';
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, id: data.id, type, application }),
      signal: AbortSignal.timeout(16000),
    });
    if (!response.ok) throw Error();
    const result = await response.json();
    if (result.error === 'referral') return res.status(422).json({ error: 'referral' });
    if (result.receipt !== data.id) throw Error();
    return res.status(200).json({ receipt: data.id });
  } catch {
    return res.status(502).json({ error: 'unconfirmed' });
  }
}
