import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, FileText, Users, CheckCircle2 } from 'lucide-react';

export default function Governance() {
  const { language } = useLanguage();

  const content = {
    fr: {
      hero: {
        title: 'Gouvernance & Transparence',
        subtitle: 'Structure institutionnelle et principes de gouvernance rigoureux',
      },
      structure: {
        title: 'Structure de Gouvernance',
        description: 'Notre structure de gouvernance assure une séparation claire des pouvoirs et des responsabilités, avec des mécanismes de contrôle et d\'équilibre à chaque niveau.',
        levels: [
          {
            title: 'Niveau Holding',
            description: 'Direction stratégique, allocation de capital, supervision globale',
          },
          {
            title: 'Comité d\'Investissement',
            description: 'Évaluation indépendante et approbation de tous les investissements',
          },
          {
            title: 'Entités Opérationnelles',
            description: 'Exécution des projets via des SPV dédiés avec gouvernance locale',
          },
        ],
      },
      principles: {
        title: 'Principes de Décision',
        items: [
          'Séparation des fonctions de sourcing, d\'évaluation et d\'approbation',
          'Comité d\'investissement indépendant avec pouvoir de veto',
          'Due diligence obligatoire par des tiers qualifiés',
          'Seuils d\'approbation basés sur la taille et le risque',
          'Documentation complète de toutes les décisions',
          'Revue périodique de la performance par le conseil',
        ],
      },
      reporting: {
        title: 'Cadence de Reporting',
        items: [
          {
            icon: FileText,
            title: 'Rapports Mensuels',
            description: 'Mise à jour opérationnelle, indicateurs clés de performance, alertes sur les risques',
          },
          {
            icon: FileText,
            title: 'Rapports Trimestriels',
            description: 'Analyse financière détaillée, revue de gouvernance, mise à jour stratégique',
          },
          {
            icon: FileText,
            title: 'Rapports Annuels',
            description: 'États financiers audités, revue complète de la performance, perspectives',
          },
        ],
      },
      codeOfConduct: {
        title: 'Code de Conduite',
        description: 'Tous les membres de l\'équipe, partenaires et conseillers doivent adhérer à notre code de conduite strict qui couvre :',
        items: [
          'Prévention des conflits d\'intérêts',
          'Interdiction de la corruption et des pots-de-vin',
          'Respect des sanctions internationales',
          'Protection des informations confidentielles',
          'Traitement équitable de toutes les parties prenantes',
          'Engagement envers la durabilité et la responsabilité sociale',
        ],
      },
    },
    en: {
      hero: {
        title: 'Governance & Transparency',
        subtitle: 'Institutional structure and rigorous governance principles',
      },
      structure: {
        title: 'Governance Structure',
        description: 'Our governance structure ensures clear separation of powers and responsibilities, with checks and balances at every level.',
        levels: [
          {
            title: 'Holding Level',
            description: 'Strategic direction, capital allocation, global oversight',
          },
          {
            title: 'Investment Committee',
            description: 'Independent evaluation and approval of all investments',
          },
          {
            title: 'Operating Entities',
            description: 'Project execution through dedicated SPVs with local governance',
          },
        ],
      },
      principles: {
        title: 'Decision-Making Principles',
        items: [
          'Separation of sourcing, evaluation, and approval functions',
          'Independent investment committee with veto power',
          'Mandatory due diligence by qualified third parties',
          'Approval thresholds based on size and risk',
          'Complete documentation of all decisions',
          'Periodic performance review by the board',
        ],
      },
      reporting: {
        title: 'Reporting Cadence',
        items: [
          {
            icon: FileText,
            title: 'Monthly Reports',
            description: 'Operational update, key performance indicators, risk alerts',
          },
          {
            icon: FileText,
            title: 'Quarterly Reports',
            description: 'Detailed financial analysis, governance review, strategic update',
          },
          {
            icon: FileText,
            title: 'Annual Reports',
            description: 'Audited financial statements, comprehensive performance review, outlook',
          },
        ],
      },
      codeOfConduct: {
        title: 'Code of Conduct',
        description: 'All team members, partners, and advisors must adhere to our strict code of conduct which covers:',
        items: [
          'Prevention of conflicts of interest',
          'Prohibition of corruption and bribery',
          'Compliance with international sanctions',
          'Protection of confidential information',
          'Fair treatment of all stakeholders',
          'Commitment to sustainability and social responsibility',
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
            backgroundImage: 'url(https://mgx-backend-cdn.metadl.com/generate/images/937213/2026-01-28/c859ed74-2fbc-47ef-b9f2-443f595e7adf.png)',
          }}
        ></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{c.hero.title}</h1>
          <p className="text-xl text-ivory/90 max-w-3xl mx-auto">{c.hero.subtitle}</p>
        </div>
      </section>

      {/* Structure */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-burgundy mb-6">
              {c.structure.title}
            </h2>
            <p className="text-lg text-charcoal/80 mb-12">{c.structure.description}</p>
            <div className="space-y-6">
              {c.structure.levels.map((level, index) => (
                <Card key={index} className="border-2 border-gold/20">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                          <span className="text-xl font-bold text-charcoal">{index + 1}</span>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-burgundy mb-2">{level.title}</h3>
                        <p className="text-charcoal/80">{level.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
              {c.principles.title}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {c.principles.items.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <p className="text-charcoal/80">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reporting */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {c.reporting.title}
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {c.reporting.items.map((item, index) => (
              <Card key={index} className="border-2 border-gold/20 hover:border-gold transition-all duration-300">
                <CardContent className="p-8">
                  <item.icon className="w-12 h-12 text-gold mb-4" />
                  <h3 className="text-xl font-bold text-burgundy mb-4">{item.title}</h3>
                  <p className="text-charcoal/80">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Code of Conduct */}
      <section className="py-20 bg-burgundy text-white relative">
        <div className="absolute inset-0 african-pattern opacity-5"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Shield className="w-16 h-16 text-gold" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
              {c.codeOfConduct.title}
            </h2>
            <p className="text-lg text-ivory/90 text-center mb-8">
              {c.codeOfConduct.description}
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {c.codeOfConduct.items.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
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