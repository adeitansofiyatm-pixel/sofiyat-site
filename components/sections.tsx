import Link from 'next/link';
import { cases, reviews, scottTestimonial, steps, services, site, type Case, type Testimonial, entryOffer } from '@/lib/content';
import manifest from '@/lib/images.json';
import { Badge, ButtonLink, Eyebrow, Icon, Photo, Quote } from './ui';
import ContactForm from './ContactForm';

const GROUP_ICON: Record<string, string> = { 'Lead generation & follow-up': 'zap', 'AI agents': 'bot', 'Operations & onboarding': 'workflow', 'Project management & SOPs': 'kanban' };

export function CaseVisual({ c, className = '' }: { c: Case; className?: string }) {
  if ((manifest as Record<string, unknown>)[`case-${c.id}`]) return <Photo id={`case-${c.id}`} label="Project screenshot" className={className} />;
  return (
    <div className={`case-cover cover-${c.tone} ${className}`} role="img" aria-label={`${c.tag}: ${c.t}`}>
      <span className="cover-icon"><Icon name={GROUP_ICON[c.group ?? ''] ?? 'workflow'} size={28} /></span>
      {c.tools && <span className="cover-tools">{c.tools.map((t) => <span key={t}>{t}</span>)}</span>}
    </div>
  );
}

export function CaseCard({ c, share = false }: { c: Case; share?: boolean }) {
  const href = `${share ? '/work' : '/case-studies'}/${c.id}/`;
  return (
    <article className={`case case-${c.tone}`}>
      <CaseVisual c={c} className="case-img" />
      <div className="case-body">
        <div className="case-badges"><Badge tone={c.tone === 'brand' ? 'onBrand' : 'brand'}>{c.tag}</Badge>{c.kind && <span className={`case-kind case-kind-${c.kind}`}>{c.kind === 'paid' ? 'Paid client work' : 'Sample build'}</span>}</div>
        <h3><Link href={href} className="case-link">{c.title}</Link></h3>
        <p className="case-sub">{c.t}</p>
        <p className="case-client">{c.client}</p>
        <p className="case-problem">{c.problem}</p>
        <ul className="checks">{c.built.map((b) => <li key={b}><Icon name="check" size={16} />{b}</li>)}</ul>
        <p className="case-result"><b>Result:</b> {c.result}</p>
        {c.review && <blockquote className="case-review">“{c.review.quote}”<cite>{c.review.by}</cite></blockquote>}
        {!share && (c.video || c.videos) && <a href={c.videos ? `https://youtu.be/${c.videos[0].id}` : site.youtube} target="_blank" rel="noopener noreferrer" className="case-video"><Icon name="play" size={14} />Watch the demo</a>}
        <Link href={href} className="case-more" aria-hidden="true" tabIndex={-1}>Read the case study<Icon name="arrow-right" size={16} /></Link>
      </div>
    </article>
  );
}

export const featuredCases = ['lead-scoring', 'grant', 'fintech', 'gomailer'];

export function WorkSection({ limit }: { limit?: number }) {
  const list = limit ? featuredCases.map((id) => cases.find((c) => c.id === id)!).slice(0, limit) : cases;
  return (
    <section id="work" className="stage">
      <div className="wrap">
        <div className="section-head section-head-split">
          <div>
            <Eyebrow onBrand>Selected work</Eyebrow>
            <h2 className="h-on-dark">Real systems for real businesses.</h2>
            {limit && <p className="work-sub">Real builds below. Each one shows what was broken, what I built, and the tools I used.</p>}
          </div>
          <a className="btn btn-inverse btn-md" href="https://youtube.com/playlist?list=PLSP-9s5ajIug" target="_blank" rel="noopener noreferrer">Watch the walkthroughs<Icon name="play" size={16} /></a>
        </div>
        <div className={limit === 3 ? "cases cases-3" : "cases"}>{list.map((c) => <CaseCard key={c.id} c={c} />)}</div>
        {limit && cases.length > limit && (
          <div className="cases-foot"><ButtonLink href="/case-studies/" variant="inverse" size="lg" iconRight="chevron-right">See all {cases.length} case studies</ButtonLink></div>
        )}
      </div>
    </section>
  );
}

