import type { Metadata } from 'next';
import { cases, proof } from '@/lib/content';
import { Eyebrow, Photo, Stat } from '@/components/ui';
import { CaseCard } from '@/components/sections';

export const metadata: Metadata = {
  title: 'Selected work',
  description: 'Case studies: the problem, what I built and the result.',
};

export default function WorkPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap about-hero">
          <Photo id="about-portrait" label="Sofiyat Adeitan" className="portrait" />
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h1>One automated system, from first lead to final payment<span className="dot">.</span></h1>
            <p className="lead">Hi, I am Sofiyat. I turn scattered tools and manual steps into one automated system for startups and growing businesses. Here is what was slowing each business down, what I built, and what changed.</p>
          </div>
        </div>
      </section>
      <section className="wrap proof" aria-label="Track record">
        {proof.map((p) => <Stat key={p.label} value={p.value} unit={p.unit} label={p.label} />)}
      </section>
      <section className="section">
        <div className="wrap">
          <div className="cases cases-page">{cases.map((c) => <CaseCard key={c.id} c={c} share />)}</div>
        </div>
      </section>
    </>
  );
}
