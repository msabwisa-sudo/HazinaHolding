import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Shield, TrendingUp, Gem, Building2, Globe, Banknote, ShieldCheck, BarChart3 } from 'lucide-react';

export default function Index() {
  const { language } = useLanguage();
  const t = useTranslation(language);

  const content = {
    fr: {
      mission: {
        title: 'Notre Mission',
        text: "Transformer la richesse minérale africaine en valeur actionnariale transparente pour les investisseurs internationaux en fournissant une plateforme d'investissement structurée à Dubaï, sécurisée et gérée professionnellement.",
      },
      pillars: {
        title: 'Les Trois Piliers',
        items: [
          {
            icon: Gem,
            title: 'Actifs Réels',
            description: 'Mines en exploitation, permis officiels et ressources minérales documentées en RDC, RCA et Ghana.',
          },
          {
            icon: Banknote,
            title: 'Cash-Flow Immédiat',
            description: 'Trading d\'or à -25% sous le LME, cycles de 2 semaines, marges de 26%+.',
          },
          {
            icon: TrendingUp,
            title: 'Croissance Stratégique',
            description: 'Construction d\'un portefeuille diversifié vers une sortie de 1 Md€ d\'ici 2030.',
          },
        ],
      },
      partnerships: {
        title: 'Partenariats Stratégiques',
        items: [
          { name: 'AKM (RDC)', desc: 'Mine de cuivre en exploitation depuis 2010, 6-10 M$ de revenus annuels' },
          { name: 'Stone Coorp (RCA)', desc: 'Permis minier officiel (100 ha, or & diamants)' },
          { name: 'Ituri Gold (RDC)', desc: '4t d\'or prouvées, teneurs jusqu\'à 100g/t' },
          { name: 'Lonshi Tailings (RDC)', desc: '4,26 Mt de cuivre @5,5% déjà extraites' },
        ],
      },
      compliance: {
        title: 'Conformité & Gouvernance',
        items: [
          { icon: Building2, text: 'Structure Offshore Dubai (JAFZA/DIFC)' },
          { icon: Shield, text: '9% Impôt sur les Sociétés (Juridiction à Faible Fiscalité)' },
          { icon: Globe, text: 'Protection Juridique Internationale' },
          { icon: Banknote, text: 'Banque Multi-devises' },
          { icon: ShieldCheck, text: 'Éligible Assurance MIGA' },
          { icon: BarChart3, text: 'Reporting Transparent' },
        ],
      },
      testimonials: {
        title: 'Ce Que Disent Nos Partenaires',
        items: [
          {
            quote: 'Hazina apporte la crédibilité et la structure qui manquaient depuis longtemps au secteur minier africain. Leur équipe comprend à la fois les marchés financiers et la réalité du terrain.',
            author: 'Sir Laurel Kuetche',
            role: 'Elevate Holdings',
          },
          {
            quote: 'Une combinaison rare d\'actifs réels, de cash-flow immédiat et de gouvernance de classe mondiale.',
            author: 'Dr. Sébastien Kabamba',
            role: 'Fondateur d\'AKM',
          },
        ],
      },
    },
    en: {
      mission: {
        title: 'Our Mission',
        text: "Transform African mineral wealth into transparent shareholder value for international investors by providing a Dubai‑structured, secure, and professionally managed investment platform.",
      },
      pillars: {
        title: 'The Three Pillars',
        items: [
          {
            icon: Gem,
            title: 'Real Assets',
            description: 'Operating mines, official permits, and documented mineral resources across DRC, CAR, and Ghana.',
          },
          {
            icon: Banknote,
            title: 'Immediate Cash Flow',
            description: 'Gold trading at -25% below LME, 2‑week cycles, 26%+ margins.',
          },
          {
            icon: TrendingUp,
            title: 'Strategic Growth',
            description: 'Building a diversified portfolio toward a €1B exit by 2030.',
          },
        ],
      },
      partnerships: {
        title: 'Strategic Partnerships',
        items: [
          { name: 'AKM (DRC)', desc: 'Operating copper mine since 2010, $6‑10M annual revenue' },
          { name: 'Stone Coorp (CAR)', desc: 'Official mining permit (100 ha, gold & diamonds)' },
          { name: 'Ituri Gold (DRC)', desc: '4t proven gold, grades up to 100g/t' },
          { name: 'Lonshi Tailings (DRC)', desc: '4.26Mt copper @5.5% already mined' },
        ],
      },
      compliance: {
        title: 'Compliance & Governance',
        items: [
          { icon: Building2, text: 'Dubai Offshore Structure (JAFZA/DIFC)' },
          { icon: Shield, text: '9% Corporate Tax (Low Tax Jurisdiction)' },
          { icon: Globe, text: 'International Legal Protection' },
          { icon: Banknote, text: 'Multi‑currency Banking' },
          { icon: ShieldCheck, text: 'MIGA Insurance Eligible' },
          { icon: BarChart3, text: 'Transparent Reporting' },
        ],
      },
      testimonials: {
        title: 'What Our Partners Say',
        items: [
          {
            quote: 'Hazina brings the credibility and structure that African mining has long lacked. Their team understands both the financial markets and the ground reality.',
            author: 'Sir Laurel Kuetche',
            role: 'Elevate Holdings',
          },
          {
            quote: 'A rare combination of real assets, immediate cash flow, and world‑class governance.',
            author: 'Dr. Sébastien Kabamba',
            role: 'Founder of AKM',
          },
        ],
      },
    },
  };

  const c = content[language];

  return (
    <div className="min-h-screen">
      {/* Hero Section — no background image, only african pattern motif */}
      <section className="relative min-h-screen flex items-center justify-center bg-burgundy text-white overflow-hidden">
        <div className="absolute inset-0 african-pattern opacity-10"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            {t.hero.headline}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-ivory/90">
            {t.hero.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gold text-charcoal hover:bg-gold/90 font-semibold text-lg px-8"
            >
              <Link to="/investment">
                {t.hero.ctaSecondary}
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-gold text-gold hover:bg-gold hover:text-charcoal font-semibold text-lg px-8"
            >
              <Link to="/become-a-partner">{t.hero.ctaPrimary}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-burgundy mb-6">
              {c.mission.title}
            </h2>
            <p className="text-lg text-charcoal/80 leading-relaxed">
              {c.mission.text}
            </p>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {c.pillars.title}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {c.pillars.items.map((pillar, index) => (
              <Card key={index} className="border-2 border-gold/20 hover:border-gold transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-8">
                  <pillar.icon className="w-12 h-12 text-gold mb-4" />
                  <h3 className="text-2xl font-bold text-burgundy mb-4">{pillar.title}</h3>
                  <p className="text-charcoal/80">{pillar.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Partnerships */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {c.partnerships.title}
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {c.partnerships.items.map((item, index) => (
              <Card key={index} className="border-2 border-gold/20 hover:border-gold transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-burgundy mb-2">{item.name}</h3>
                  <p className="text-charcoal/70">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button
              asChild
              size="lg"
              className="bg-burgundy text-white hover:bg-burgundy/90 font-semibold"
            >
              <Link to="/partners">
                {language === 'fr' ? 'En Savoir Plus' : 'Learn More'}
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Compliance & Governance */}
      <section className="py-20 bg-burgundy text-white relative">
        <div className="absolute inset-0 african-pattern opacity-5"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            {c.compliance.title}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {c.compliance.items.map((item, index) => (
              <div key={index} className="flex flex-col items-center text-center p-6 rounded-lg bg-white/5 border border-gold/20">
                <item.icon className="w-10 h-10 text-gold mb-3" />
                <p className="text-ivory/90 font-medium text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {c.testimonials.title}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {c.testimonials.items.map((testimonial, index) => (
              <Card key={index} className="border-2 border-gold/20">
                <CardContent className="p-8">
                  <p className="text-lg text-charcoal/80 italic mb-4">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="border-t border-gold/20 pt-4">
                    <p className="font-semibold text-burgundy">&mdash; {testimonial.author}</p>
                    <p className="text-sm text-charcoal/60">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-burgundy text-white relative">
        <div className="absolute inset-0 african-pattern opacity-5"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {language === 'fr' ? 'Prêt à Investir ?' : 'Ready to Invest?'}
          </h2>
          <p className="text-xl text-ivory/90 mb-8 max-w-2xl mx-auto">
            {language === 'fr'
              ? 'Rejoignez un groupe sélect d\'investisseurs soutenant une plateforme minière structurée à Dubaï avec des actifs réels et un cash-flow immédiat.'
              : 'Join a select group of investors backing a Dubai‑structured mining platform with real assets, immediate cash‑flow, and a clear path to a €1B exit.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-gold text-charcoal hover:bg-gold/90 font-semibold text-lg px-8"
            >
              <Link to="/investment">
                {language === 'fr' ? 'Voir les Opportunités' : 'View Opportunities'}
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-gold text-gold hover:bg-gold hover:text-charcoal font-semibold text-lg px-8"
            >
              <Link to="/become-a-partner">
                {t.hero.ctaPrimary}
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}