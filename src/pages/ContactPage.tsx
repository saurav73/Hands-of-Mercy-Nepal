/**
 * Contact page: contact details, form, and the Contact3D envelope hero
 * scene.
 */
import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Clock, ArrowRight, CheckCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { useLang } from '@/contexts/LanguageContext';
import { ORG_INFO, CONTACT_PHONE_HREF } from '@/data/organizationData';
import { Contact3D } from '@/components/three/Contact3D';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';

export function ContactPage() {
  const { t } = useLang();
  const INFO = [
    { icon: Mail, label: t.contactEmailLabel, value: ORG_INFO.contact.email, href: `mailto:${ORG_INFO.contact.email}` },
    { icon: Phone, label: t.contactPhoneLabel, value: ORG_INFO.contact.phone, href: CONTACT_PHONE_HREF },
    { icon: MapPin, label: t.contactLocation, value: ORG_INFO.location.fullAddress, href: `https://maps.google.com/?q=${encodeURIComponent(ORG_INFO.location.fullAddress)}`, external: true },
    { icon: Clock, label: t.contactHoursLabel, value: t.contactHoursValue, href: null },
  ];
  const [form, setForm] = useState({ name: '', email: '', subject: 'general', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const sendTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Cancel a pending "sent" transition on unmount so navigating away
  // mid-send does not set state on an unmounted page.
  useEffect(() => () => {
    if (sendTimer.current) clearTimeout(sendTimer.current);
  }, []);

  // Editing a field clears its error at once; otherwise a corrected
  // field stayed aria-invalid (red border, stale error text) until the
  // next submit re-ran validation.
  const updateField = (field: 'name' | 'email' | 'subject' | 'message', value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = t.contactRequired;
    // Test the trimmed address: a pasted/autofilled email with a stray
    // leading or trailing space is valid once trimmed (as name/message
    // already assume), but the raw value failed the regex outright.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = t.contactValidEmail;
    if (!form.message.trim() || form.message.trim().length < 10) e.message = t.contactMinLength;
    setErrors(e);
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ignore duplicate submit events while a send is already in flight,
    // so a second timer cannot race the first one's reset.
    if (sending) return;
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      // Move focus to the first invalid field so keyboard and
      // screen-reader users land on its aria-describedby error instead
      // of staying on the submit button with no cue anything failed.
      const firstInvalid = ['name', 'email', 'message'].find((field) => validationErrors[field]);
      if (firstInvalid) document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    setSending(true);
    sendTimer.current = setTimeout(() => { setSending(false); setSent(true); setForm({ name: '', email: '', subject: 'general', message: '' }); }, 1500);
  };

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="pt-28 pb-16 md:pt-40 md:pb-24">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs tracking-widest uppercase text-faint mb-6">{t.contactEyebrow}</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]">
                {t.contactTitle}
              </h1>
              <p className="mt-7 text-lg text-muted leading-relaxed max-w-2xl">{t.contactLead}</p>
            </div>
            <div className="h-[300px] md:h-[400px]">
              <Contact3D />
            </div>
          </div>
        </Container>
      </section>

      {/* Content */}
      <section className="py-24 bg-bg rounded-4xl mx-4 my-8">
        <Container>
          <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-3">
              {INFO.map((item, i) => (
                <ScrollReveal key={item.label} delay={i * 0.08}>
                  <div className="rounded-3xl bg-white border border-line p-5 hover:shadow-card transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-bg flex items-center justify-center shrink-0">
                        <item.icon className="h-5 w-5 text-ink" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-faint uppercase tracking-wider mb-0.5">{item.label}</p>
                        {item.href ? (
                          <a href={item.href} {...('external' in item && item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="text-sm font-medium text-ink hover:text-muted transition-colors">{item.value}</a>
                        ) : (
                          <p className="text-sm font-medium text-ink">{item.value}</p>
                        )}
                        {item.label === t.contactPhoneLabel && <PlaceholderNotice className="mt-1.5" />}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <ScrollReveal>
                <div className="rounded-3xl bg-white border border-line p-8">
                  <h2 className="text-2xl font-semibold text-ink mb-1">{t.contactFormTitle}</h2>
                  <p className="text-sm text-muted mb-6">{t.contactFormNote}</p>
                  {sent ? (
                    <div className="py-16 text-center" role="status">
                      <div className="w-14 h-14 rounded-full bg-bg flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="h-7 w-7 text-ink" />
                      </div>
                      <h3 className="text-xl font-semibold text-ink mb-2">{t.contactSentTitle}</h3>
                      <p className="text-sm text-muted">{t.contactSuccess}</p>
                      <button onClick={() => setSent(false)} className="mt-5 text-sm font-medium text-ink hover:underline">{t.contactSendAnother}</button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate aria-busy={sending} className="space-y-4">
                      {/* Fields are disabled while sending (aria-busy above):
                          edits made during the send were silently wiped when
                          the form reset on success. */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-name" className="block text-xs font-semibold text-faint mb-1.5">{t.contactName}</label>
                          <input id="contact-name" name="name" autoComplete="name" disabled={sending} aria-required="true" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'contact-name-error' : undefined} value={form.name} onChange={(e) => updateField('name', e.target.value)}
                            className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none transition-colors ${errors.name ? 'border-red-300 bg-red-50/50' : 'border-line bg-bg focus:border-ink focus:bg-white'}`}
                            placeholder={t.contactNamePlaceholder} />
                          {errors.name && <p id="contact-name-error" className="text-xs text-red-500 mt-1">{errors.name}</p>}
                        </div>
                        <div>
                          <label htmlFor="contact-email" className="block text-xs font-semibold text-faint mb-1.5">{t.contactEmail}</label>
                          <input id="contact-email" name="email" type="email" autoComplete="email" disabled={sending} aria-required="true" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'contact-email-error' : undefined} value={form.email} onChange={(e) => updateField('email', e.target.value)}
                            className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none transition-colors ${errors.email ? 'border-red-300 bg-red-50/50' : 'border-line bg-bg focus:border-ink focus:bg-white'}`}
                            placeholder={t.contactEmailPlaceholder} />
                          {errors.email && <p id="contact-email-error" className="text-xs text-red-500 mt-1">{errors.email}</p>}
                        </div>
                      </div>
                      <div>
                        <label htmlFor="contact-subject" className="block text-xs font-semibold text-faint mb-1.5">{t.contactSubject}</label>
                        <select id="contact-subject" name="subject" disabled={sending} value={form.subject} onChange={(e) => updateField('subject', e.target.value)}
                          className="w-full px-4 py-3 rounded-2xl border border-line bg-bg text-sm outline-none focus:border-ink focus:bg-white transition-colors">
                          <option value="general">{t.contactSubjectGeneral}</option>
                          <option value="donate">{t.contactSubjectDonate}</option>
                          <option value="volunteer">{t.contactSubjectVolunteer}</option>
                          <option value="partner">{t.contactSubjectPartner}</option>
                          <option value="visit">{t.contactSubjectVisit}</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="contact-message" className="block text-xs font-semibold text-faint mb-1.5">{t.contactMessage}</label>
                        <textarea id="contact-message" name="message" rows={5} disabled={sending} aria-required="true" aria-invalid={!!errors.message} aria-describedby={errors.message ? 'contact-message-error' : undefined} value={form.message} onChange={(e) => updateField('message', e.target.value)}
                          className={`w-full px-4 py-3 rounded-2xl border text-sm outline-none transition-colors resize-none ${errors.message ? 'border-red-300 bg-red-50/50' : 'border-line bg-bg focus:border-ink focus:bg-white'}`}
                          placeholder={t.contactMessagePlaceholder} />
                        {errors.message && <p id="contact-message-error" className="text-xs text-red-500 mt-1">{errors.message}</p>}
                      </div>
                      <button type="submit" className="w-full rounded-full py-3.5 bg-ink text-white text-sm font-medium hover:bg-ink/90 transition-all inline-flex items-center justify-center gap-2" disabled={sending}>
                        {sending ? t.contactSending : t.contactSend} <ArrowRight className="h-4 w-4" />
                      </button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
