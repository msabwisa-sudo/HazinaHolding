import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { LanguageToggle } from './LanguageToggle';
import { Button } from './ui/button';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language } = useLanguage();
  const t = useTranslation(language);

  const navigation = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.about, href: '/about' },
    { name: t.nav.whatWeDo, href: '/what-we-do' },
    { name: t.nav.governance, href: '/governance' },
    { name: t.nav.operations, href: '/operations' },
    { name: t.nav.partners, href: '/partners' },
    { name: t.nav.investment, href: '/investment' },
    { name: t.nav.insights, href: '/insights' },
    { name: t.nav.contact, href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-burgundy/95 backdrop-blur-sm border-b border-gold/20">
      <div className="absolute inset-0 african-pattern opacity-5"></div>
      <nav className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img
              src="/assets/logos/IMG_4267.PNG"
              alt="Hazina Holding"
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-ivory hover:text-gold transition-colors duration-200 text-sm font-semibold whitespace-nowrap"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="hidden xl:flex items-center space-x-4">
            <LanguageToggle />
            <Button
              asChild
              className="bg-gold text-charcoal hover:bg-gold/90 font-semibold"
            >
              <Link to="/become-a-partner">{t.nav.becomePartner}</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-4 xl:hidden">
            <LanguageToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-ivory hover:text-gold"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden py-4 border-t border-gold/20">
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-ivory hover:text-gold transition-colors duration-200 text-sm font-semibold"
                >
                  {item.name}
                </Link>
              ))}
              <Button
                asChild
                className="bg-gold text-charcoal hover:bg-gold/90 font-semibold w-full"
              >
                <Link to="/become-a-partner" onClick={() => setMobileMenuOpen(false)}>
                  {t.nav.becomePartner}
                </Link>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}