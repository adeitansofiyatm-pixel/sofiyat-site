import type { Metadata } from 'next';
import { site } from '@/lib/content';
import { Eyebrow, Icon } from '@/components/ui';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Book a free operations audit. Reply within 24 hours with where to start and what it would fix first.',
};

const next = [
  ['You send the form', 'Tell me your tools, your process and what is slowing you down.'],
  ['I reply within 24 hours', 'With where I would start and a call time that suits you. I am based in Nigeria (UTC+1), and my hours overlap US, UK and Australian mornings.'],
  ['We map your process', 'A 30-minute call to see how work moves today.'],
  ['You get a clear plan', 'The fixes that matter most, with scope and price, before any build.'],
];

export default function ContactPage() {
  return (
    <section className="section section-contact page-top">
      <div className="wrap contact-grid">
        <div className="contact-side">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h1>Let&apos;s fix your follow-up<span className="dot">.</span></h1>
            <p className="lead">Book a free operations audit. No hard sell, just a clear view of what to fix first.</p>
            <ol className="next-steps">
              {next.map(([t, d], i) => (
                <li key={t}><span className="next-n">{i + 1}</span><div><b>{t}</b><p>{d}</p></div></li>
              ))}
            </ol>
          </div>
          <div className="contact-direct">
            <div className="eyebrow">Prefer email?</div>
            <a href={`mailto:${site.email}`}><Icon name="mail" size={16} />{site.email}</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={16} />Connect on LinkedIn</a>
            <a href={site.upwork} target="_blank" rel="noopener noreferrer"><Icon name="briefcase" size={16} />Hire me on Upwork</a>
          </div>
        </div>
        <div className="contact-card">
          <ContactForm source="contact" />
        </div>
      </div>
    </section>
  );
}
