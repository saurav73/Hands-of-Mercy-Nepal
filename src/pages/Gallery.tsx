import { useCallback, useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { Eyebrow, Reveal } from '../components/ui';
import readingCircle from '../assets/img/reading-circle.webp';
import tuition from '../assets/img/tuition.webp';
import painting from '../assets/img/painting.webp';
import play from '../assets/img/play.webp';
import board from '../assets/img/board.webp';
import together from '../assets/img/together.webp';
import bookshelf from '../assets/img/bookshelf.webp';
import meal from '../assets/img/meal.webp';

type Shot = { src: string; title: string; caption: string; span?: boolean };

const shots: Shot[] = [
  {
    src: readingCircle,
    title: 'Reading circle time',
    caption: 'Children gather around storybooks with a volunteer.',
    span: true,
  },
  { src: tuition, title: 'One-to-one tuition', caption: 'Patient help with the day\u2019s lessons.' },
  { src: painting, title: 'Art and drawing', caption: 'Creative time with crayons and colour.' },
  { src: play, title: 'Playtime outdoors', caption: 'Room to run, laugh, and be children.' },
  { src: board, title: 'Learning at the board', caption: 'Volunteers walk through lessons step by step.' },
  { src: together, title: 'Studying together', caption: 'Homework hour, side by side.' },
  { src: bookshelf, title: 'The reading corner', caption: 'A quiet shelf of storybooks to borrow.' },
  { src: meal, title: 'Sharing a meal', caption: 'Every session ends around the same table.' },
];

function Lightbox({
  index,
  onClose,
  onPrev,
  onNext,
}: {
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const shot = shots[index];

  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onPrev();
      else if (e.key === 'ArrowRight') onNext();
      else if (e.key === 'Tab') {
        // aria-modal promises the background is inert; keep Tab inside.
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>('button');
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    [onClose, onPrev, onNext],
  );

  useEffect(() => {
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      opener?.focus();
    };
  }, [onKey]);

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${shot.title} — image ${index + 1} of ${shots.length}`}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        onClick={onClose}
        aria-label="Close gallery viewer"
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/25"
      >
        <X className="h-5 w-5" strokeWidth={2} />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous image"
        className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/25 sm:left-6"
      >
        <ChevronLeft className="h-6 w-6" strokeWidth={2} />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
        className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/25 sm:right-6"
      >
        <ChevronRight className="h-6 w-6" strokeWidth={2} />
      </button>

      <figure
        className="animate-lightbox-in w-full max-w-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={shot.src}
          alt={`Photo: ${shot.title}. ${shot.caption}`}
          className="max-h-[74vh] w-full rounded-2xl object-cover shadow-2xl"
        />
        <figcaption className="mt-4 flex items-baseline justify-between gap-4 text-paper">
          <div>
            <p className="font-serif text-xl">{shot.title}</p>
            <p className="mt-1 text-sm text-paper/70">{shot.caption}</p>
          </div>
          <p className="shrink-0 text-sm tabular-nums text-paper/60">
            {index + 1} / {shots.length}
          </p>
        </figcaption>
      </figure>
    </div>
  );
}

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'Gallery, Hands of Mercy Nepal';
    return () => {
      document.title = 'Hands of Mercy Nepal, Free Tuition and Meals for Children in Bungamati';
    };
  }, []);

  // Stable identity: an inline onClose would re-run the lightbox effect
  // on every photo change and yank focus back to the close button.
  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? i : (i - 1 + shots.length) % shots.length)),
    [],
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? i : (i + 1) % shots.length)),
    [],
  );

  return (
    <div>
      {/* header */}
      <section className="grain relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 right-[10%] h-80 w-80 rounded-full bg-clay/20 blur-[110px]" />
          <div className="absolute bottom-0 left-[5%] h-64 w-64 rounded-full bg-amber-300/25 blur-[110px]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-16 sm:px-8 sm:pt-24">
          <Reveal>
            <Eyebrow>Gallery</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-5 max-w-3xl font-serif text-4xl font-light leading-[1.08] tracking-tight sm:text-6xl">
              Small moments from <em className="text-claydeep">our days.</em>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Moments from a typical afternoon at Hands of Mercy — the tuition
              table, the reading circle, playtime, and the shared meal.
            </p>
          </Reveal>
        </div>
      </section>

      {/* grid */}
      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {shots.map((s, i) => (
            <Reveal
              key={s.title}
              delay={(i % 4) * 80}
              className={s.span ? 'col-span-2 row-span-2' : ''}
            >
              <button
                onClick={() => setActive(i)}
                className="group relative block h-full w-full overflow-hidden rounded-2xl border border-line bg-cream text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-clay/15"
                aria-label={`Open larger view: ${s.title}`}
              >
                <img
                  src={s.src}
                  alt={`Photo: ${s.title}. ${s.caption}`}
                  // The big first photo is the page's main visual, so it
                  // should not wait behind lazy loading like the rest.
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : 'auto'}
                  decoding="async"
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] ${
                    s.span ? 'aspect-square lg:aspect-auto lg:h-full lg:min-h-[420px]' : 'aspect-square'
                  }`}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-serif text-lg leading-tight text-paper">{s.title}</span>
                    <Expand className="h-4 w-4 shrink-0 text-paper/80" strokeWidth={2} />
                  </span>
                  <span className="mt-0.5 block text-xs text-paper/75">{s.caption}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <p className="text-sm text-faint">
            These are stock photographs illustrating our afternoons, not photos
            of the children who come here. We&rsquo;ll share real photos from our
            sessions here as the collection grows.
          </p>
        </Reveal>
      </section>

      {active !== null && (
        <Lightbox index={active} onClose={close} onPrev={prev} onNext={next} />
      )}
    </div>
  );
}
