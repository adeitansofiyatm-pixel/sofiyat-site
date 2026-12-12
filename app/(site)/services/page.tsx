import type { Metadata } from 'next';
import { faqs, industries, services } from '@/lib/content';
import { ButtonLink, Eyebrow, Icon, Photo } from '@/components/ui';
import { CtaBand, EntryOffer, Process } from '@/components/sections';
import { faqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Business automation services for startups and growing businesses: CRM setup, lead follow-up, client onboarding, AI agents, project management and invoicing, connected into one system from first lead to final payment.',
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section className="page-hero">
        <div className="wrap page-hero-grid">
          <div>
            <Eyebrow>Services</Eyebrow>
            <h1>From first lead to final payment, <span className="soft">in one automated system.</span></h1>
            <p className="lead">Every service starts with how your business really works today. I fix the slow parts first, connect the tools you already use, and hand everything over with SOPs and video walkthroughs.</p>
            <div className="hero-ctas">
              <ButtonLink href="/contact" size="lg" iconRight="chevron-right">Book a free audit</ButtonLink>
              <ButtonLink href="#faq" variant="secondary" size="lg">Common questions</ButtonLink>
            </div>
          </div>
          <Photo id="services-hero" label="Photo: team planning a workflow on a laptop" className="page-hero-img" />
        </div>
        <nav className="wrap jump" aria-label="Services on this page">
          {services.map((s) => <a key={s.slug} href={`#${s.slug}`}>{s.t}</a>)}
        </nav>
      </section>

      <EntryOffer />

      <section className="section">
        <div className="wrap svc-list">
          {services.map((s, i) => (
            <article key={s.slug} id={s.slug} className="svc">
              <div className="svc-head">
                <span className="svc-num">{String(i + 1).padStart(2, '0')}.</span>
                <span className="icon-tile"><Icon name={s.icon} size={22} /></span>
              </div>
              <div className="svc-main">
                <h2>{s.t}</h2>
                <p className="lead">{s.long}</p>
                <div className="tool-tags">{s.tools.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              </div>
              <div className="svc-gets">
                <div className="eyebrow">What you get</div>
                <ul className="checks">{s.gets.map((g) => <li key={g}><Icon name="check" size={16} />{g}</li>)}</ul>
                <a href="/contact/" className="more">Ask about this<Icon name="arrow-right" size={14} /></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>Industries</Eyebrow>
            <h2>Experience across the businesses I serve<span className="dot">.</span></h2>
          </div>
          <div className="ind-list">
            {industries.map((i) => (
              <div key={i.key} className="ind-row"><h3>{i.t}</h3><p>{i.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <Process />

      <section id="faq" className="section section-tint">
        <div className="wrap faq-wrap">
          <div className="section-head">
            <Eyebrow>Questions</Eyebrow>
            <h2>Before you book<span className="dot">.</span></h2>
          </div>
          <div className="faq">
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}<Icon name="plus" size={18} /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Not sure where to start?" text="Book a free operations audit. I will show you the three fixes that would save you the most time." />
    </>
  );
}
