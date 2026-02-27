export type Language = 'fr' | 'en';

export const translations = {
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À Propos',
      whatWeDo: 'Ce Que Nous Faisons',
      governance: 'Gouvernance',
      operations: 'Opérations',
      partners: 'Partenaires',
      investment: 'Investissement',
      insights: 'Insights',
      contact: 'Contact',
      becomePartner: 'Devenir Partenaire',
    },
    hero: {
      headline: "La Plateforme d'Investissement de Confiance en Afrique",
      subheadline: "Connecter le capital international à la richesse minérale de l'Afrique grâce à des investissements transparents, sécurisés et gérés professionnellement.",
      ctaPrimary: 'Devenir Partenaire',
      ctaSecondary: 'Explorer les Opportunités',
    },
    footer: {
      tagline: "Plateforme d'Investissement de Confiance en Afrique",
      quickLinks: 'Liens Rapides',
      legal: 'Légal',
      privacy: 'Politique de Confidentialité',
      terms: 'Conditions Générales',
      disclaimer: 'Avertissement',
      offices: 'Bureaux',
      dubai: 'JAFZA / DIFC, Dubai, EAU',
      mauritius: 'Ebene, Maurice',
      drc: 'Lubumbashi, Haut-Katanga, RDC',
      car: 'Bangui, RCA',
      rights: '© 2026 Hazina Holding Ltd. Tous droits réservés.',
      social: 'Réseaux Sociaux',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      whatWeDo: 'What We Do',
      governance: 'Governance',
      operations: 'Operations',
      partners: 'Partners',
      investment: 'Investment',
      insights: 'Insights',
      contact: 'Contact',
      becomePartner: 'Become a Partner',
    },
    hero: {
      headline: "Africa's Trusted Investment Platform",
      subheadline: "Bridging international capital with Africa's mineral wealth through transparent, secure, and professionally managed investments.",
      ctaPrimary: 'Become a Partner',
      ctaSecondary: 'Explore Opportunities',
    },
    footer: {
      tagline: "Africa's Trusted Investment Platform",
      quickLinks: 'Quick Links',
      legal: 'Legal',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      disclaimer: 'Disclaimer',
      offices: 'Offices',
      dubai: 'JAFZA / DIFC, Dubai, UAE',
      mauritius: 'Ebene, Mauritius',
      drc: 'Lubumbashi, Haut-Katanga, DRC',
      car: 'Bangui, CAR',
      rights: '© 2026 Hazina Holding Ltd. All rights reserved.',
      social: 'Social Media',
    },
  },
};

export function useTranslation(lang: Language) {
  return translations[lang];
}