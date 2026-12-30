import { ArrowRight } from 'lucide-react';
import { SectionHead, Reveal } from './ui';
import painting from '../assets/img/painting.webp';
import play from '../assets/img/play.webp';
import meal from '../assets/img/meal.webp';

const previews = [
  {
    src: painting,
    alt: 'Photo of children drawing and painting',
    label: 'Open the gallery: children drawing and painting',
  },
  {
    src: play,
    alt: 'Photo of children playing outdoors',
    label: 'Open the gallery: children playing outdoors',
  },
  {
    src: meal,
    alt: 'Photo of children sharing a warm meal',
    label: 'Open the gallery: children sharing a warm meal',
  },
];

export default function GalleryPreview() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            eyebrow="Gallery"
            title={
              <>
                Glimpses of <em className="font-normal text-claydeep">daily life.</em>
              </>
            }
            lede="Stock photographs of afternoons like ours: learning, playing, and eating together."
          />
          <Reveal delay={120}>
            <a
              href="#/gallery"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/15 bg-paper px-6 py-3 text-sm font-semibold transition-colors hover:border-clay hover:text-claydeep"
            >
              Open the gallery
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-5">
          {previews.map((p, i) => (
            <Reveal key={p.alt} delay={i * 100}>
              <a
                href="#/gallery"
                className="block overflow-hidden rounded-2xl border border-line"
                aria-label={p.label}
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
