import Link from 'next/link';
import { nav, site } from '@/lib/content';
import { Icon } from './ui';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <div className="wordmark wordmark-light">Sofiyat<span>.</span></div>
          <p className="footer-tag">Business operations and automation for small and medium businesses. CRM, lead follow-up, onboarding and AI, built to run without you chasing it.</p>
        </div>
        <div>
          <div className="footer-h">Pages</div>
          <ul className="footer-list">{nav.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
        </div>
        <div>
          <div className="footer-h">Get in touch</div>
          <ul className="footer-list">
            <li><span className="footer-loc"><Icon name="map-pin" size={15} />Based in Nigeria (UTC+1)</span></li>
            <li><a href={`mailto:${site.email}`}><Icon name="mail" size={15} />{site.email}</a></li>
            <li><a href={site.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={15} />LinkedIn</a></li>
            <li><a href={site.upwork} target="_blank" rel="noopener noreferrer"><Icon name="briefcase" size={15} />Upwork profile</a></li>
            <li><a href={site.youtube} target="_blank" rel="noopener noreferrer"><Icon name="youtube" size={15} />Video walkthroughs</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Sofiyat Adeitan</span>
        <span>Working hours overlap US, UK and Australian mornings · Photos from <a href="https://www.pexels.com" target="_blank" rel="noopener noreferrer">Pexels</a></span>
      </div>
    </footer>
  );
}
