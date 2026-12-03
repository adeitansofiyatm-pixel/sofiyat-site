import { industries, pains, proof } from '@/lib/content';
import { Badge, ButtonLink, Eyebrow, Icon, Photo, Stat } from '@/components/ui';
import ToolsGrid from '@/components/ToolsGrid';
import { ContactSection, Process, Reviews, ServiceCards, WorkSection } from '@/components/sections';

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
              <h1 className="hero-title">Less busywork. <span className="hl">More booked clients.</span></h1>
              <p className="hero-sub">I map how your business really runs, then build the CRM, automations and AI systems that capture every lead, follow up for you and keep your team on track.</p>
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

      {/* Proof bar */}
      <section className="wrap proof" aria-label="Track record">
        {proof.map((p) => <Stat key={p.label} value={p.value} unit={p.unit} label={p.label} />)}
      </section>

      {/* Problem */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>Sound familiar?</Eyebrow>
            <h2>Growing should not mean chasing everything. <span className="soft">Most small teams lose hours every week to the same four problems.</span></h2>
          </div>
          <div className="pain-grid">
            {pains.map((p) => (
              <div key={p.t} className="pain">
                <span className="icon-tile icon-tile-soft"><Icon name={p.icon} size={20} /></span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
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
              <h2>One system for every lead and client. <span className="soft">Capture, follow up, onboard, deliver and report.</span></h2>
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
            <h2>Built for small and medium businesses<span className="dot">.</span></h2>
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
      <ContactSection source="home" />
    </>
  );
}