export function FeaturedTestimonial({ t, className = '' }: { t: Testimonial; className?: string }) {
  return (
    <figure className={`testimonial-feature ${className}`}>
      <div className="quote-mark" aria-hidden="true">“</div>
      <blockquote>{t.paragraphs.map((p) => <p key={p}>{p}</p>)}</blockquote>
      <figcaption><span className="stars" aria-label="5 out of 5">★★★★★</span>{t.by}</figcaption>
    </figure>
  );
}

export function Reviews() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <Eyebrow>Client reviews</Eyebrow>
          <h2>Clients come back. <span className="soft">Most of my work is rehires across project phases.</span></h2>
        </div>
        <FeaturedTestimonial t={scottTestimonial} />
        <div className="reviews">
          {reviews.map((r, i) => <Quote key={i} author={r.author} role={r.role} tone={i === 0 ? 'sky' : 'white'}>{r.quote}</Quote>)}
        </div>
        <div className="reviews-foot">
          <span className="stars" aria-label="5 out of 5">★★★★★</span>
          <span>Top Rated on Upwork · 100% Job Success · Identity verified</span>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="section">
      <div className="wrap process">
        <div>
          <Eyebrow>How we work</Eyebrow>
          <h2>Simple, clear, handed over<span className="dot">.</span></h2>
          <p className="lead">You always know what is being built, why, and what it will fix. Nothing goes live until it is tested with real scenarios.</p>
        </div>
        <ol className="rail">
          {steps.map(([a, b, c], i) => (
            <li key={a} className={i === 0 ? 'on' : ''}>
              <div className="rail-label"><b>{a}</b><span>{b}</span></div>
              <div className="rail-line" aria-hidden="true" />
              <p>{c}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ServiceCards({ limit }: { limit?: number }) {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <div className="service-grid">
      {list.map((s) => (
        <Link key={s.slug} href={`/services#${s.slug}`} className="service-card">
          <span className="icon-tile"><Icon name={s.icon} size={22} /></span>
          <h3>{s.t}</h3>
          <p>{s.short}</p>
          <span className="more">Learn more<Icon name="arrow-right" size={14} /></span>
        </Link>
      ))}
    </div>
  );
}

export function ContactSection({ source, heading = "Let's fix your follow-up.", intro = 'Tell me what you are working with. I will reply within 24 hours with where I would start and what it would fix first. No hard sell.' }: { source: string; heading?: string; intro?: string }) {
  return (
    <section id="contact" className="section section-contact">
      <div className="wrap contact-grid">
        <div className="contact-side">
          <div>
            <Eyebrow>Free operations audit</Eyebrow>
            <h2>{heading}</h2>
            <p className="lead">{intro}</p>
            <ul className="checks checks-lg">
              <li><Icon name="check" size={18} />A 20-minute call to map your current process</li>
              <li><Icon name="check" size={18} />The three fixes that would save you the most time</li>
              <li><Icon name="check" size={18} />A clear quote before any work starts</li>
            </ul>
          </div>
          <Photo id="contact" label="Photo: friendly video call at a desk" className="contact-img" />
        </div>
        <div className="contact-card">
          <ContactForm source={source} />
        </div>
      </div>
    </section>
  );
}

export function EntryOffer() {
  return (
    <section className="section section-tight">
      <div className="wrap">
        <div className="entry-offer">
          <span className="entry-icon"><Icon name="target" size={26} /></span>
          <div>
            <Eyebrow>Entry offer</Eyebrow>
            <h2 className="entry-title">{entryOffer.t}</h2>
            <p>{entryOffer.d}</p>
          </div>
          <ButtonLink href="/contact" size="lg" iconRight="chevron-right">Ask about a pilot</ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title, text }: { title: string; text: string }) {
  return (
    <section className="section">
      <div className="wrap">
        <div className="cta-band">
          <div>
            <h2 className="h-on-dark">{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-actions">
            <ButtonLink href="/contact" variant="inverse" size="lg" iconRight="chevron-right">Book a 20-minute call</ButtonLink>
            <ButtonLink href="/services" variant="deep" size="lg">See services</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
