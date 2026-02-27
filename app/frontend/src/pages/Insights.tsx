import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar, Tag, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

export default function Insights() {
  const { language } = useLanguage();
  const [email, setEmail] = useState('');

  const content = {
    fr: {
      hero: {
        title: 'Insights',
        subtitle: 'Perspectives sur la gouvernance, les marchés et les opérations',
      },
      categories: {
        all: 'Tous',
        governance: 'Gouvernance',
        markets: 'Marchés',
        operations: 'Opérations',
        esg: 'ESG',
        updates: 'Mises à Jour',
      },
      subscribe: {
        title: 'Restez Informé',
        description: 'Abonnez-vous pour recevoir nos derniers insights et mises à jour.',
        placeholder: 'Votre email',
        button: 'S\'abonner',
      },
      readMore: 'Lire la suite',
      comingSoon: 'Articles à venir',
    },
    en: {
      hero: {
        title: 'Insights',
        subtitle: 'Perspectives on governance, markets, and operations',
      },
      categories: {
        all: 'All',
        governance: 'Governance',
        markets: 'Markets',
        operations: 'Operations',
        esg: 'ESG',
        updates: 'Updates',
      },
      subscribe: {
        title: 'Stay Informed',
        description: 'Subscribe to receive our latest insights and updates.',
        placeholder: 'Your email',
        button: 'Subscribe',
      },
      readMore: 'Read more',
      comingSoon: 'Articles coming soon',
    },
  };

  const c = content[language];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success(language === 'fr' 
        ? 'Merci pour votre abonnement!' 
        : 'Thank you for subscribing!');
      setEmail('');
    }
  };

  const articles = [
    {
      title: language === 'fr' 
        ? 'Principes de Gouvernance pour l\'Investissement en Afrique'
        : 'Governance Principles for African Investment',
      category: c.categories.governance,
      date: '2026-01-15',
      excerpt: language === 'fr'
        ? 'Comment établir une gouvernance institutionnelle robuste pour les projets d\'investissement panafricains.'
        : 'How to establish robust institutional governance for Pan-African investment projects.',
      slug: 'governance-principles',
    },
    {
      title: language === 'fr'
        ? 'Tendances du Marché Minier en Afrique 2026'
        : 'African Mining Market Trends 2026',
      category: c.categories.markets,
      date: '2026-01-10',
      excerpt: language === 'fr'
        ? 'Analyse des opportunités et défis dans le secteur minier africain pour l\'année à venir.'
        : 'Analysis of opportunities and challenges in the African mining sector for the coming year.',
      slug: 'mining-trends-2026',
    },
    {
      title: language === 'fr'
        ? 'Gestion des Risques Opérationnels'
        : 'Operational Risk Management',
      category: c.categories.operations,
      date: '2026-01-05',
      excerpt: language === 'fr'
        ? 'Meilleures pratiques pour la gestion des risques dans les projets d\'actifs réels.'
        : 'Best practices for risk management in real-asset projects.',
      slug: 'operational-risk',
    },
  ];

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

      {/* Articles */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {articles.map((article, index) => (
              <Card key={index} className="border-2 border-gold/20 hover:border-gold transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="aspect-video bg-burgundy/10 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-burgundy/40 text-sm">{c.comingSoon}</span>
                  </div>
                  <div className="flex items-center gap-4 mb-3 text-sm text-charcoal/60">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Tag size={14} />
                      <span>{article.category}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-burgundy mb-3">{article.title}</h3>
                  <p className="text-charcoal/70 mb-4">{article.excerpt}</p>
                  <Button
                    asChild
                    variant="ghost"
                    className="text-gold hover:text-gold/80 p-0"
                  >
                    <Link to={`/insights/${article.slug}`}>
                      {c.readMore}
                      <ArrowRight className="ml-2" size={16} />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Subscribe */}
          <Card className="border-2 border-gold/20 max-w-2xl mx-auto">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-burgundy mb-3">{c.subscribe.title}</h3>
              <p className="text-charcoal/70 mb-6">{c.subscribe.description}</p>
              <form onSubmit={handleSubscribe} className="flex gap-4">
                <Input
                  type="email"
                  placeholder={c.subscribe.placeholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1"
                />
                <Button
                  type="submit"
                  className="bg-gold text-charcoal hover:bg-gold/90 font-semibold"
                >
                  {c.subscribe.button}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}