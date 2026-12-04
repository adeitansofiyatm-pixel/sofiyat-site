import type { Metadata } from 'next';
import { site } from '@/lib/content';
import { ButtonLink, Eyebrow, Icon, Photo, Stat } from '@/components/ui';
import { CtaBand, Reviews } from '@/components/sections';

export const metadata: Metadata = {
  title: 'About',
  description: 'Sofiyat Adeitan: business operations and automation specialist with a background in education, project management and healthcare.',
};

const background = [
  { icon: 'stethoscope', t: 'Healthcare', d: 'Microbiology degree, hospital lab and nursing experience, and years of community health work. I understand how clinics and wellness practices run.' },
  { icon: 'graduation-cap', t: 'Education', d: 'Five years as an educator and project manager. I explain complex systems in plain language and document everything.' },
  { icon: 'handshake', t: 'Sales & operations', d: 'Sales and team management in finance, plus project coordination for a UK education company. I know where deals and handoffs break.' },
  { icon: 'workflow', t: 'Automation', d: 'Building automations since 2022 and 300+ since. GoHighLevel, n8n, Zapier, Make, Airtable, Monday.com and AI agents.' },
];

const certs = ['Airtable Admin Certification', 'Airtable No-Code AI App Builder', 'Make Foundation and Make Basics', 'Monday.com Project Management', 'Asana Certificate'];

const values = [
  ['Plain language', 'You will always understand what I built and why.'],
  ['Real numbers only', 'I never invent results. Proof comes from your own data.'],
  ['Built to hand over', 'SOPs and video walkthroughs come with every build.'],
  ['In the loop', 'Clear updates at every stage, so nothing is a surprise.'],
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap about-hero">
          <Photo id="about-portrait" label="Your portrait photo goes here" className="portrait" />
          <div>
            <Eyebrow>About</Eyebrow>
            <h1>Hi, I am Sofiyat<span className="dot">.</span></h1>
            <p className="lead">I turn scattered tools and manual steps into one automated system for startups and growing businesses, from first lead to final payment. For the last four years I have built the operations behind clinics, coaches, real estate teams, agencies, finance companies and service businesses: the CRM, the follow-up, the onboarding, the invoicing and the reporting.</p>
            <p className="lead">My path here was not a straight line, and that is my advantage. I trained as a microbiologist, worked in hospitals and labs, taught and managed school projects, then led sales teams before I found automation. I build systems the way I used to teach: step by step, documented, and easy for your team to own.</p>
            <div className="hero-ctas">
              <ButtonLink href="/contact" size="lg" iconRight="chevron-right">Work with me</ButtonLink>
              <a className="btn btn-secondary btn-lg" href={site.upwork} target="_blank" rel="noopener noreferrer">Upwork profile<Icon name="external-link" size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap proof" aria-label="Track record">
        <Stat value="4" unit="yrs" label="In business operations" />
        <Stat value="300+" label="Automations built" />
        <Stat value="1,000+" label="Client hours on Upwork" />
        <Stat value="100%" label="Job Success score" />
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <Eyebrow>Background</Eyebrow>
            <h2>Four careers, one way of working. <span className="soft">Every one of them taught me how real businesses run.</span></h2>
          </div>
          <div className="pain-grid">
            {background.map((b) => (
              <div key={b.t} className="pain">
                <span className="icon-tile icon-tile-soft"><Icon name={b.icon} size={20} /></span>
                <h3>{b.t}</h3>
                <p>{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap two-col">
          <div>
            <Eyebrow>How I work</Eyebrow>
            <h2>What you can count on<span className="dot">.</span></h2>
            <ul className="values">
              {values.map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
            </ul>
          </div>
          <div>
            <Eyebrow>Certifications & training</Eyebrow>
            <h2>Always learning<span className="dot">.</span></h2>
            <ul className="checks checks-lg">{certs.map((c) => <li key={c}><Icon name="badge-check" size={18} />{c}</li>)}</ul>
            <p className="small-note">BSc Microbiology, Federal University of Maiduguri. PGDE, University of Ilorin. Speaks English, plus conversational French, Spanish and Arabic.</p>
          </div>
        </div>
      </section>

      <Reviews />
      <CtaBand title="Let's build the system your business runs on." text="Tell me what is eating most of your week. I will reply within 24 hours with where I would start." />
    </>
  );
}
