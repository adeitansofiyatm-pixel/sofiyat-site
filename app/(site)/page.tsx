import { industries, pains, proof, site } from '@/lib/content';
import { Badge, ButtonLink, Eyebrow, Icon, Photo, Stat } from '@/components/ui';
import ToolsGrid from '@/components/ToolsGrid';
import { ContactSection, Process, Reviews, ServiceCards, WorkSection, EntryOffer } from '@/components/sections';

export default function Home() {
  return (
    <>
      {/* Hero: the deck's blue split, brand panel + deep panel */}
      <section className="wrap hero-wrap">
        <div className="hero">
          <div className="hero-main">
            <div className="hero-badges">
              <Badge tone="onBrand" dot>Available for new projects</Badge>
              <Badge tone="onBrand">Upwork Top Rated</Badge>
            </div>
            <div>
              <p className="hero-kicker">Operations & Sales Automation Specialist</p>
              <h1 className="hero-title">One automated system, <span className="hl">from first lead to final payment.</span></h1>
              <p className="hero-sub">I turn scattered tools and manual steps into one automated system for startups and growing businesses, from first lead to final payment.</p>
              <p className="hero-focus"><Icon name="target" size={16} />Focus: lead research, scoring and follow-up</p>
              <div className="hero-ctas">
                <ButtonLink href="#contact" variant="inverse" size="lg" iconRight="chevron-right">Book a free audit</ButtonLink>
                <ButtonLink href="#work" variant="deep" size="lg">See my work</ButtonLink>
              </div>
            </div>
          </div>
          <div className="hero-side">
            <Photo id="hero" label="Photo: business owner reviewing a dashboard" className="hero-img" />
            <div className="hero-stats">
              <Stat value="300+" label="Automations built" tone="onBrand" />
              <Stat value="5.0" unit="★" label="Client feedback on Upwork" tone="onBrand" />
            </div>
          </div>
        </div>
      </section>

      {/* Lead proof */}
      <section className="wrap lead-proof-wrap" aria-label="Featured result">
        <div className="lead-proof">
          <div className="lead-proof-stars" aria-label="5 out of 5">★★★★★</div>
          <p className="lead-proof-text"><b>Hired 3 times by Intelicore,</b> a grant-funding startup in Canada. Three 5-star reviews for an 806-hour build that runs their whole business, from the first application to automated Stripe invoicing.</p>
          <div className="lead-proof-ctas">
            <ButtonLink href="/case-studies/grant/" size="md" iconRight="arrow-right">Read the case study</ButtonLink>
            <a className="btn btn-secondary btn-md" href={site.upwork} target="_blank" rel="noopener noreferrer">Reviews on Upwork<Icon name="external-link" size={14} /></a>
          </div>
        </div>
      </section>

      {/* Proof bar */}
      <section className="wrap proof" aria-label="Track record">
        {proof.map((p) => <Stat key={p.label} value={p.value} unit={p.unit} label={p.label} />)}
      </section>
      <section className="wrap proof-quote-wrap" aria-label="Client review">
        <p className="proof-row">Top Rated on Upwork · 5.0 rating · 100% Job Success · Rehired 3 times by the same client</p>
        <blockquote className="proof-quote">“Absolutely brilliant at GHL, automations, and voice agents, she's my top choice for any work I need done.”<cite>Scott Holmes, grant-funding startup, Canada (Upwork review)</cite></blockquote>
      </section>

      {/* Problem */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>Sound familiar?</Eyebrow>
            <h2>Growing should not mean chasing everything. <span className="soft">Most growing businesses lose leads, hours and money to two problems.</span></h2>
          </div>
          <div className="pain-grid pain-grid-2">
            {pains.map((p, n) => (
              <div key={p.t} className="pain">
                <span className="icon-tile icon-tile-soft"><Icon name={p.icon} size={20} /></span>
                <h3><span className="pain-num">{n + 1}.</span> {p.t}</h3>
                <p>{p.d}</p>
                <ul className="pain-list">{p.symptoms.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section-tint">
        <div className="wrap">
          <div className="section-head section-head-split">
            <div>
              <Eyebrow>Services</Eyebrow>
              <h2>One system, from first lead to final payment. <span className="soft">Capture, follow up, onboard, deliver and get paid.</span></h2>
            </div>
            <ButtonLink href="/services" variant="secondary" iconRight="arrow-right">All services</ButtonLink>
          </div>
          <ServiceCards limit={6} />
        </div>
      </section>

      {/* Industries */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>Who I work with</Eyebrow>
            <h2>Startups, growing businesses and commercial service companies <span className="soft">that want more business customers and a follow-up process that never forgets.</span></h2>
            <p className="industry-sub">Including cleaning, facilities and property services, plus every business whose leads, clients, tasks and payments are stuck in scattered tools and manual steps.</p>
            <p className="industry-label">Businesses I have built for</p>
          </div>
          <div className="industry-grid">
            {industries.map((i) => (
              <div key={i.key} className="industry">
                <Photo id={`industry-${i.key}`} label={`Photo: ${i.t.toLowerCase()}`} className="industry-img" />
                <div className="industry-body">
                  <h3>{i.t}</h3>
                  <p>{i.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EntryOffer />

      <WorkSection limit={4} />

      {/* Tools */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>Tools I work with</Eyebrow>
            <h2>Your tools, connected. <span className="soft">I start with what you already pay for and make it work together.</span></h2>
          </div>
          <ToolsGrid />
          <p className="tools-note">Using something else? Tell me. Most tools can be connected through APIs and webhooks.</p>
        </div>
      </section>

      <Reviews />
      <Process />
      <ContactSection source="home" heading="Are your leads, clients and payments spread across too many tools?" intro="Book a 20-minute call and I will show you where the manual steps are." />
    </>
  );
}
