'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav } from '@/lib/content';
import { Icon } from './ui';

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href: string) => (href === '/' ? path === '/' : path?.startsWith(href));

  return (
    <>
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="wordmark" aria-label="Sofiyat, home">Sofiyat<span>.</span></Link>
        <nav className="nav-links" aria-label="Main">
          {nav.map((l) => (
            <Link key={l.href} href={l.href} className={isActive(l.href) ? 'active' : ''} aria-current={isActive(l.href) ? 'page' : undefined}>{l.label}</Link>
          ))}
        </nav>
        <Link href="/contact" className="btn btn-primary btn-sm header-cta">Book a free audit<Icon name="chevron-right" size={14} /></Link>
        <button type="button" className="menu-btn" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
          <Icon name="menu" size={22} />
        </button>
      </div>
    </header>

      <div className={`menu-layer${open ? ' open' : ''}`}>
      <div className={`drawer-overlay${open ? ' open' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside id="mobile-menu" className={`drawer${open ? ' open' : ''}`} aria-label="Menu" aria-hidden={!open} inert={!open ? true : undefined}>
        <div className="drawer-top">
          <span className="wordmark">Sofiyat<span>.</span></span>
          <button type="button" className="menu-btn menu-close" aria-label="Close menu" onClick={() => setOpen(false)}>
            <Icon name="x" size={22} />
          </button>
        </div>
        <nav className="drawer-links" aria-label="Mobile">
          {nav.map((l) => (
            <Link key={l.href} href={l.href} className={isActive(l.href) ? 'active' : ''} onClick={() => setOpen(false)}>
              {l.label}<Icon name="arrow-right" size={18} />
            </Link>
          ))}
        </nav>
        <div className="drawer-foot">
          <Link href="/contact" className="btn btn-primary btn-lg btn-full" onClick={() => setOpen(false)}>Book a free audit<Icon name="chevron-right" size={18} /></Link>
          <p>Reply within 24 hours. No hard sell.</p>
        </div>
      </aside>
      </div>
    </>
  );
}
