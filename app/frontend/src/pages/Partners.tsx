import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Briefcase, GraduationCap, Building2, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Partners() {
  const { language } = useLanguage();

  const content = {
    fr: {
      hero: {
        title: 'Partenaires',
        subtitle: 'Construire un écosystème de collaboration de confiance',
      },
      intro: {
        text: 'Hazina Holding collabore avec un réseau sélectionné de partenaires qui partagent nos valeurs d\'intégrité, de transparence et d\'excellence opérationnelle. Chaque partenariat est structuré pour créer de la valeur à long terme pour toutes les parties prenantes.',
      },
      types: {
        title: 'Types de Partenaires',
        items: [
          {
            icon: Building2,
            title: 'Partenaires Stratégiques',
            description: 'Institutions et entreprises établies qui apportent des capacités complémentaires, une expertise sectorielle et un accès au marché.',
            examples: ['Institutions financières', 'Groupes industriels', 'Family offices'],
          },
          {
            icon: Briefcase,
            title: 'Opérateurs',
            description: 'Partenaires locaux expérimentés qui gèrent l\'exécution quotidienne des projets sur le terrain avec une connaissance approfondie du contexte local.',
            examples: ['Opérateurs miniers', 'Développeurs immobiliers', 'Gestionnaires d\'actifs'],
          },
          {
            icon: GraduationCap,
            title: 'Conseillers',
            description: 'Experts spécialisés qui fournissent des conseils techniques, juridiques, financiers ou opérationnels pour des projets spécifiques.',
            examples: ['Cabinets juridiques', 'Consultants techniques', 'Auditeurs'],
          },
          {
            icon: Users,
            title: 'Introducteurs',
            description: 'Professionnels bien connectés qui facilitent les introductions et le réseautage avec des opportunités d\'investissement et des partenaires potentiels.',
            examples: ['Conseillers en investissement', 'Intermédiaires d\'affaires', 'Réseaux professionnels'],
          },
        ],
      },
      benefits: {
        title: 'Avantages du Partenariat',
        items: [
          'Accès à des opportunités d\'investissement structurées et vérifiées',
          'Collaboration avec une plateforme institutionnelle établie',
          'Gouvernance transparente et reporting régulier',
          'Réseau panafricain de contacts et d\'opportunités',
          'Support juridique et de conformité',
          'Partage de connaissances et meilleures pratiques',
        ],
      },
      cta: {
        title: 'Intéressé par un Partenariat ?',
        text: 'Nous recherchons activement des partenaires qui partagent notre vision et nos valeurs. Si vous pensez pouvoir apporter de la valeur à notre écosystème, nous aimerions avoir de vos nouvelles.',
        button: 'Postuler en tant que Partenaire',
      },
    },
    en: {
      hero: {
        title: 'Partners',
        subtitle: 'Building a trusted collaboration ecosystem',
      },
      intro: {
        text: 'Hazina Holding collaborates with a selected network of partners who share our values of integrity, transparency, and operational excellence. Each partnership is structured to create long-term value for all stakeholders.',
      },
      types: {
        title: 'Partner Types',
        items: [
          {
            icon: Building2,
            title: 'Strategic Partners',
            description: 'Established institutions and companies that bring complementary capabilities, sector expertise, and market access.',
            examples: ['Financial institutions', 'Industrial groups', 'Family offices'],
          },
          {
            icon: Briefcase,
            title: 'Operators',
            description: 'Experienced local partners who manage day-to-day project execution on the ground with deep knowledge of the local context.',
            examples: ['Mining operators', 'Real estate developers', 'Asset managers'],
          },
          {
            icon: GraduationCap,
            title: 'Advisors',
            description: 'Specialized experts who provide technical, legal, financial, or operational advice for specific projects.',
            examples: ['Law firms', 'Technical consultants', 'Auditors'],
          },
          {
            icon: Users,
            title: 'Introducers',
            description: 'Well-connected professionals who facilitate introductions and networking with investment opportunities and potential partners.',
            examples: ['Investment advisors', 'Business intermediaries', 'Professional networks'],
          },
        ],
      },
      benefits: {
        title: 'Partnership Benefits',
        items: [
          'Access to structured and vetted investment opportunities',
          'Collaboration with an established institutional platform',
          'Transparent governance and regular reporting',
          'Pan-African network of contacts and opportunities',
          'Legal and compliance support',
          'Knowledge sharing and best practices',
        ],
      },
      cta: {
        title: 'Interested in Partnering?',
        text: 'We are actively seeking partners who share our vision and values. If you believe you can bring value to our ecosystem, we would love to hear from you.',
        button: 'Apply as a Partner',
      },
    },
  };

  const c = content[language];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 bg-burgundy text-white">
        <div className="absolute inset-0 african-pattern opacity-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url(https://mgx-backend-cdn.metadl.com/generate/images/937213/2026-01-28/34709997-ca0f-43cf-a50c-652b25d3cd7b.png)',
          }}
        ></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{c.hero.title}</h1>
          <p className="text-xl text-ivory/90 max-w-3xl mx-auto">{c.hero.subtitle}</p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg text-charcoal/80 leading-relaxed">{c.intro.text}</p>
          </div>
        </div>
      </section>

      {/* Partner Types */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {c.types.title}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {c.types.items.map((type, index) => (
              <Card key={index} className="border-2 border-gold/20 hover:border-gold transition-all duration-300">
                <CardContent className="p-8">
                  <type.icon className="w-12 h-12 text-gold mb-4" />
                  <h3 className="text-2xl font-bold text-burgundy mb-4">{type.title}</h3>
                  <p className="text-charcoal/80 mb-4">{type.description}</p>
                  <div className="border-t border-gold/20 pt-4">
                    <p className="text-sm font-semibold text-burgundy mb-2">
                      {language === 'fr' ? 'Exemples :' : 'Examples:'}
                    </p>
                    <ul className="space-y-1">
                      {type.examples.map((example, idx) => (
                        <li key={idx} className="text-sm text-charcoal/70 flex items-center space-x-2">
                          <span className="text-gold">•</span>
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
              {c.benefits.title}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {c.benefits.items.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <p className="text-charcoal/80">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-burgundy text-white relative">
        <div className="absolute inset-0 african-pattern opacity-5"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{c.cta.title}</h2>
          <p className="text-xl text-ivory/90 mb-8 max-w-2xl mx-auto">{c.cta.text}</p>
          <Button
            asChild
            size="lg"
            className="bg-gold text-charcoal hover:bg-gold/90 font-semibold text-lg px-8"
          >
            <Link to="/become-partner">
              {c.cta.button}
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}