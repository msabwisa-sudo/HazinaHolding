import { useLanguage } from '@/contexts/LanguageContext';

export default function Terms() {
  const { language } = useLanguage();

  const content = {
    fr: {
      title: 'Conditions Générales',
      lastUpdated: 'Dernière mise à jour : 28 janvier 2026',
      sections: [
        {
          title: '1. Acceptation des Conditions',
          content: 'En accédant et en utilisant le site web de Hazina Holding, vous acceptez d\'être lié par ces conditions générales. Si vous n\'acceptez pas ces conditions, veuillez ne pas utiliser notre site.',
        },
        {
          title: '2. Utilisation du Site',
          content: 'Vous acceptez d\'utiliser ce site uniquement à des fins légales et d\'une manière qui ne porte pas atteinte aux droits d\'autrui ou ne restreint ou n\'empêche l\'utilisation et la jouissance de ce site par quiconque.',
        },
        {
          title: '3. Propriété Intellectuelle',
          content: 'Tout le contenu de ce site, y compris les textes, graphiques, logos, images et logiciels, est la propriété de Hazina Holding et est protégé par les lois sur la propriété intellectuelle.',
        },
        {
          title: '4. Limitation de Responsabilité',
          content: 'Hazina Holding ne sera pas responsable des dommages directs, indirects, accessoires, consécutifs ou punitifs résultant de votre accès ou utilisation de ce site.',
        },
        {
          title: '5. Liens Externes',
          content: 'Notre site peut contenir des liens vers des sites web tiers. Nous ne sommes pas responsables du contenu ou des pratiques de confidentialité de ces sites externes.',
        },
        {
          title: '6. Modifications',
          content: 'Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications entreront en vigueur dès leur publication sur cette page.',
        },
        {
          title: '7. Loi Applicable',
          content: 'Ces conditions sont régies par les lois applicables de Maurice. Tout litige sera soumis à la juridiction exclusive des tribunaux de Maurice.',
        },
      ],
    },
    en: {
      title: 'Terms of Service',
      lastUpdated: 'Last updated: January 28, 2026',
      sections: [
        {
          title: '1. Acceptance of Terms',
          content: 'By accessing and using the Hazina Holding website, you agree to be bound by these terms of service. If you do not accept these terms, please do not use our site.',
        },
        {
          title: '2. Use of Site',
          content: 'You agree to use this site only for lawful purposes and in a manner that does not infringe the rights of others or restrict or inhibit anyone else\'s use and enjoyment of this site.',
        },
        {
          title: '3. Intellectual Property',
          content: 'All content on this site, including text, graphics, logos, images, and software, is the property of Hazina Holding and is protected by intellectual property laws.',
        },
        {
          title: '4. Limitation of Liability',
          content: 'Hazina Holding shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from your access to or use of this site.',
        },
        {
          title: '5. External Links',
          content: 'Our site may contain links to third-party websites. We are not responsible for the content or privacy practices of these external sites.',
        },
        {
          title: '6. Modifications',
          content: 'We reserve the right to modify these terms at any time. Changes will take effect upon posting on this page.',
        },
        {
          title: '7. Governing Law',
          content: 'These terms are governed by the applicable laws of Mauritius. Any disputes will be subject to the exclusive jurisdiction of the courts of Mauritius.',
        },
      ],
    },
  };

  const c = content[language];

  return (
    <div className="min-h-screen bg-ivory py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-burgundy mb-4">{c.title}</h1>
          <p className="text-charcoal/60 mb-12">{c.lastUpdated}</p>
          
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