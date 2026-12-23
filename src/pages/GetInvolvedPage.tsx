/**
 * Get Involved page: volunteer and donate calls to action with an FAQ
 * accordion and the Volunteer3D donation-box hero scene.
 */
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Heart, BookOpen, Users, Megaphone, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { useLang } from '@/contexts/LanguageContext';
import { Volunteer3D } from '@/components/three/Volunteer3D';

export function GetInvolvedPage() {
  const { t } = useLang();
  const involvement = [
    { icon: Heart, title: t.getInvolvedWay1Title, desc: t.getInvolvedWay1Desc },
    { icon: BookOpen, title: t.getInvolvedWay2Title, desc: t.getInvolvedWay2Desc },
    { icon: Users, title: t.getInvolvedWay3Title, desc: t.getInvolvedWay3Desc },
    { icon: Megaphone, title: t.getInvolvedWay4Title, desc: t.getInvolvedWay4Desc },
  ];
  const faqs = [
    { q: t.getInvolvedFaq1Q, a: t.getInvolvedFaq1A },
    { q: t.getInvolvedFaq2Q, a: t.getInvolvedFaq2A },
    { q: t.getInvolvedFaq3Q, a: t.getInvolvedFaq3A },
    { q: t.getInvolvedFaq4Q, a: t.getInvolvedFaq4A },
    { q: t.getInvolvedFaq5Q, a: t.getInvolvedFaq5A },
  ];
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-40 md:pb-24">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs tracking-widest uppercase text-faint mb-6">{t.getInvolvedEyebrow}</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]">
                {t.getInvolvedTitle}
              </h1>
              <p className="mt-7 text-lg text-muted leading-relaxed max-w-xl">{t.getInvolvedLead}</p>
            </div>
            <div className="h-[300px] md:h-[400px]">
              <Volunteer3D />
            </div>
          </div>
        </Container>
      </section>

      {/* Ways to Help */}
      <section className="py-24 bg-bg rounded-4xl mx-4 my-8">
        <Container>
          <div className="text-center mb-14">
            <ScrollReveal>
              <p className="text-xs tracking-widest uppercase text-faint mb-4">{t.getInvolvedEyebrow}</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">{t.getInvolvedWaysTitle}</h2>
            </ScrollReveal>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {involvement.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.08}>
                <div className="group bg-white rounded-3xl border border-line p-8 hover:shadow-card transition-all duration-300 h-full">
                  <div className="w-12 h-12 rounded-2xl bg-bg flex items-center justify-center mb-5 group-hover:bg-ink group-hover:text-white transition-all">
                    <item.icon className="h-5 w-5 text-ink group-hover:text-white transition-all" />
                  </div>
                  <h3 className="text-xl font-semibold text-ink mb-2">{item.title}</h3>
                  <p className="text-[15px] text-muted leading-relaxed mb-5">{item.desc}</p>
                  <Link to="/contact" className="text-sm font-medium text-ink hover:gap-2 inline-flex items-center gap-1 transition-all">
                    {t.ctaContactUs} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-32">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <ScrollReveal>
                <p className="text-xs tracking-widest uppercase text-faint mb-4">{t.getInvolvedFaqEyebrow}</p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">{t.faqTitle}</h2>
              </ScrollReveal>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <ScrollReveal key={i} delay={i * 0.05}>
                  <div className="rounded-3xl border border-line overflow-hidden">
                    {/* Heading-wrapped toggle + labelled region panel, per
                        the accordion pattern: heading navigation reaches
                        each question, and the open panel is announced as
                        a region named by its question. */}
                    <h3>
                      <button
                        id={`faq-button-${i}`}
                        className="w-full flex items-center justify-between p-5 text-left bg-bg hover:bg-line/50 transition-colors"
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        aria-expanded={openFaq === i}
                        aria-controls={`faq-panel-${i}`}
                      >
                        <span className="font-medium text-ink text-sm pr-4">{faq.q}</span>
                        <ChevronDown aria-hidden="true" className={`h-5 w-5 text-faint shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                      </button>
                    </h3>
                    <AnimatePresence>
                      {openFaq === i && (
                        <motion.div id={`faq-panel-${i}`} role="region" aria-labelledby={`faq-button-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                          <p className="px-5 pb-5 text-[15px] text-muted leading-relaxed">{faq.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4 tracking-tight">{t.getInvolvedCtaTitle}</h2>
            <p className="text-muted mb-8 max-w-xl mx-auto text-lg">{t.getInvolvedCtaDesc}</p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-ink text-white text-sm font-medium rounded-full hover:bg-ink/90 transition-all">
              {t.getInvolved1Cta} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
