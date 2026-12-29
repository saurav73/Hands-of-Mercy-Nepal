import { useEffect, useState } from 'react';

export type Route = 'home' | 'gallery';

/** Hash routes: '#/' (or anything else) -> home, '#/gallery' -> gallery. */
export function parseRoute(hash: string): Route {
  return hash.startsWith('#/gallery') ? 'gallery' : 'home';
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
  const scroll = () =>
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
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
