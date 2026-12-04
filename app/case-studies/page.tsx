import type { Metadata } from 'next';
import { ButtonLink, Eyebrow } from '@/components/ui';
import { CtaBand } from '@/components/sections';
import CaseFilter from '@/components/CaseFilter';

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Automation, AI and operations case studies built in GoHighLevel, n8n, Zapier, Airtable, Monday.com and Trello, with the problem, the build and the result.',
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Eyebrow>Case studies</Eyebrow>
          <h1>Real systems for real businesses<span className="dot">.</span></h1>
          <p className="lead">Each project starts with a business problem, not a tool. Here is what was slowing each client down, what I built, and what changed.</p>
          <div className="hero-ctas">
            <ButtonLink href="/contact" size="lg" iconRight="chevron-right">Book a free audit</ButtonLink>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <CaseFilter />
        </div>
      </section>
      <CtaBand title="Want a system like these?" text="Tell me where work gets stuck and I will show you what to automate first." />
    </>
  );
}
