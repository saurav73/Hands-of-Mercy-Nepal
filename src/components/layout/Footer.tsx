/**
 * Site footer: contact details pulled from ORG_INFO, quick-link columns,
 * and the heart branding.
 */
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';
import { Logo } from '@/components/branding/Logo';
import { Container } from '@/components/ui/Container';
import { useLang } from '@/contexts/LanguageContext';
import { ORG_INFO, CONTACT_PHONE_HREF } from '@/data/organizationData';

export function Footer() {
  const { t } = useLang();
  const links = [
    { label: t.navHome, to: '/' },
    { label: t.navAbout, to: '/about' },
    { label: t.navEducation, to: '/education' },
    { label: t.navImpact, to: '/impact' },
    { label: t.navStories, to: '/stories' },
    { label: t.navGallery, to: '/gallery' },
    { label: t.navGetInvolved, to: '/get-involved' },
    { label: t.navContact, to: '/contact' },
  ];
  return (
    <footer className="border-t border-line">
      <Container>
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <Logo size="sm" />
            <p className="mt-4 text-sm text-muted leading-relaxed max-w-xs">{t.footerMission}</p>
            <div className="flex flex-col gap-3 mt-6">
              <a href={`mailto:${ORG_INFO.contact.email}`} className="flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors">
                <Mail className="h-4 w-4" /> {ORG_INFO.contact.email}
              </a>
              {CONTACT_PHONE_HREF ? (
                <a href={CONTACT_PHONE_HREF} className="flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors">
                  <Phone className="h-4 w-4" /> {ORG_INFO.contact.phone}
                </a>
              ) : (
                <span className="flex items-center gap-2 text-sm text-muted">
                  <Phone className="h-4 w-4" /> {ORG_INFO.contact.phone}
                </span>
              )}
              <a href={`https://maps.google.com/?q=${encodeURIComponent(ORG_INFO.location.fullAddress)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors">
                <MapPin className="h-4 w-4" /> {ORG_INFO.location.town}
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase text-faint mb-4">{t.footerNavigate}</h4>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-muted hover:text-ink transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-widest uppercase text-faint mb-4">{t.footerAboutHeading}</h4>
            <p className="text-sm text-muted leading-relaxed">
              {t.footerAboutText}
            </p>
          </div>
        </div>

        <div className="border-t border-line py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-faint">&copy; {new Date().getFullYear()} {ORG_INFO.name}</p>
          <p className="flex items-center gap-1.5 text-xs text-faint">
            {t.footerMadeWith} <Heart className="h-3 w-3 text-red-400 fill-current" /> {t.footerForNepal}
          </p>
        </div>
      </Container>
    </footer>
  );
}
