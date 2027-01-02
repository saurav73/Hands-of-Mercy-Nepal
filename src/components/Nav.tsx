import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { goHomeSection, type Route } from '../lib/router';

function Brand() {
  return (
    <a href="#/" className="flex min-h-[44px] items-center gap-2.5" aria-label="Hands of Mercy Nepal, home">
      <span className="grid h-9 w-9 place-items-center rounded-full bg-clay">
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-paper" aria-hidden="true">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      </span>
      <span className="font-serif text-lg tracking-tight">
        Hands of Mercy <span className="text-faint">Nepal</span>
      </span>
    </a>
  );
}

export default function Nav({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mobile menu on route change (e.g. tapping the brand).
  useEffect(() => setOpen(false), [route]);

  // The menu is hidden at desktop width, so close it there too;
  // otherwise it reappears, still open, when the window narrows again.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    desktop.addEventListener('change', onChange);
    return () => desktop.removeEventListener('change', onChange);
  }, []);

  // Escape closes the mobile menu and returns focus to its toggle,
  // matching the gallery lightbox behaviour.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const linkCls = (active: boolean) =>
    `relative py-2.5 transition-colors hover:text-ink ${
      active ? 'font-semibold text-ink' : 'text-muted'
    }`;

  const desktopLinks = (
    <>
      <a href="#/" className={linkCls(route === 'home')} aria-current={route === 'home' ? 'page' : undefined}>
        Home
      </a>
      <a
        href="#/gallery"
        className={linkCls(route === 'gallery')}
        aria-current={route === 'gallery' ? 'page' : undefined}
      >
        Gallery
      </a>
      <button onClick={() => goHomeSection('work')} className={linkCls(false)}>
        What we do
      </button>
      <button onClick={() => goHomeSection('about')} className={linkCls(false)}>
        About
      </button>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Brand />

        <nav className="hidden items-center gap-8 text-[15px] md:flex" aria-label="Primary">
          {desktopLinks}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setOpen(false);
              goHomeSection('involved');
            }}
            className="hidden min-h-[44px] items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-claydeep md:inline-flex"
          >
            How you can help
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            ref={toggleRef}
            className="grid h-11 w-11 place-items-center rounded-full border border-line md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          className="border-t border-line bg-paper px-5 py-4 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-1 text-base">
            <a
              href="#/"
              onClick={() => setOpen(false)}
              aria-current={route === 'home' ? 'page' : undefined}
              className={`rounded-xl px-3 py-2.5 ${route === 'home' ? 'bg-cream font-semibold' : 'text-muted'}`}
            >
              Home
            </a>
            <a
              href="#/gallery"
              onClick={() => setOpen(false)}
              aria-current={route === 'gallery' ? 'page' : undefined}
              className={`rounded-xl px-3 py-2.5 ${route === 'gallery' ? 'bg-cream font-semibold' : 'text-muted'}`}
            >
              Gallery
            </a>
            {[
              { label: 'What we do', id: 'work' },
              { label: 'About', id: 'about' },
            ].map((l) => (
              <button
                key={l.id}
                onClick={() => {
                  setOpen(false);
                  goHomeSection(l.id);
                }}
                className="rounded-xl px-3 py-2.5 text-left text-muted"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                goHomeSection('involved');
              }}
              className="mt-2 min-h-[44px] rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper"
            >
              How you can help
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
