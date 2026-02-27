import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Target, TrendingUp, Users } from 'lucide-react';

const TEAM_MEMBERS = {
  fr: [
    {
      name: 'Mondo Robert Sabwisa',
      role: 'Président & Fondateur',
      description: 'Leadership stratégique et vision d\'entreprise. 25 ans d\'expérience en finance (BNP/ING).',
    },
    {
      name: 'Xavier Stanzos',
      role: 'Directeur Général (CEO)',
      description: 'Opérations quotidiennes et exécution. Expert en structuration d\'investissements.',
    },
    {
      name: 'Yves Mubalama',
      role: 'Directeur des Opérations (COO)',
      description: '14 ans d\'opérations minières en RDC. Relations gouvernementales et terrain.',
    },
    {
      name: 'Dr. Sébastien Kabamba',
      role: 'Conseiller Stratégique',
      description: 'Fondateur d\'AKM. Expert en opérations minières et développement de projets.',
    },
    {
      name: 'Divin Niy',
      role: 'Conseiller Stratégique',
      description: 'Conseil stratégique et développement des affaires.',
    },
  ],
  en: [
    {
      name: 'Mondo Robert Sabwisa',
      role: 'Chairman & Founder',
      description: 'Strategic leadership and corporate vision. 25 years of finance experience (BNP/ING).',
    },
    {
      name: 'Xavier Stanzos',
      role: 'Chief Executive Officer (CEO)',
      description: 'Daily operations and execution. Expert in investment structuring.',
    },
    {
      name: 'Yves Mubalama',
      role: 'Chief Operating Officer (COO)',
      description: '14 years of mining operations in DRC. Government relations and field operations.',
    },
    {
      name: 'Dr. Sébastien Kabamba',
      role: 'Strategic Advisor',
      description: 'Founder of AKM. Expert in mining operations and project development.',
    },
    {
      name: 'Divin Niy',
      role: 'Strategic Advisor',
      description: 'Strategic advisory and business development.',
    },
  ],
};

export default function About() {
  const { language } = useLanguage();

  const content = {
    fr: {
      hero: {
        title: 'À Propos de Hazina Holding',
        subtitle: 'Bâtir l\'avenir de l\'investissement panafricain avec intégrité et transparence',
      },
      story: {
        title: 'Notre Histoire',
        text: 'Hazina Holding a été fondée avec une vision claire : créer une plateforme d\'investissement panafricaine qui allie rigueur institutionnelle et exécution locale. Nous avons reconnu le besoin d\'une structure qui pourrait naviguer dans la complexité des marchés africains tout en maintenant les plus hauts standards de gouvernance et de transparence. Notre approche combine une compréhension approfondie des dynamiques locales avec des pratiques de gestion des risques de classe mondiale.',
      },
      values: {
        title: 'Nos Valeurs',
        items: [
          {
            icon: Shield,
            title: 'Intégrité',
            description: 'Nous opérons avec la plus haute éthique dans toutes nos interactions, en maintenant des standards stricts de conformité et de conduite.',
          },
          {
            icon: Target,
            title: 'Transparence',
            description: 'Nous fournissons des rapports clairs et réguliers à tous les stakeholders, en assurant une visibilité complète sur nos opérations.',
          },
          {
            icon: TrendingUp,
            title: 'Discipline',
            description: 'Nous appliquons une approche rigoureuse à la diligence raisonnable, à la gestion des risques et à l\'exécution de projets.',
          },
          {
            icon: Users,
            title: 'Création de Valeur à Long Terme',
            description: 'Nous nous concentrons sur la construction de partenariats durables et la génération de valeur qui bénéficie à toutes les parties prenantes.',
          },
        ],
      },
      team: {
        title: 'Notre Équipe de Direction',
        photoNote: 'Photos à venir',
      },
      advisory: {
        title: 'Conseil Consultatif',
        description: 'Notre conseil consultatif comprend des experts reconnus dans les domaines de la finance, du droit, des opérations minières et de la gouvernance d\'entreprise, apportant des décennies d\'expérience collective pour guider notre stratégie et nos opérations.',
      },
    },
    en: {
      hero: {
        title: 'About Hazina Holding',
        subtitle: 'Building the future of Pan-African investment with integrity and transparency',
      },
      story: {
        title: 'Our Story',
        text: 'Hazina Holding was founded with a clear vision: to create a Pan-African investment platform that combines institutional rigor with local execution. We recognized the need for a structure that could navigate the complexity of African markets while maintaining the highest standards of governance and transparency. Our approach combines deep understanding of local dynamics with world-class risk management practices.',
      },
      values: {
        title: 'Our Values',
        items: [
          {
            icon: Shield,
            title: 'Integrity',
            description: 'We operate with the highest ethics in all our interactions, maintaining strict standards of compliance and conduct.',
          },
          {
            icon: Target,
            title: 'Transparency',
            description: 'We provide clear and regular reporting to all stakeholders, ensuring complete visibility into our operations.',
          },
          {
            icon: TrendingUp,
            title: 'Discipline',
            description: 'We apply a rigorous approach to due diligence, risk management, and project execution.',
          },
          {
            icon: Users,
            title: 'Long-Term Value Creation',
            description: 'We focus on building sustainable partnerships and generating value that benefits all stakeholders.',
          },
        ],
      },
      team: {
        title: 'Our Leadership Team',
        photoNote: 'Photos coming soon',
      },
      advisory: {
        title: 'Advisory Board',
        description: 'Our advisory board includes recognized experts in finance, law, mining operations, and corporate governance, bringing decades of collective experience to guide our strategy and operations.',
      },
    },
  };

  const c = content[language];
  const teamMembers = TEAM_MEMBERS[language];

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

      {/* Story */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-burgundy mb-8">
              {c.story.title}
            </h2>
            <p className="text-lg text-charcoal/80 leading-relaxed">{c.story.text}</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {c.values.title}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {c.values.items.map((value, index) => (
              <Card key={index} className="border-2 border-gold/20 hover:border-gold transition-all duration-300">
                <CardContent className="p-8">
                  <value.icon className="w-12 h-12 text-gold mb-4" />
                  <h3 className="text-2xl font-bold text-burgundy mb-4">{value.title}</h3>
                  <p className="text-charcoal/80">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team — no photos, placeholder initials */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-4">
            {c.team.title}
          </h2>
          <p className="text-center text-charcoal/50 mb-12 text-sm">{c.team.photoNote}</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => {
              const initials = member.name.split(' ').map(n => n[0]).join('').slice(0, 2);
              return (
                <Card key={index} className="border-2 border-gold/20 hover:border-gold transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-24 h-24 bg-burgundy rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-2xl font-bold text-gold">{initials}</span>
                    </div>
                    <h3 className="text-lg font-bold text-burgundy mb-1">{member.name}</h3>
                    <p className="text-sm font-semibold text-gold mb-2">{member.role}</p>
                    <p className="text-sm text-charcoal/60">{member.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advisory Board */}
      <section className="py-20 bg-burgundy text-white relative">
        <div className="absolute inset-0 african-pattern opacity-5"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">{c.advisory.title}</h2>
            <p className="text-lg text-ivory/90 leading-relaxed">{c.advisory.description}</p>
          </div>
        </div>
      </section>
    </div>
  );
}