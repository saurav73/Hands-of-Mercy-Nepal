import { ArrowRight, MapPin, BadgeCheck, HeartHandshake } from 'lucide-react';
import readingCircle from '../assets/img/reading-circle.webp';
import { goHomeSection } from '../lib/router';

const facts = [
  { icon: BadgeCheck, label: 'Free for every child' },
  { icon: HeartHandshake, label: 'Run by local volunteers' },
  { icon: MapPin, label: 'Lalitpur Metropolitan-22, Bungmati' },
];

export default function Hero() {
  return (
    <section>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-2 lg:pb-24">
        {/* copy */}
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-clay/25 bg-cream px-4 py-2 text-xs font-medium text-muted">
            <span className="rounded-full bg-clay px-2.5 py-0.5 font-semibold uppercase tracking-wider text-paper">
              Bungamati
            </span>
            Hands of Mercy Nepal
          </p>

          <h1 className="mt-6 font-serif text-4xl font-light leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            After school, children come here to study, do their homework, and
            share <em className="font-normal text-claydeep">lunch.</em>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Hands of Mercy Nepal is a small neighbourhood group in Bungmati,
            Lalitpur Metropolitan-22. Local children come to us after school for tutoring,
            homework help and a free lunch, all in one friendly place.
            Everything here is free.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => goHomeSection('work')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-clay px-7 py-3 text-sm font-semibold text-paper transition-colors hover:bg-claydeep"
            >
              See what we do
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>
            <a
              href="#/gallery"
              className="inline-flex min-h-[44px] items-center rounded-full border border-ink/15 px-7 py-3 text-sm font-semibold transition-colors hover:border-clay hover:text-claydeep"
            >
              Visit the gallery
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-muted">
            {facts.map((f) => (
              <li key={f.label} className="flex items-center gap-2">
                <f.icon className="h-4 w-4 text-clay" strokeWidth={1.75} />
                {f.label}
              </li>
            ))}
          </ul>
        </div>

        {/* picture */}
        <div className="mx-auto w-full max-w-[440px]">
          <img
            src={readingCircle}
            alt="Photo of children sitting in a reading circle with a volunteer"
            className="aspect-[4/5] w-full rounded-[2rem] border border-line object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
