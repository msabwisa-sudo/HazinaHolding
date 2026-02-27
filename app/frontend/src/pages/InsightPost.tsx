import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, Tag, User } from 'lucide-react';

export default function InsightPost() {
  const { slug } = useParams();
  const { language } = useLanguage();

  const content = {
    fr: {
      back: 'Retour aux Insights',
      author: 'Équipe Hazina',
      comingSoon: 'Article en préparation',
      description: 'Cet article sera bientôt disponible. Revenez prochainement pour lire notre analyse complète.',
    },
    en: {
      back: 'Back to Insights',
      author: 'Hazina Team',
      comingSoon: 'Article in preparation',
      description: 'This article will be available soon. Check back shortly to read our full analysis.',
    },
  };

  const c = content[language];

  return (
    <div className="min-h-screen bg-ivory py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Button
            asChild
            variant="ghost"
            className="mb-8 text-burgundy hover:text-burgundy/80"
          >
            <Link to="/insights">
              <ArrowLeft className="mr-2" size={20} />
              {c.back}
            </Link>
          </Button>

          <article className="bg-white rounded-lg border-2 border-gold/20 p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6 text-sm text-charcoal/60">
              <div className="flex items-center gap-1">
                <Calendar size={14} />
                <span>2026-01-15</span>
              </div>
              <div className="flex items-center gap-1">
                <Tag size={14} />
                <span>{language === 'fr' ? 'Gouvernance' : 'Governance'}</span>
              </div>
              <div className="flex items-center gap-1">
                <User size={14} />
                <span>{c.author}</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-burgundy mb-6">
              {c.comingSoon}
            </h1>

            <div className="prose prose-lg max-w-none">
              <p className="text-charcoal/70 text-lg">{c.description}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}