/**
 * Shared page shell: Navbar, a skip-to-content link, the routed page via
 * Outlet, then the Footer. Used by every route in App.tsx.
 */
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { useLang } from '@/contexts/LanguageContext';

export function PageLayout() {
  const { t } = useLang();
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:p-4 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:m-4"
      >
        {t.skipToContent}
      </a>
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
