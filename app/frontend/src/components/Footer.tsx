import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { LanguageToggle } from './LanguageToggle';
import { Mail, MapPin, Linkedin, Twitter, Instagram } from 'lucide-react';

export function Footer() {
  const { language } = useLanguage();
  const t = useTranslation(language);

  const quickLinks = [
    { name: t.nav.about, href: '/about' },
    { name: t.nav.whatWeDo, href: '/what-we-do' },
    { name: t.nav.governance, href: '/governance' },
    { name: t.nav.partners, href: '/partners' },
    { name: t.nav.investment, href: '/investment' },
    { name: t.nav.insights, href: '/insights' },
    { name: t.nav.contact, href: '/contact' },
  ];

  const legalLinks = [
    { name: t.footer.privacy, href: '/privacy' },
    { name: t.footer.terms, href: '/terms' },
    { name: t.footer.disclaimer, href: '/disclaimer' },
  ];

  return (
    <footer className="relative bg-burgundy text-ivory">
      <div className="absolute inset-0 african-pattern opacity-5"></div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand — white logo */}
          <div className="space-y-4 lg:col-span-1">
            <img
              src="/assets/logos/IMG_4267.PNG"
              alt="Hazina Holding"
              className="h-12 w-auto"
            />
            <p className="text-sm text-ivory/80">{t.footer.tagline}</p>
            <div className="flex items-center space-x-3">
              <a href="#" className="text-ivory/60 hover:text-gold transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-ivory/60 hover:text-gold transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-ivory/60 hover:text-gold transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="mailto:contact@hazina-holding.com" className="text-ivory/60 hover:text-gold transition-colors" aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold font-semibold mb-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-ivory/80 hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-gold font-semibold mb-4">{t.footer.legal}</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-sm text-ivory/80 hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices */}
          <div>
            <h3 className="text-gold font-semibold mb-4">{t.footer.offices}</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <MapPin size={16} className="text-gold mt-1 flex-shrink-0" />
                <p className="text-sm text-ivory/80">{t.footer.dubai}</p>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin size={16} className="text-gold mt-1 flex-shrink-0" />
                <p className="text-sm text-ivory/80">{t.footer.mauritius}</p>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin size={16} className="text-gold mt-1 flex-shrink-0" />
                <p className="text-sm text-ivory/80">{t.footer.drc}</p>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin size={16} className="text-gold mt-1 flex-shrink-0" />
                <p className="text-sm text-ivory/80">{t.footer.car}</p>
              </div>
            </div>
          </div>

          {/* Contact & Language */}
          <div>
            <h3 className="text-gold font-semibold mb-4">
              {language === 'fr' ? 'Contact' : 'Contact'}
            </h3>
            <div className="space-y-3 mb-4">
              <a
                href="mailto:contact@hazina-holding.com"
                className="flex items-start space-x-2 text-sm text-ivory/80 hover:text-gold transition-colors"
              >
                <Mail size={16} className="text-gold mt-0.5 flex-shrink-0" />
                <span>contact@hazina-holding.com</span>
              </a>
            </div>
            <div className="mt-4">
              <p className="text-sm text-ivory/60 mb-2">{language === 'fr' ? 'Langue' : 'Language'}: </p>
              <LanguageToggle />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gold/20">
          <p className="text-center text-sm text-ivory/60">{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}