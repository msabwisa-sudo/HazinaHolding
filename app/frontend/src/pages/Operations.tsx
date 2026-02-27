import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Mountain, Package, AlertTriangle, Shield } from 'lucide-react';

export default function Operations() {
  const { language } = useLanguage();

  const content = {
    fr: {
      hero: {
        title: 'Opérations',
        subtitle: 'Supervision et coordination de projets d\'actifs réels',
      },
      mining: {
        title: 'Opérations Minières',
        description: 'Nous supervisons des projets miniers en partenariat avec des opérateurs locaux qualifiés et expérimentés. Notre approche se concentre sur :',
        items: [
          'Vérification des licences et permis d\'exploitation',
          'Coordination avec les partenaires opérationnels locaux',
          'Surveillance de la conformité aux normes internationales',
          'Gestion des relations avec les autorités locales',
          'Reporting régulier sur les activités et la production',
        ],
        note: 'Note : Les détails spécifiques des sites et des opérations restent confidentiels pour des raisons de sécurité et commerciales.',
      },
      realAssets: {
        title: 'Logistique d\'Actifs Réels',
        description: 'Nous gérons la chaîne de valeur complète pour les actifs réels, incluant :',
        items: [
          'Sourcing et vérification des fournisseurs',
          'Contrôle qualité et certification',
          'Traçabilité et documentation',
          'Coordination logistique et transport',
          'Stockage sécurisé et assurance',
        ],
      },
      risk: {
        title: 'Gestion des Risques',
        description: 'Notre cadre de gestion des risques couvre tous les aspects opérationnels :',
        categories: [
          {
            icon: AlertTriangle,
            title: 'Risques Opérationnels',
            items: ['Interruptions de production', 'Problèmes logistiques', 'Défaillances d\'équipement'],
          },
          {
            icon: Shield,
            title: 'Risques de Conformité',
            items: ['Changements réglementaires', 'Problèmes de licences', 'Sanctions internationales'],
          },
          {
            icon: Package,
            title: 'Risques Commerciaux',
            items: ['Volatilité des prix', 'Problèmes de qualité', 'Défaillances de contreparties'],
          },
        ],
      },
      safety: {
        title: 'Sécurité & Éthique',
        description: 'Nous maintenons les plus hauts standards de sécurité et d\'éthique dans toutes nos opérations :',
        items: [
          'Protocoles de sécurité stricts pour tout le personnel',
          'Respect des normes environnementales',
          'Engagement envers les communautés locales',
          'Interdiction du travail des enfants et du travail forcé',
          'Pratiques commerciales équitables',
          'Transparence dans toutes les transactions',
        ],
      },
    },
    en: {
      hero: {
        title: 'Operations',
        subtitle: 'Oversight and coordination of real-asset projects',
      },
      mining: {
        title: 'Mining Operations',
        description: 'We oversee mining projects in partnership with qualified and experienced local operators. Our approach focuses on:',
        items: [
          'Verification of licenses and operating permits',
          'Coordination with local operational partners',
          'Monitoring compliance with international standards',
          'Management of relationships with local authorities',
          'Regular reporting on activities and production',
        ],
        note: 'Note: Specific details of sites and operations remain confidential for security and commercial reasons.',
      },
      realAssets: {
        title: 'Real Asset Logistics',
        description: 'We manage the complete value chain for real assets, including:',
        items: [
          'Sourcing and supplier verification',
          'Quality control and certification',
          'Traceability and documentation',
          'Logistics coordination and transport',
          'Secure storage and insurance',
        ],
      },
      risk: {
        title: 'Risk Management',
        description: 'Our risk management framework covers all operational aspects:',
        categories: [
          {
            icon: AlertTriangle,
            title: 'Operational Risks',
            items: ['Production interruptions', 'Logistics issues', 'Equipment failures'],
          },
          {
            icon: Shield,
            title: 'Compliance Risks',
            items: ['Regulatory changes', 'License issues', 'International sanctions'],
          },
          {
            icon: Package,
            title: 'Commercial Risks',
            items: ['Price volatility', 'Quality issues', 'Counterparty defaults'],
          },
        ],
      },
      safety: {
        title: 'Safety & Ethics',
        description: 'We maintain the highest standards of safety and ethics in all our operations:',
        items: [
          'Strict safety protocols for all personnel',
          'Compliance with environmental standards',
          'Commitment to local communities',
          'Prohibition of child labor and forced labor',
          'Fair trade practices',
          'Transparency in all transactions',
        ],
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
            backgroundImage: 'url(https://mgx-backend-cdn.metadl.com/generate/images/937213/2026-01-28/28f6f339-1a3c-4f73-9b99-611f6050c28b.png)',
          }}
        ></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{c.hero.title}</h1>
          <p className="text-xl text-ivory/90 max-w-3xl mx-auto">{c.hero.subtitle}</p>
        </div>
      </section>

      {/* Mining Operations */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-6">
              <Mountain className="w-12 h-12 text-gold mr-4" />
              <h2 className="text-4xl md:text-5xl font-bold text-burgundy">
                {c.mining.title}
              </h2>
            </div>
            <p className="text-lg text-charcoal/80 mb-8">{c.mining.description}</p>
            <ul className="space-y-3 mb-6">
              {c.mining.items.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-gold mt-1">•</span>
                  <span className="text-charcoal/80">{item}</span>
                </li>
              ))}
            </ul>
            <Card className="bg-burgundy/5 border-burgundy/20">
              <CardContent className="p-6">
                <p className="text-sm text-charcoal/70 italic">{c.mining.note}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Real Assets */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-6">
              <Package className="w-12 h-12 text-gold mr-4" />
              <h2 className="text-4xl md:text-5xl font-bold text-burgundy">
                {c.realAssets.title}
              </h2>
            </div>
            <p className="text-lg text-charcoal/80 mb-8">{c.realAssets.description}</p>
            <ul className="space-y-3">
              {c.realAssets.items.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-gold mt-1">•</span>
                  <span className="text-charcoal/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Risk Management */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-6">
              {c.risk.title}
            </h2>
            <p className="text-lg text-charcoal/80 text-center mb-12">{c.risk.description}</p>
            <div className="grid md:grid-cols-3 gap-8">
              {c.risk.categories.map((category, index) => (
                <Card key={index} className="border-2 border-gold/20">
                  <CardContent className="p-6">
                    <category.icon className="w-10 h-10 text-gold mb-4" />
                    <h3 className="text-xl font-bold text-burgundy mb-4">{category.title}</h3>
                    <ul className="space-y-2">
                      {category.items.map((item, idx) => (
                        <li key={idx} className="text-sm text-charcoal/80 flex items-start space-x-2">
                          <span className="text-gold mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Ethics */}
      <section className="py-20 bg-burgundy text-white relative">
        <div className="absolute inset-0 african-pattern opacity-5"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Shield className="w-16 h-16 text-gold" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
              {c.safety.title}
            </h2>
            <p className="text-lg text-ivory/90 text-center mb-8">{c.safety.description}</p>
            <div className="grid md:grid-cols-2 gap-4">
              {c.safety.items.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <span className="text-gold mt-1">•</span>
                  <p className="text-ivory/90">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}