import { useLanguage } from '@/contexts/LanguageContext';

export default function Privacy() {
  const { language } = useLanguage();

  const content = {
    fr: {
      title: 'Politique de Confidentialité',
      lastUpdated: 'Dernière mise à jour : 28 janvier 2026',
      sections: [
        {
          title: '1. Collecte d\'Informations',
          content: 'Hazina Holding collecte des informations personnelles lorsque vous utilisez notre site web, soumettez des formulaires de contact ou postulez en tant que partenaire. Les informations collectées peuvent inclure votre nom, email, numéro de téléphone, entreprise et autres détails professionnels.',
        },
        {
          title: '2. Utilisation des Informations',
          content: 'Nous utilisons vos informations pour : évaluer les candidatures de partenariat, répondre à vos demandes, vous envoyer des communications pertinentes, améliorer nos services, et respecter nos obligations légales et réglementaires.',
        },
        {
          title: '3. Protection des Données',
          content: 'Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos informations personnelles contre l\'accès non autorisé, la divulgation, l\'altération ou la destruction.',
        },
        {
          title: '4. Partage d\'Informations',
          content: 'Nous ne vendons pas vos informations personnelles. Nous pouvons partager vos informations avec des prestataires de services tiers qui nous aident à exploiter notre site web et à mener nos activités, sous réserve de leur engagement à maintenir la confidentialité.',
        },
        {
          title: '5. Vos Droits',
          content: 'Conformément au RGPD et autres lois applicables, vous avez le droit d\'accéder, de corriger, de supprimer ou de limiter l\'utilisation de vos données personnelles. Contactez-nous à contact@hazinaholding.com pour exercer ces droits.',
        },
        {
          title: '6. Cookies',
          content: 'Notre site web peut utiliser des cookies pour améliorer votre expérience. Vous pouvez configurer votre navigateur pour refuser les cookies, mais cela peut affecter certaines fonctionnalités du site.',
        },
        {
          title: '7. Modifications',
          content: 'Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. Les modifications seront publiées sur cette page avec une date de mise à jour révisée.',
        },
      ],
    },
    en: {
      title: 'Privacy Policy',
      lastUpdated: 'Last updated: January 28, 2026',
      sections: [
        {
          title: '1. Information Collection',
          content: 'Hazina Holding collects personal information when you use our website, submit contact forms, or apply as a partner. Information collected may include your name, email, phone number, company, and other professional details.',
        },
        {
          title: '2. Use of Information',
          content: 'We use your information to: evaluate partnership applications, respond to your inquiries, send you relevant communications, improve our services, and comply with our legal and regulatory obligations.',
        },
        {
          title: '3. Data Protection',
          content: 'We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, disclosure, alteration, or destruction.',
        },
        {
          title: '4. Information Sharing',
          content: 'We do not sell your personal information. We may share your information with third-party service providers who assist us in operating our website and conducting our business, subject to their commitment to maintain confidentiality.',
        },
        {
          title: '5. Your Rights',
          content: 'In accordance with GDPR and other applicable laws, you have the right to access, correct, delete, or limit the use of your personal data. Contact us at contact@hazinaholding.com to exercise these rights.',
        },
        {
          title: '6. Cookies',
          content: 'Our website may use cookies to enhance your experience. You can configure your browser to refuse cookies, but this may affect certain website functionalities.',
        },
        {
          title: '7. Modifications',
          content: 'We reserve the right to modify this privacy policy at any time. Changes will be posted on this page with a revised update date.',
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