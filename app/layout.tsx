import type { Metadata, Viewport } from 'next';
import '../design/tokens.css';
import '../design/components/bundle.css';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/lib/content';
import { siteSchema } from '@/lib/schema';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: './' },
  authors: [{ name: site.fullName, url: site.url }],
  title: { default: 'Sofiyat Adeitan | Business Automation for Startups & Growing Businesses', template: '%s | Sofiyat Adeitan' },
  description: 'I turn scattered tools and manual steps into one automated system for startups and growing businesses, from first lead to final payment. GoHighLevel, n8n, Zapier and AI. 300+ automations, Top Rated on Upwork.',
  openGraph: { title: 'Sofiyat Adeitan | One automated system, from first lead to final payment', description: 'I turn scattered tools and manual steps into one automated system for startups and growing businesses.', type: 'website', url: site.url, siteName: 'Sofiyat Adeitan', images: [{ url: '/images/sofiyat-portrait.jpg', alt: 'Sofiyat Adeitan' }] },
  twitter: { card: 'summary_large_image', title: 'Sofiyat Adeitan | One automated system, from first lead to final payment', images: ['/images/sofiyat-portrait.jpg'] },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0F1B3D' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
