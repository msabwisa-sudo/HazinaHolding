import { useLanguage } from '@/contexts/LanguageContext';
import { AlertTriangle } from 'lucide-react';

export default function Disclaimer() {
  const { language } = useLanguage();

  const content = {
    fr: {
      title: 'Avertissement',
      lastUpdated: 'Dernière mise à jour : 28 janvier 2026',
      intro: 'Veuillez lire attentivement cet avertissement avant d\'utiliser ce site web ou d\'engager toute interaction avec Hazina Holding.',
      sections: [
        {
          title: 'Pas de Conseil en Investissement',
          content: 'Les informations fournies sur ce site web sont de nature générale et ne constituent pas un conseil en investissement, financier, juridique ou fiscal. Vous ne devez pas vous fier uniquement à ces informations pour prendre des décisions d\'investissement.',
        },
        {
          title: 'Pas d\'Offre Publique',
          content: 'Aucune information sur ce site ne constitue une offre publique ou une sollicitation d\'investissement. Hazina Holding ne sollicite pas activement des investissements du grand public.',
        },
        {
          title: 'Partenariats Uniquement',
          content: 'Ce site vise à présenter notre plateforme et nos services aux partenaires potentiels (introducteurs, opérateurs, conseillers, institutions). Tout engagement est soumis à des vérifications de conformité rigoureuses.',
        },
        {
          title: 'Vérifications KYC/AML',
          content: 'Tous les partenaires et parties prenantes potentiels seront soumis à des procédures complètes de connaissance du client (KYC) et de lutte contre le blanchiment d\'argent (AML) conformément aux réglementations internationales.',
        },
        {
          title: 'Aucune Garantie',
          content: 'Hazina Holding ne fait aucune déclaration ou garantie concernant les résultats futurs, les rendements ou la performance de tout projet ou investissement. Les performances passées ne préjugent pas des résultats futurs.',
        },
        {
          title: 'Risques',
          content: 'Tous les investissements comportent des risques, y compris la perte potentielle du capital investi. Les projets d\'actifs réels en Afrique comportent des risques spécifiques liés aux marchés émergents, aux réglementations locales et aux conditions opérationnelles.',
        },
        {
          title: 'Conformité Réglementaire',
          content: 'Hazina Holding opère conformément à toutes les lois et réglementations applicables. Nous nous réservons le droit de refuser tout engagement qui ne respecte pas nos normes de conformité.',
        },
        {
          title: 'Exactitude des Informations',
          content: 'Bien que nous nous efforcions de maintenir des informations exactes et à jour, nous ne garantissons pas l\'exhaustivité, l\'exactitude ou l\'actualité de toute information sur ce site.',
        },
      ],
    },
    en: {
      title: 'Disclaimer',
      lastUpdated: 'Last updated: January 28, 2026',
      intro: 'Please read this disclaimer carefully before using this website or engaging in any interaction with Hazina Holding.',
      sections: [
        {
          title: 'Not Investment Advice',
          content: 'The information provided on this website is general in nature and does not constitute investment, financial, legal, or tax advice. You should not rely solely on this information to make investment decisions.',
        },
        {
          title: 'No Public Offering',
          content: 'No information on this site constitutes a public offering or investment solicitation. Hazina Holding does not actively solicit investments from the general public.',
        },
        {
          title: 'Partnerships Only',
          content: 'This site aims to present our platform and services to potential partners (introducers, operators, advisors, institutions). Any engagement is subject to rigorous compliance checks.',
        },
        {
          title: 'KYC/AML Checks',
          content: 'All potential partners and stakeholders will be subject to comprehensive Know Your Customer (KYC) and Anti-Money Laundering (AML) procedures in accordance with international regulations.',
        },
        {
          title: 'No Guarantees',
          content: 'Hazina Holding makes no representations or warranties regarding future results, returns, or performance of any project or investment. Past performance does not predict future results.',
        },
        {
          title: 'Risks',
          content: 'All investments carry risks, including potential loss of invested capital. Real-asset projects in Africa carry specific risks related to emerging markets, local regulations, and operational conditions.',
        },
        {
          title: 'Regulatory Compliance',
          content: 'Hazina Holding operates in compliance with all applicable laws and regulations. We reserve the right to refuse any engagement that does not meet our compliance standards.',
        },
        {
          title: 'Information Accuracy',
          content: 'While we strive to maintain accurate and up-to-date information, we do not guarantee the completeness, accuracy, or timeliness of any information on this site.',
        },
      ],
    },
  };

  const c = content[language];

  return (
    <div className="min-h-screen bg-ivory py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <AlertTriangle className="w-12 h-12 text-gold" />
            <h1 className="text-5xl font-bold text-burgundy">{c.title}</h1>
          </div>
          <p className="text-charcoal/60 mb-8">{c.lastUpdated}</p>
          
          <div className="bg-burgundy/10 border-2 border-burgundy/20 rounded-lg p-6 mb-12">
            <p className="text-lg text-charcoal/80 font-semibold">{c.intro}</p>
          </div>
          
          <div className="space-y-8">
            {c.sections.map((section, index) => (
              <div key={index} className="bg-white rounded-lg border-2 border-gold/20 p-8">
                <h2 className="text-2xl font-bold text-burgundy mb-4">{section.title}</h2>
                <p className="text-charcoal/80 leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}