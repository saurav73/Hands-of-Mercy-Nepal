import { Mail, MapPin } from 'lucide-react';
import { goHomeSection } from '../lib/router';

export default function Footer() {
  const explore: { label: string; action: () => void }[] = [
    { label: 'What we do', action: () => goHomeSection('work') },
    { label: 'A day here', action: () => goHomeSection('day') },
    { label: 'About us', action: () => goHomeSection('about') },
    { label: 'How you can help', action: () => goHomeSection('involved') },
  ];

  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-clay">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-paper" aria-hidden="true">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </span>
            <span className="font-serif text-lg tracking-tight">
              Hands of Mercy <span className="text-faint">Nepal</span>
            </span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Free tuition, homework help, and lunch for children in Bungmati,
            Lalitpur Metropolitan-22, run by neighbours in the local fellowship community.
          </p>
        </div>

        <nav aria-label="Explore">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-faint">Explore</p>
          <ul className="mt-3 space-y-0.5 text-sm">
            <li>
              <a href="#/" className="inline-block py-2 text-muted transition-colors hover:text-claydeep">Home</a>
            </li>
            <li>
              <a href="#/gallery" className="inline-block py-2 text-muted transition-colors hover:text-claydeep">Gallery</a>
            </li>
            {explore.map((l) => (
              <li key={l.label}>
                <button onClick={l.action} className="py-2 text-left text-muted transition-colors hover:text-claydeep">
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-faint">Find us</p>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" strokeWidth={1.75} />
              Bungmati, Lalitpur Metropolitan-22, Bagmati Province, Nepal
            </li>
            <li>
              <a
                href="mailto:info@handsofmercynepal.org.np"
                className="flex min-h-[44px] items-center gap-2 transition-colors hover:text-claydeep"
              >
                <Mail className="h-4 w-4 shrink-0 text-clay" strokeWidth={1.75} />
                info@handsofmercynepal.org.np
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-faint sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} Hands of Mercy Nepal. All are welcome.</p>
          <p>Made with care in Bungamati.</p>
        </div>
      </div>
    </footer>
  );
}
