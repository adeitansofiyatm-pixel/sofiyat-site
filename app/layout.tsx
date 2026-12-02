import type { Metadata, Viewport } from 'next';
import '../design/tokens.css';
import '../design/components/bundle.css';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: { default: 'Sofiyat | Business Operations & Automation Specialist', template: '%s | Sofiyat' },
  description: 'I build the CRM, lead follow-up, client onboarding and AI systems that let small and medium businesses grow without the busywork. 4 years in operations, 300+ automations, Top Rated on Upwork.',
  openGraph: { title: 'Sofiyat | Business Operations & Automation', description: 'CRM, lead follow-up, onboarding and AI systems for small and medium businesses.', type: 'website' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#3D6DFF' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
