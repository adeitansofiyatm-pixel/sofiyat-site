import Link from 'next/link';
import type { Case } from '@/lib/content';
import { site } from '@/lib/content';
import { Badge, ButtonLink, Eyebrow, Icon } from '@/components/ui';
import { CaseCard, CaseVisual, CtaBand, FeaturedTestimonial } from '@/components/sections';

export default function CaseStudyView({ c, more, share = false }: { c: Case; more: Case[]; share?: boolean }) {
  const base = share ? '/work' : '/case-studies';
  return (
    <>
      <section className="page-hero">
        <div className="wrap cs-hero">
          <Link href={`${base}/`} className="cs-back"><Icon name="chevron-right" size={14} style={{ transform: 'rotate(180deg)' }} />All case studies</Link>
          <div className="cs-meta"><Badge tone="brand">{c.tag}</Badge><span>{c.client}</span></div>
          <h1 className="cs-title">{c.title}</h1>
          <p className="cs-sub">{c.t}.</p>
        </div>
        <div className="wrap">
          <CaseVisual c={c} className="cs-img" />
        </div>
      </section>

      <section className="section">
        <div className="wrap cs-body">
          <div className="cs-main">
            <div className="cs-block">
              <Eyebrow>The challenge</Eyebrow>
              <p className="cs-text">{c.problem}</p>
            </div>
            <div className="cs-block">
              <Eyebrow>What I built</Eyebrow>
              <ul className="checks checks-lg">{c.built.map((b) => <li key={b}><Icon name="check" size={18} />{b}</li>)}</ul>
            </div>
            {c.parts && (
              <div className="cs-block">
                <Eyebrow>The system, part by part</Eyebrow>
                <div className="cs-parts">
                  {c.parts.map((pt, n) => (
                    <section key={pt.t} className="cs-part">
                      <h3><span className="cs-part-num">{n + 1}</span>{pt.t}</h3>
                      <ul className="checks">{pt.built.map((b) => <li key={b}><Icon name="check" size={16} />{b}</li>)}</ul>
                      {pt.img && <img src={pt.img} alt={pt.alt || pt.t} className="cs-part-img" loading="lazy" />}
                      {pt.quote && <blockquote className="case-review">“{pt.quote.quote}”<cite>{pt.quote.by}</cite></blockquote>}
                    </section>
                  ))}
                </div>
              </div>
            )}
            {c.videos && (
              <div className="cs-block">
                <Eyebrow>Watch the build</Eyebrow>
                <div className="cs-videos">
                  {c.videos.map((v) => (
                    <div key={v.id} className="cs-video">
                      <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}`} title={v.title} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="cs-block cs-result">
              <Eyebrow>The result</Eyebrow>
              <p className="cs-text">{c.result}</p>
            </div>
            {c.review && (
              <figure className="cs-block cs-review">
                <Eyebrow>What the client said</Eyebrow>
                <blockquote>“{c.review.quote}”</blockquote>
                <figcaption>{c.review.by}</figcaption>
              </figure>
            )}
            {c.testimonial && (
              <div className="cs-block">
                <Eyebrow>In the client's own words</Eyebrow>
                <FeaturedTestimonial t={c.testimonial} className="testimonial-in-case" />
              </div>
            )}
          </div>
          <aside className="cs-side">
            <h3>Project at a glance</h3>
            <dl>
              <dt>Client</dt><dd>{c.client}</dd>
              <dt>Type of work</dt><dd>{c.tag}</dd>
              {c.engagement && <><dt>Engagement</dt><dd>{c.engagement}</dd></>}
              {c.tools && <><dt>Tools</dt><dd><div className="tool-tags">{c.tools.map((t) => <span key={t} className="tag">{t}</span>)}</div></dd></>}
            </dl>
            {!share && c.video && <a className="btn btn-secondary btn-lg btn-full cs-demo" href={site.youtube} target="_blank" rel="noopener noreferrer"><Icon name="play" size={16} />Watch the demo</a>}
            {!share && <ButtonLink href="/contact" size="lg" iconRight="chevron-right" className="btn-full">Get a system like this</ButtonLink>}
          </aside>
        </div>
      </section>

      <section className="stage">
        <div className="wrap">
          <div className="section-head"><Eyebrow onBrand>More case studies</Eyebrow><h2 className="h-on-dark">Keep exploring.</h2></div>
          <div className="cases cases-3">{more.map((m) => <CaseCard key={m.id} c={m} share={share} />)}</div>
        </div>
      </section>
      {!share && <CtaBand title="Ready to stop doing this by hand?" text="Book a free audit and I will map what to automate first in your business." />}
    </>
  );
}
