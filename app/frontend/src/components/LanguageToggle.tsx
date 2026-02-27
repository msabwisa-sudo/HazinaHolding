import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 bg-ivory rounded-lg p-1">
      <Button
        variant={language === 'fr' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => setLanguage('fr')}
        className={`text-xs font-semibold transition-all ${
          language === 'fr'
            ? 'bg-burgundy text-white hover:bg-burgundy-dark'
            : 'text-charcoal hover:bg-burgundy/10'
        }`}
      >
        FR
      </Button>
      <Button
        variant={language === 'en' ? 'default' : 'ghost'}
        size="sm"
        onClick={() => setLanguage('en')}
        className={`text-xs font-semibold transition-all ${
          language === 'en'
            ? 'bg-burgundy text-white hover:bg-burgundy-dark'
            : 'text-charcoal hover:bg-burgundy/10'
        }`}
      >
        EN
      </Button>
    </div>
  );
}