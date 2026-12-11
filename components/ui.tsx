import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import images from '@/lib/images.json';

const LUCIDE = '/icons/'; // Lucide 0.460.0 outline icons, hosted with the site (public/icons)

/** Lucide outline icon via CSS mask, so it inherits currentColor (same as the design system Icon). */
export function Icon({ name, size = 18, style }: { name: string; size?: number; style?: CSSProperties }) {
  const url = `url(${LUCIDE}${name}.svg) center/contain no-repeat`;
  return <span aria-hidden="true" className="icon" style={{ width: size, height: size, WebkitMask: url, mask: url, ...style }} />;
}

type BtnProps = { href: string; children: ReactNode; variant?: 'primary' | 'deep' | 'secondary' | 'inverse' | 'ghost'; size?: 'sm' | 'md' | 'lg'; iconRight?: string; className?: string };
export function ButtonLink({ href, children, variant = 'primary', size = 'md', iconRight, className = '' }: BtnProps) {
  return (
    <Link href={href} className={`btn btn-${variant} btn-${size} ${className}`}>
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'lg' ? 18 : size === 'sm' ? 14 : 16} />}
    </Link>
  );
}

export function Badge({ children, tone = 'neutral', dot }: { children: ReactNode; tone?: 'neutral' | 'brand' | 'onBrand' | 'success'; dot?: boolean }) {
  return <span className={`badge badge-${tone}`}>{dot && <span className="badge-dot" />}{children}</span>;
}

export function Eyebrow({ children, onBrand }: { children: ReactNode; onBrand?: boolean }) {
  return <div className={`eyebrow${onBrand ? ' eyebrow-on' : ''}`}>{children}</div>;
}

export function Stat({ value, unit, label, tone = 'ink' }: { value: string; unit?: string; label: string; tone?: 'ink' | 'onBrand' }) {
  return (
    <div className={`stat stat-${tone}`}>
      <div className="stat-v">{value}{unit && <span className="stat-u">{unit}</span>}</div>
      <div className="stat-l">{label}</div>
    </div>
  );
}

type ImageEntry = { src: string; alt: string; photographer?: string; url?: string };
const manifest = images as Record<string, ImageEntry>;

/** A Pexels photo when one has been downloaded (npm run images), otherwise a labelled placeholder block. */
export function Photo({ id, label, className = '', style }: { id: string; label: string; className?: string; style?: CSSProperties }) {
  const img = manifest[id];
  if (img) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={img.src} alt={img.alt} className={`photo ${className}`} style={style} loading={/hero-img|portrait/.test(className) ? 'eager' : 'lazy'} />;
  }
  return <div className={`ph ${className}`} style={style} role="img" aria-label={label}><span>{label}</span></div>;
}

export function Quote({ children, author, role, tone = 'sky' }: { children: ReactNode; author: string; role?: string; tone?: 'sky' | 'white' }) {
  return (
    <figure className={`quote quote-${tone}`}>
      <div className="quote-mark" aria-hidden="true">“</div>
      <blockquote>{children}</blockquote>
      <figcaption>{author}{role && `, ${role}`}</figcaption>
    </figure>
  );
}
