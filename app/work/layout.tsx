import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Share version of the case studies: no email, no contact form, no buttons and no outside links. Not indexed by search engines.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default function WorkLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="share-header">
        <div className="wrap share-header-inner">
          <span className="wordmark">Sofiyat<span>.</span></span>
          <span className="share-role">Business Operations & Automation Specialist</span>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="share-footer">
        <div className="wrap">© {new Date().getFullYear()} Sofiyat Adeitan · Based in Nigeria (UTC+1)</div>
      </footer>
    </>
  );
}
