/**
 * Site header: sticky animated navbar with route links, the EN/NE language
 * toggle, active-route highlighting, and an animated mobile menu.
 */
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from '@/components/branding/Logo';
import { Container } from '@/components/ui/Container';
import { useLang } from '@/contexts/LanguageContext';
import { cn } from '@/utils/cn';

export function Navbar() {
  const { t, lang, toggleLang } = useLang();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  // Closing via Escape, the backdrop, or the close button should hand
  // focus back to the toggle that opened the drawer; a route change
  // closes it too (below) but must not yank focus back to the header.
  const closeMobile = () => {
    setMobileOpen(false);
    mobileToggleRef.current?.focus();
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    // Sync once on mount: a reload with restored scroll (or a
    // #main-content anchor) starts scrolled, but no scroll event fires
    // until the visitor moves, leaving the header transparent over
    // page content.
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobile();
      if (e.key === 'Tab' && mobilePanelRef.current) {
        // The drawer overlays the page (scroll is locked), so Tab must
        // cycle inside it instead of walking the page underneath.
        const focusable = mobilePanelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    if (mobileOpen) {
      document.addEventListener('keydown', onKey);
      // Land keyboard/screen-reader focus inside the drawer, not on the
      // toggle behind the backdrop.
      mobileCloseRef.current?.focus();
    }
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  }, [mobileOpen]);

  // The drawer and its toggle are lg:hidden, but the scroll lock above
  // is not: widening the window (or rotating a tablet) past the lg
  // breakpoint with the menu open hid the drawer while leaving the page
  // unscrollable with no visible way to close it. Close on crossing to
  // desktop; plain setMobileOpen, not closeMobile, so focus is not
  // yanked to the now-hidden toggle.
  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => { if (e.matches) setMobileOpen(false); };
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, [mobileOpen]);

  const previousPathname = useRef(location.pathname);
  useEffect(() => {
    // Skip the initial mount: this effect also fires on first load, where
    // scrolling to the top would defeat the browser's scroll restoration
    // on refresh/back-forward and ignore a #main-content anchor in the URL.
    if (previousPathname.current === location.pathname) return;
    previousPathname.current = location.pathname;
    setMobileOpen(false);
    // Instant, not smooth: a route change should land at the top of the new
    // page, not animate past the whole previous page height. 'instant'
    // also overrides the scroll-smooth class on <html> in index.html.
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: t.navHome },
    { to: '/about', label: t.navAbout },
    { to: '/education', label: t.navEducation },
    { to: '/impact', label: t.navImpact },
    { to: '/stories', label: t.navStories },
    { to: '/gallery', label: t.navGallery },
    { to: '/get-involved', label: t.navGetInvolved },
    { to: '/contact', label: t.navContact },
  ];

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-line shadow-sm' : 'bg-transparent'
    )}>
      <Container>
        <nav className="flex items-center justify-between h-16">
          <Link to="/" className="relative z-10">
            <Logo size="sm" />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-current={location.pathname === link.to ? 'page' : undefined}
                className={cn(
                  'px-3 py-1.5 text-[13px] rounded-lg transition-colors',
                  location.pathname === link.to
                    ? 'text-ink font-medium'
                    : 'text-muted hover:text-ink'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button onClick={toggleLang} aria-label={t.navSwitchLanguage} className="flex items-center gap-1 px-2.5 py-1.5 text-[13px] text-muted hover:text-ink rounded-lg transition-colors">
              <Globe className="h-3.5 w-3.5" />
              {lang === 'en' ? 'NE' : 'EN'}
            </button>
            <Link to="/get-involved" className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium text-white bg-ink rounded-full hover:bg-ink/90 transition-colors">
              {t.navCta} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-1 relative z-10">
            <button onClick={toggleLang} aria-label={t.navSwitchLanguage} className="p-2 text-muted hover:text-ink transition-colors">
              <Globe className="h-5 w-5" />
            </button>
            <button ref={mobileToggleRef} onClick={() => (mobileOpen ? closeMobile() : setMobileOpen(true))} className="p-2 text-ink" aria-label={t.navToggleMenu} aria-expanded={mobileOpen} aria-controls="mobile-menu">
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/10 backdrop-blur-sm lg:hidden z-40" onClick={closeMobile} />
            <motion.div ref={mobilePanelRef} id="mobile-menu" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[280px] max-w-[85vw] bg-white shadow-xl z-50 lg:hidden">
              <div className="flex items-center justify-between p-5 border-b border-line">
                <Logo size="sm" />
                <button ref={mobileCloseRef} onClick={closeMobile} className="p-2 text-ink" aria-label={t.navCloseMenu}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-4">
                {navLinks.map((link) => (
                  <Link key={link.to} to={link.to}
                    aria-current={location.pathname === link.to ? 'page' : undefined}
                    className={cn(
                      'block px-3 py-3 text-sm rounded-lg transition-colors',
                      location.pathname === link.to ? 'text-ink font-medium bg-bg' : 'text-muted hover:text-ink'
                    )}>
                    {link.label}
                  </Link>
                ))}
                <div className="mt-4 pt-4 border-t border-line">
                  <Link to="/get-involved" className="flex items-center justify-center gap-2 w-full py-3 text-sm font-medium text-white bg-ink rounded-full">
                    {t.navCta} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
