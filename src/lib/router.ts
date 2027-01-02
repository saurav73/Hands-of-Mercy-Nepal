import { useEffect, useState } from 'react';

export type Route = 'home' | 'gallery';

/** Hash routes: '#/' (or anything else) -> home, '#/gallery' -> gallery. */
export function parseRoute(hash: string): Route {
  // Exact match only: '#/galleryfoo' is not the gallery page.
  return hash === '#/gallery' || hash === '#/gallery/' ? 'gallery' : 'home';
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === 'undefined' ? 'home' : parseRoute(window.location.hash),
  );

  useEffect(() => {
    const onChange = () => {
      setRoute(parseRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

/** Go to the home page and smooth-scroll to a section id. */
export function goHomeSection(id: string) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scroll = () => {
    const el = document.getElementById(id);
    if (!el) return;
    // Move focus with the view, so keyboard and screen-reader users
    // land on the section instead of tabbing on from the nav or footer.
    el.focus({ preventScroll: true });
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };
  if (parseRoute(window.location.hash) !== 'home') {
    window.location.hash = '#/';
    window.setTimeout(scroll, 140);
  } else {
    if (window.location.hash && window.location.hash !== '#/') {
      window.history.replaceState(null, '', '#/');
    }
    scroll();
  }
}
