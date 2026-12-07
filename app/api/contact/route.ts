// Sends contact form emails through Resend. The key lives only in Vercel (RESEND_API_KEY), never in the browser or GitHub.
//   RESEND_API_KEY  required. Your Resend API key (starts with re_).
//   NOTIFY_EMAIL    optional. Where lead alerts go. Defaults to sofiyat@sofiyatadeitan.com.
//   RESEND_FROM     optional. Sender, e.g. "Sofiyat <hello@yourdomain.com>". Until you verify a domain in Resend,
//                   leave it unset: the test sender can only email your own Resend account address,
//                   so the thank-you email to the lead is skipped until RESEND_FROM uses your verified domain.
import { NextResponse } from 'next/server';

// RESEN_API_KEY is accepted too (the Vercel variable was saved with that spelling).
const API_KEY = process.env.RESEND_API_KEY || process.env.RESEN_API_KEY;
const NOTIFY = process.env.NOTIFY_EMAIL || 'sofiyat@sofiyatadeitan.com';
const FROM = process.env.RESEND_FROM || 'Sofiyat Website <onboarding@resend.dev>';
const FIELDS = ['name', 'email', 'company', 'industry', 'need', 'budget', 'tools', 'message', 'source', 'page'] as const;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

async function send(payload: Record<string, unknown>) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  return res.json();
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: 'Bad request' }, { status: 400 }); }
  if (body.company_website) return NextResponse.json({ ok: true }); // honeypot: quietly ignore bots

  const d: Record<string, string> = {};
  for (const f of FIELDS) d[f] = String(body[f] ?? '').trim().slice(0, f === 'message' ? 5000 : 300);
  if (!d.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) || !d.message) {
    return NextResponse.json({ ok: false, error: 'Missing name, email or message' }, { status: 400 });
  }
  if (!API_KEY) return NextResponse.json({ ok: false, skipped: 'RESEND_API_KEY not set', from: FROM.replace(/^.*</, '<') }, { status: 503 });

  const rows = FIELDS.filter((f) => d[f] && f !== 'message')
    .map((f) => `<tr><td style="padding:6px 12px 6px 0;color:#6B7280;text-transform:capitalize">${f}</td><td style="padding:6px 0;color:#0F1B3D">${esc(d[f])}</td></tr>`).join('');
  const alertHtml = `<div style="font-family:Arial,sans-serif;max-width:600px">
    <h2 style="color:#0F1B3D;margin:0 0 4px">New enquiry from ${esc(d.name)}</h2>
    <p style="color:#FF7A3D;margin:0 0 16px">From your website contact form</p>
    <table style="border-collapse:collapse;font-size:14px">${rows}</table>
    <h3 style="color:#0F1B3D;margin:20px 0 6px">Message</h3>
    <p style="white-space:pre-wrap;color:#1F2937;background:#F7F3EC;padding:14px;border-radius:8px">${esc(d.message)}</p>
    <p style="color:#6B7280;font-size:13px">Hit reply to answer ${esc(d.name)} directly.</p></div>`;

  try {
    await send({ from: FROM, to: [NOTIFY], reply_to: d.email, subject: `New enquiry: ${d.name}${d.need ? `, ${d.need}` : ''}`, html: alertHtml });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, error: 'Email failed', detail: String(err).slice(0, 400), from: FROM.replace(/^.*</, '<') }, { status: 502 });
  }

  let leadReply = 'skipped until RESEND_FROM uses your verified domain';
  if (!/@resend\.dev>?$/i.test(FROM)) {
    const first = esc(d.name.split(' ')[0]);
    try {
      await send({
        from: FROM, to: [d.email], reply_to: NOTIFY,
        subject: `Thanks for reaching out, ${d.name.split(' ')[0]}`,
        html: `<div style="font-family:Arial,sans-serif;max-width:560px;color:#1F2937;font-size:15px;line-height:1.6">
          <p>Hi ${first},</p>
          <p>Thank you for getting in touch. I have your message and will reply within 24 hours with where I would start and what it would fix first.</p>
          <p>If anything else comes to mind before then, just reply to this email.</p>
          <p>Speak soon,<br><strong style="color:#0F1B3D">Sofiyat Adeitan</strong><br><span style="color:#6B7280">Business Operations &amp; Automation Specialist</span></p></div>`,
      });
      leadReply = 'sent';
    } catch (err) { console.error(err); leadReply = `failed: ${String(err).slice(0, 300)}`; }
  }
  return NextResponse.json({ ok: true, leadReply, from: FROM.replace(/^.*</, '<') });
}
