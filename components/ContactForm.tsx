'use client';
import { useState, type FormEvent } from 'react';
import { Icon } from './ui';

// GoHighLevel inbound webhook. A NEXT_PUBLIC_FORM_WEBHOOK_URL environment variable overrides it if it is a full https:// address.
// This URL is public by nature (the browser sends to it), so it is safe in the code.
const DEFAULT_WEBHOOK = 'https://services.leadconnectorhq.com/hooks/wpSkrX0zlZtCaaJ8TXKa/webhook-trigger/46367d72-e1b2-470f-beb0-fafb8b70d80e';
const ENV_WEBHOOK = (process.env.NEXT_PUBLIC_FORM_WEBHOOK_URL || '').trim();
const WEBHOOK = ENV_WEBHOOK.startsWith('https://') ? ENV_WEBHOOK : DEFAULT_WEBHOOK;

const NEEDS = ['Operations audit', 'CRM setup or clean-up', 'Lead capture & follow-up', 'Client onboarding system', 'AI chat or voice agent', 'Project management & SOPs', 'Lead generation & outreach', 'Finance & reporting', 'Executive or virtual assistance', 'Not sure yet'];
const INDUSTRIES = ['Clinic, med spa or wellness', 'Coach or consultant', 'Real estate', 'Marketing agency', 'Home service business', 'Finance', 'Other'];
const BUDGETS = ['Under $1,000', '$1,000 to $3,000', '$3,000 to $7,500', '$7,500+', 'Not sure yet'];

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm({ source }: { source: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!data.name?.trim()) errs.name = 'Please add your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || '')) errs.email = 'Enter a valid email so I can reply.';
    if (!data.message?.trim()) errs.message = 'Tell me a little about what you need.';
    if (data.company_website) return; // honeypot: bots fill hidden fields
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus('sending');
    try {
      // 1) GoHighLevel webhook (creates the contact). 2) Resend email alert via /api/contact. Either one succeeding counts as sent.
      const meta = { source, page: window.location.href, submitted_at: new Date().toISOString() };
      const body = new URLSearchParams({ ...data, ...meta });
      body.delete('company_website');
      const [ghl, mail] = await Promise.allSettled([
        WEBHOOK ? fetch(WEBHOOK, { method: 'POST', body }) : Promise.reject(new Error('No webhook')),
        fetch('/api/contact/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, ...meta }) }),
      ]);
      const ok = (r: PromiseSettledResult<Response>) => r.status === 'fulfilled' && r.value.ok;
      if (!ok(ghl) && !ok(mail)) throw new Error('Both GoHighLevel and email delivery failed');
      form.reset();
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-done" role="status">
        <span className="form-done-icon"><Icon name="circle-check" size={28} /></span>
        <h3>Message sent.</h3>
        <p>Thank you. I will reply within 24 hours with where I would start and what it would fix first.</p>
        <button type="button" className="btn btn-secondary btn-md" onClick={() => setStatus('idle')}>Send another message</button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <Field name="name" label="Name" placeholder="Your name" error={errors.name} autoComplete="name" />
      <Field name="email" label="Work email" type="email" placeholder="you@company.com" icon="mail" error={errors.email} autoComplete="email" />
      <Field name="company" label="Business name" placeholder="Optional" autoComplete="organization" />
      <SelectField name="industry" label="Industry" options={INDUSTRIES} />
      <SelectField name="need" label="What do you need help with?" options={NEEDS} wide />
      <SelectField name="budget" label="Budget" options={BUDGETS} />
      <Field name="tools" label="Tools you use now" placeholder="e.g. GoHighLevel, Zapier, Sheets" />
      <label className="field field-wide">
        <span className="field-label">What is eating most of your week?</span>
        <span className={`field-box field-box-multi${errors.message ? ' field-error' : ''}`}>
          <textarea name="message" rows={4} placeholder="Your current process, what is not working, and your timeline" aria-invalid={!!errors.message} />
        </span>
        {errors.message && <span className="field-msg">{errors.message}</span>}
      </label>
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <div className="form-foot field-wide">
        <p className="form-note"><Icon name="lock" size={14} /> Your details stay private. Reply within 24 hours.</p>
        <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}<Icon name="send" size={18} />
        </button>
      </div>
      {status === 'error' && (
        <p className="form-alert field-wide" role="alert">
          Something went wrong sending your message. Please try again, or email me at <a href="mailto:adeitanmotunrayos@gmail.com">adeitanmotunrayos@gmail.com</a>.
        </p>
      )}
    </form>
  );
}

function Field({ name, label, type = 'text', placeholder, icon, error, autoComplete }: { name: string; label: string; type?: string; placeholder?: string; icon?: string; error?: string; autoComplete?: string }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      <span className={`field-box${error ? ' field-error' : ''}`}>
        {icon && <Icon name={icon} size={16} style={{ color: 'var(--text-subtle)' }} />}
        <input name={name} type={type} placeholder={placeholder} autoComplete={autoComplete} aria-invalid={!!error} />
      </span>
      {error && <span className="field-msg">{error}</span>}
    </label>
  );
}

function SelectField({ name, label, options, wide }: { name: string; label: string; options: string[]; wide?: boolean }) {
  return (
    <label className={`field${wide ? ' field-wide' : ''}`}>
      <span className="field-label">{label}</span>
      <span className="field-box field-select">
        <select name={name} defaultValue="">
          <option value="" disabled>Choose one</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <Icon name="chevron-down" size={16} style={{ color: 'var(--text-muted)' }} />
      </span>
    </label>
  );
}
