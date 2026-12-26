/**
 * Shared page shell: Navbar, a skip-to-content link, the routed page via
 * Outlet, then the Footer. Used by every route in App.tsx.
 */
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { useLang } from '@/contexts/LanguageContext';

/** Matches the static <title> in index.html, shown on the home route. */
const HOME_TITLE = 'Hands of Mercy Nepal | Free Tuition & Educational Care';

export function PageLayout() {
  const { t } = useLang();
  const { pathname } = useLocation();

  // The SPA never changed document.title, so every route shared the
  // index.html title in tabs, history, and bookmarks. Derive it from the
  // existing translated nav labels (no new i18n keys); re-runs on language
  // switch because `t` changes with the locale.
  useEffect(() => {
    const pageTitles: Record<string, string> = {
      '/about': t.navAbout,
      '/education': t.navEducation,
      '/impact': t.navImpact,
      '/stories': t.navStories,
      '/gallery': t.navGallery,
      '/get-involved': t.navGetInvolved,
      '/contact': t.navContact,
    };
    const pageTitle = pathname === '/' ? null : pageTitles[pathname] ?? t.notFoundTitle;
    document.title = pageTitle ? `${pageTitle} | Hands of Mercy Nepal` : HOME_TITLE;
  }, [pathname, t]);
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:p-4 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:m-4"
      >
        {t.skipToContent}
      </a>
      <Navbar />
      {/* tabIndex -1: without it the skip link only scrolls in some
          browsers (WebKit does not move focus to a non-focusable anchor
          target), so the next Tab press resumes from the header instead
          of the main content the link promised to skip to. */}
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
