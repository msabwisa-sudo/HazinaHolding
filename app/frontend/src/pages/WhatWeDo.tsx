import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { FileSearch, Shield, TrendingUp, Users, CheckCircle2, ArrowRight } from 'lucide-react';

export default function WhatWeDo() {
  const { language } = useLanguage();

  const content = {
    fr: {
      hero: {
        title: 'Ce Que Nous Faisons',
        subtitle: 'Services de structuration et d\'exécution pour projets d\'actifs réels',
      },
      services: {
        title: 'Nos Services',
        items: [
          {
            icon: FileSearch,
            title: 'Structuration d\'Investissements',
            description: 'Conception et mise en place de structures juridiques et financières optimales pour chaque projet, en assurant la conformité réglementaire et la protection des intérêts de toutes les parties.',
          },
          {
            icon: Shield,
            title: 'Screening & Due Diligence',
            description: 'Évaluation rigoureuse des opportunités d\'investissement avec analyse approfondie des aspects juridiques, financiers, opérationnels et de conformité.',
          },
          {
            icon: Users,
            title: 'Coordination Opérationnelle',
            description: 'Gestion et coordination avec les partenaires locaux pour assurer une exécution efficace et conforme des projets sur le terrain.',
          },
          {
            icon: TrendingUp,
            title: 'Gouvernance & Reporting',
            description: 'Mise en place de systèmes de gouvernance robustes et fourniture de rapports réguliers et transparents sur la performance et les risques.',
          },
        ],
      },
      process: {
        title: 'Notre Processus',
        steps: [
          {
            number: '01',
            title: 'Sourcing',
            description: 'Identification d\'opportunités via notre réseau de partenaires et introducteurs qualifiés.',
          },
          {
            number: '02',
            title: 'Screening Initial',
            description: 'Évaluation préliminaire de l\'alignement avec nos critères d\'investissement et nos valeurs.',
          },
          {
            number: '03',
            title: 'Due Diligence',
            description: 'Analyse approfondie juridique, financière, opérationnelle et de conformité.',
          },
          {
            number: '04',
            title: 'Comité d\'Investissement',
            description: 'Présentation au comité indépendant pour évaluation et décision.',
          },
          {
            number: '05',
            title: 'Structuration',
            description: 'Mise en place de la structure juridique et financière optimale.',
          },
          {
            number: '06',
            title: 'Exécution',
            description: 'Coordination avec les partenaires locaux pour la mise en œuvre.',
          },
          {
            number: '07',
            title: 'Monitoring',
            description: 'Surveillance continue de la performance et des risques.',
          },
          {
            number: '08',
            title: 'Reporting',
            description: 'Rapports réguliers mensuels et trimestriels aux stakeholders.',
          },
        ],
      },
    },
    en: {
      hero: {
        title: 'What We Do',
        subtitle: 'Structuring and execution services for real-asset projects',
      },
      services: {
        title: 'Our Services',
        items: [
          {
            icon: FileSearch,
            title: 'Investment Structuring',
            description: 'Design and implementation of optimal legal and financial structures for each project, ensuring regulatory compliance and protection of all parties\' interests.',
          },
          {
            icon: Shield,
            title: 'Screening & Due Diligence',
            description: 'Rigorous evaluation of investment opportunities with in-depth analysis of legal, financial, operational, and compliance aspects.',
          },
          {
            icon: Users,
            title: 'Operational Coordination',
            description: 'Management and coordination with local partners to ensure efficient and compliant project execution on the ground.',
          },
          {
            icon: TrendingUp,
            title: 'Governance & Reporting',
            description: 'Implementation of robust governance systems and provision of regular, transparent reports on performance and risks.',
          },
        ],
      },
      process: {
        title: 'Our Process',
        steps: [
          {
            number: '01',
            title: 'Sourcing',
            description: 'Identification of opportunities through our network of qualified partners and introducers.',
          },
          {
            number: '02',
            title: 'Initial Screening',
            description: 'Preliminary assessment of alignment with our investment criteria and values.',
          },
          {
            number: '03',
            title: 'Due Diligence',
            description: 'In-depth legal, financial, operational, and compliance analysis.',
          },
          {
            number: '04',
            title: 'Investment Committee',
            description: 'Presentation to independent committee for evaluation and decision.',
          },
          {
            number: '05',
            title: 'Structuring',
            description: 'Implementation of optimal legal and financial structure.',
          },
          {
            number: '06',
            title: 'Execution',
            description: 'Coordination with local partners for implementation.',
          },
          {
            number: '07',
            title: 'Monitoring',
            description: 'Continuous monitoring of performance and risks.',
          },
          {
            number: '08',
            title: 'Reporting',
            description: 'Regular monthly and quarterly reports to stakeholders.',
          },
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
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{c.hero.title}</h1>
          <p className="text-xl text-ivory/90 max-w-3xl mx-auto">{c.hero.subtitle}</p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {c.services.title}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {c.services.items.map((service, index) => (
              <Card key={index} className="border-2 border-gold/20 hover:border-gold transition-all duration-300">
                <CardContent className="p-8">
                  <service.icon className="w-12 h-12 text-gold mb-4" />
                  <h3 className="text-2xl font-bold text-burgundy mb-4">{service.title}</h3>
                  <p className="text-charcoal/80">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {c.process.title}
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {c.process.steps.map((step, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center">
                      <span className="text-2xl font-bold text-charcoal">{step.number}</span>
                    </div>
                  </div>
                  <div className="flex-grow pt-2">
                    <h3 className="text-2xl font-bold text-burgundy mb-2">{step.title}</h3>
                    <p className="text-charcoal/80">{step.description}</p>
                  </div>
                  {index < c.process.steps.length - 1 && (
                    <ArrowRight className="flex-shrink-0 text-gold mt-4" size={24} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}