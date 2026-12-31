import { BookOpen, PencilLine, UtensilsCrossed, ArrowRight } from 'lucide-react';
import { SectionHead, Reveal } from './ui';
import tuitionImg from '../assets/img/tuition.webp';
import togetherImg from '../assets/img/together.webp';
import mealImg from '../assets/img/meal.webp';

const parts = [
  {
    icon: BookOpen,
    image: tuitionImg,
    alt: 'Photo of a volunteer tutor helping two children with their books',
    title: 'Tutoring and study help',
    text: 'Volunteers sit with the children and go through their school lessons at an easy pace, in small groups, until things make sense. Maths, science, English, Nepali, whatever the school day brought.',
  },
  {
    icon: PencilLine,
    image: togetherImg,
    alt: 'Photo of children doing their homework side by side with a helper',
    title: 'Homework help',
    text: 'After lessons, the children settle down to their homework with a helper beside them, so nothing is left half done, and nothing is copied without understanding it first.',
  },
  {
    icon: UtensilsCrossed,
    image: mealImg,
    alt: 'Photo of children and a volunteer sharing lunch together',
    title: 'Lunch for the children',
    text: 'We cook a simple, warm lunch and eat it together. Children learn better, and feel better, when they are not hungry.',
  },
];

const afternoon = [
  {
    title: 'First, tuition',
    text: 'We go over the day\u2019s school lessons together and revise what was taught in class.',
  },
  {
    title: 'Then, homework',
    text: 'The children work through their homework with a volunteer sitting beside them.',
  },
  {
    title: 'Last, lunch',
    text: 'We sit down together and share lunch before everyone heads home.',
  },
];

export default function Work() {
  return (
    <>
      <section id="work" className="scroll-mt-20 border-t border-line focus:outline-none" tabIndex={-1}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionHead
            eyebrow="What we do"
            title={<>Three simple things.</>}
            lede="We help children understand their lessons, finish their homework, and eat a good lunch before they go home. Everything here is free for the children."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-7">
            {parts.map((p, i) => (
              <Reveal key={p.title} delay={i * 110}>
                <article className="h-full overflow-hidden rounded-[1.75rem] border border-line bg-paper">
                  <div className="relative">
                    <img
                      src={p.image}
                      alt={p.alt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <span className="absolute bottom-4 left-4 grid h-11 w-11 place-items-center rounded-2xl bg-paper shadow-md">
                      <p.icon className="h-5 w-5 text-claydeep" strokeWidth={1.75} />
                    </span>
                  </div>
                  <div className="p-7">
                    <h3 className="font-serif text-[1.35rem] leading-snug">{p.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-muted">{p.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <p className="mx-auto mt-12 max-w-2xl text-center text-lg leading-relaxed text-muted">
              There is no fee, no admission test, and no paperwork. If a child
              from the area needs a quiet place to study, there is a chair
              waiting for them.
            </p>
          </Reveal>
        </div>
      </section>

      {/* a day here */}
      <section id="day" className="scroll-mt-20 border-t border-line bg-cream/50 focus:outline-none" tabIndex={-1}>
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionHead
            eyebrow="A day here"
            title={<>Who comes, and how an afternoon goes.</>}
            lede="The children who come here live nearby, in the streets and lanes around Bungamati. They arrive after school with their bags and the day\u2019s homework, and this is how the afternoon usually unfolds."
          />

          <ol className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
            {afternoon.map((step, i) => (
              <li key={step.title} className="h-full">
                <Reveal delay={i * 110} className="h-full">
                  <div className="h-full rounded-[1.75rem] border border-line bg-paper p-8">
                    <span
                      aria-hidden="true"
                      className="font-serif text-5xl font-light leading-none text-clay/40"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-5 font-serif text-xl">{step.title}</h3>
                    <p className="mt-2.5 text-base leading-relaxed text-muted">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal delay={120} className="mt-10 text-center">
            <a
              href="#/gallery"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-claydeep transition-colors hover:text-clay"
            >
              See moments from our days in the gallery
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
