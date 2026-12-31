import { HandHeart, Backpack, Megaphone, MapPin, Mail, Check, Clock, Footprints, Send } from 'lucide-react';
import { SectionHead, Eyebrow, Reveal } from './ui';
import boardImg from '../assets/img/board.webp';

const ways = [
  {
    icon: HandHeart,
    title: 'Give your time',
    text: 'Come for an afternoon and help with tutoring, reading, or homework. Even an hour makes a difference to a child who is stuck. You do not need a teaching degree, just patience and kindness.',
  },
  {
    icon: Backpack,
    title: 'Help with lunch and supplies',
    text: 'Ingredients for the daily lunch, notebooks, pencils, or storybooks. Small things are used up quickly here, and they are always welcome.',
  },
  {
    icon: Megaphone,
    title: 'Tell a family',
    text: 'Most children find us because a neighbour told their parents. If you know a family in Bungamati whose child is struggling with schoolwork, please let them know we are here.',
  },
];

const values = [
  'Everything is completely free',
  'Open to every child in the area',
  'Run by local volunteers',
  'Rooted in the neighbourhood fellowship',
];

const visitTips = [
  { icon: Clock, text: 'Afternoons are the liveliest time to drop by' },
  { icon: Footprints, text: 'Just walk in, no sign-up or appointment needed' },
  { icon: Send, text: 'Writing to us first is always welcome' },
];

export default function Involved() {
  return (
    <>
      <section id="about" className="scroll-mt-20 border-t border-line focus:outline-none" tabIndex={-1}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <img
              src={boardImg}
              alt="Photo of a volunteer teaching children at a small chalkboard"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[2rem] border border-line object-cover"
            />
          </Reveal>

          <div>
            <SectionHead eyebrow="About us" title={<>A neighbourhood effort.</>} />
            <Reveal delay={100}>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
                <p>
                  Hands of Mercy Nepal began as a small effort in our own
                  neighbourhood of Bungamati, Lalitpur. It is rooted in the
                  local fellowship community at Jyoti Great Commission
                  Fellowship, Bungamati Church, and the people who help here
                  live close by, within walking distance of the children.
                </p>
                <p>
                  We believe learning should not depend on what a family can
                  pay. So the tuition is free, the homework help is free, the
                  books are free, and so is lunch.
                </p>
              </div>
            </Reveal>
            <Reveal delay={160}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {values.map((v) => (
                  <li key={v} className="flex items-start gap-2.5 text-base font-medium">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-clay/12">
                      <Check className="h-3 w-3 text-claydeep" strokeWidth={2.5} />
                    </span>
                    {v}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="involved" className="scroll-mt-20 border-t border-line bg-cream/50 focus:outline-none" tabIndex={-1}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionHead
            eyebrow="How you can help"
            title={<>Lend a hand, in a small way.</>}
            lede="We are always glad to welcome new helpers. Here are the simple ways people help us."
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-7">
            {ways.map((w, i) => (
              <Reveal key={w.title} delay={i * 110}>
                <div className="h-full rounded-[1.75rem] border border-line bg-paper p-8">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-clay/10">
                    <w.icon className="h-6 w-6 text-claydeep" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-5 font-serif text-xl">{w.title}</h3>
                  <p className="mt-2.5 text-base leading-relaxed text-muted">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140} className="mt-12 text-center">
            <a
              href="mailto:info@handsofmercynepal.org.np?subject=I%27d%20like%20to%20volunteer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-claydeep"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              Write to us about helping
            </a>
          </Reveal>
        </div>
      </section>

      <section id="visit" className="scroll-mt-20 border-t border-line">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 sm:py-24">
          <Reveal>
            <Eyebrow>
              <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
              Visit us
            </Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mx-auto mt-6 max-w-2xl font-serif text-3xl font-light leading-tight tracking-tight sm:text-5xl">
              Come and see an afternoon <em className="font-normal text-claydeep">for yourself.</em>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-muted">
              Bungmati, Lalitpur Metropolitan-22, Bagmati Province, Nepal
            </p>
          </Reveal>
          <Reveal delay={180}>
            <ul className="mx-auto mt-8 flex max-w-2xl flex-col items-center justify-center gap-3 text-base text-muted sm:flex-row sm:gap-8">
              {visitTips.map((t) => (
                <li key={t.text} className="flex items-center gap-2">
                  <t.icon className="h-4 w-4 shrink-0 text-clay" strokeWidth={1.75} />
                  {t.text}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={220}>
            <a
              href="mailto:info@handsofmercynepal.org.np"
              className="mt-9 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-ink/20 px-7 py-3 text-sm font-semibold transition-colors hover:border-clay hover:text-claydeep"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              info@handsofmercynepal.org.np
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
