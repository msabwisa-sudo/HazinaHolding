import { useState, useCallback } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ArrowRight, Shield, Gem, Banknote, Calendar,
  CheckCircle2, Building2, Target, Loader2, TrendingUp,
  Lock, Clock, Repeat, BadgeDollarSign, Play
} from 'lucide-react';
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { createClient } from '@metagptx/web-sdk';

const client = createClient();

interface EquityResult {
  ownership_pct: number;
  exit_value: number;
  multiple: number;
  irr: number;
}

interface NotesResult {
  annual_rate: number;
  annual_interest: number;
  total_interest: number;
  total_return: number;
  horizon_years: number;
}

function calcEquityLocal(inv: number, round: string, exit: string): EquityResult {
  const vals: Record<string, number> = { preSeed: 2500000, seriesA: 12500000, seriesB: 95000000 };
  const exits: Record<string, number> = { conservative: 500000000, base: 1000000000, optimistic: 1500000000 };
  const ownership_pct = (inv / vals[round]) * 100;
  const exit_value = (ownership_pct / 100) * exits[exit];
  const multiple = exit_value / inv;
  const irr = (Math.pow(multiple, 1 / 5) - 1) * 100;
  return { ownership_pct, exit_value, multiple, irr };
}

function getNotesRate(amount: number): number {
  if (amount >= 500000) return 30;
  if (amount >= 250000) return 25;
  if (amount >= 100000) return 20;
  return 15;
}

function calcNotesLocal(inv: number, years: number): NotesResult {
  const rate = getNotesRate(inv);
  const annual_interest = inv * (rate / 100);
  const total_interest = annual_interest * years;
  return { annual_rate: rate, annual_interest, total_interest, total_return: inv + total_interest, horizon_years: years };
}

// Fund-raising progress data (update these values as fund-raising progresses)
const FUND_DATA = {
  raised: 175000,     // Amount raised so far in EUR
  target: 2500000,    // Target amount in EUR
};

export default function Investment() {
  const { language } = useLanguage();
  const fr = language === 'fr';

  // Equity state
  const [eqAmount, setEqAmount] = useState(50000);
  const [eqRound, setEqRound] = useState('preSeed');
  const [eqExit, setEqExit] = useState('base');
  const [eqResult, setEqResult] = useState<EquityResult>(() => calcEquityLocal(50000, 'preSeed', 'base'));
  const [eqLoading, setEqLoading] = useState(false);

  // Notes state
  const [ntAmount, setNtAmount] = useState(100000);
  const [ntYears, setNtYears] = useState(3);
  const [ntResult, setNtResult] = useState<NotesResult>(() => calcNotesLocal(100000, 3));
  const [ntLoading, setNtLoading] = useState(false);

  const simulateEquity = useCallback(async (amt: number, rnd: string, ext: string) => {
    if (amt <= 0) return;
    setEqLoading(true);
    try {
      const res = await client.apiCall.invoke({
        url: '/api/v1/investment/simulate', method: 'POST',
        data: { investment_amount: amt, round: rnd, exit_scenario: ext, language },
      });
      const d = res.data;
      setEqResult({ ownership_pct: d.ownership_pct, exit_value: d.exit_value, multiple: d.multiple, irr: d.irr });
    } catch {
      setEqResult(calcEquityLocal(amt, rnd, ext));
    } finally { setEqLoading(false); }
  }, [language]);

  const simulateNotes = useCallback(async (amt: number, yrs: number) => {
    if (amt < 25000) return;
    setNtLoading(true);
    try {
      const res = await client.apiCall.invoke({
        url: '/api/v1/investment/simulate-notes', method: 'POST',
        data: { investment_amount: amt, horizon_years: yrs, language },
      });
      const d = res.data;
      setNtResult({ annual_rate: d.annual_rate, annual_interest: d.annual_interest, total_interest: d.total_interest, total_return: d.total_return, horizon_years: d.horizon_years });
    } catch {
      setNtResult(calcNotesLocal(amt, yrs));
    } finally { setNtLoading(false); }
  }, [language]);

  const fmt = (v: number) => {
    if (v >= 1e9) return `€${(v / 1e9).toFixed(1)}B`;
    if (v >= 1e6) return `€${(v / 1e6).toFixed(2)}M`;
    if (v >= 1000) return `€${Math.round(v).toLocaleString()}`;
    return `€${v.toFixed(0)}`;
  };

  const roundLabels: Record<string, string> = { preSeed: 'Pre-Seed', seriesA: 'Series A', seriesB: 'Series B' };
  const exitLabels = fr
    ? { conservative: 'Conservateur (€500M)', base: 'Cas de Base (€1B)', optimistic: 'Optimiste (€1,5B)' }
    : { conservative: 'Conservative (€500M)', base: 'Base Case (€1B)', optimistic: 'Optimistic (€1.5B)' };

  const fundPct = Math.min((FUND_DATA.raised / FUND_DATA.target) * 100, 100);

  return (
    <div className="min-h-screen">
      {/* Hero — no background image, only african pattern motif */}
      <section className="relative py-32 bg-burgundy text-white overflow-hidden">
        <div className="absolute inset-0 african-pattern opacity-10"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            {fr ? "Investissez dans la Richesse Minérale de l'Afrique" : "Invest in Africa's Mineral Wealth"}
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-ivory/90">
            {fr
              ? "Deux véhicules d'investissement : Equity pour les partenaires long terme, ou Notes à Haut Rendement pour un retour structuré et sécurisé."
              : "Two investment vehicles: Equity for long‑term partners, or High‑Yield Notes for structured, secured returns."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-gold text-charcoal hover:bg-gold/90 font-semibold text-lg px-8">
              <a href="#simulator">{fr ? 'Simuler Mon Retour' : 'Simulate My Return'}<ArrowRight className="ml-2" size={20} /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-2 border-gold text-gold hover:bg-gold hover:text-charcoal font-semibold text-lg px-8">
              <a href="#vehicles">{fr ? 'Voir les Véhicules' : 'View Vehicles'}</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Fund-Raising Progress + Video CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-gold/30 overflow-hidden">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Progress */}
                  <div>
                    <h3 className="text-2xl font-bold text-burgundy mb-2">
                      {fr ? 'Progression de la Levée de Fonds' : 'Fund-Raising Progress'}
                    </h3>
                    <p className="text-charcoal/60 text-sm mb-6">
                      {fr ? 'Pre-Seed Round — Objectif €2,5M' : 'Pre-Seed Round — Target €2.5M'}
                    </p>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="font-semibold text-burgundy">{fmt(FUND_DATA.raised)} {fr ? 'levés' : 'raised'}</span>
                        <span className="text-charcoal/50">{fr ? 'Objectif' : 'Target'}: {fmt(FUND_DATA.target)}</span>
                      </div>
                      <Progress value={fundPct} className="h-4 bg-burgundy/10" />
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-gold">{fundPct.toFixed(1)}%</span>
                        <span className="text-sm text-charcoal/50">
                          {fr ? `${fmt(FUND_DATA.target - FUND_DATA.raised)} restants` : `${fmt(FUND_DATA.target - FUND_DATA.raised)} remaining`}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Video CTA */}
                  <div className="text-center">
                    <Dialog>
                      <DialogTrigger asChild>
                        <button className="group relative w-full aspect-video bg-burgundy/5 rounded-xl border-2 border-gold/20 hover:border-gold transition-all duration-300 flex flex-col items-center justify-center cursor-pointer">
                          <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                            <Play className="w-7 h-7 text-charcoal ml-1" />
                          </div>
                          <p className="text-burgundy font-semibold text-sm">
                            {fr ? 'Regarder la Vidéo Explicative' : 'Watch Explanation Video'}
                          </p>
                          <p className="text-charcoal/50 text-xs mt-1">
                            {fr ? 'Découvrez notre opportunité d\'investissement' : 'Discover our investment opportunity'}
                          </p>
                        </button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl">
                        <DialogHeader>
                          <DialogTitle>
                            {fr ? 'Vidéo Explicative — Hazina Holding' : 'Explanation Video — Hazina Holding'}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="aspect-video bg-charcoal/5 rounded-lg flex items-center justify-center">
                          <div className="text-center p-8">
                            <Play className="w-16 h-16 text-gold mx-auto mb-4" />
                            <p className="text-charcoal/60">
                              {fr ? 'La vidéo sera bientôt disponible. Contactez-nous pour une présentation en direct.' : 'Video coming soon. Contact us for a live presentation.'}
                            </p>
                            <Button asChild className="mt-4 bg-gold text-charcoal hover:bg-gold/90 font-semibold">
                              <a href="/contact">{fr ? 'Nous Contacter' : 'Contact Us'}</a>
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Two Investment Vehicles Overview */}
      <section id="vehicles" className="py-20 bg-ivory scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-4">
            {fr ? 'Deux Véhicules d\'Investissement' : 'Two Investment Vehicles'}
          </h2>
          <p className="text-center text-charcoal/60 mb-12 max-w-2xl mx-auto">
            {fr ? 'Choisissez le profil qui correspond à vos objectifs' : 'Choose the profile that matches your goals'}
          </p>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Equity Card */}
            <Card className="border-2 border-gold/30 hover:border-gold transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold to-gold/50"></div>
              <CardHeader className="pb-2">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-gold" />
                  </div>
                  <CardTitle className="text-2xl text-burgundy">Equity</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-burgundy/5 rounded-lg p-3">
                    <p className="text-xs text-charcoal/50">{fr ? 'Horizon' : 'Horizon'}</p>
                    <p className="font-bold text-burgundy">{fr ? '6-8 ans' : '6‑8 years'}</p>
                  </div>
                  <div className="bg-burgundy/5 rounded-lg p-3">
                    <p className="text-xs text-charcoal/50">{fr ? 'Retour' : 'Return'}</p>
                    <p className="font-bold text-burgundy">115‑230x</p>
                  </div>
                  <div className="bg-burgundy/5 rounded-lg p-3">
                    <p className="text-xs text-charcoal/50">{fr ? 'Risque' : 'Risk'}</p>
                    <p className="font-bold text-burgundy">{fr ? 'Élevé / Haut potentiel' : 'High / High reward'}</p>
                  </div>
                  <div className="bg-burgundy/5 rounded-lg p-3">
                    <p className="text-xs text-charcoal/50">{fr ? 'Ticket Min.' : 'Min Ticket'}</p>
                    <p className="font-bold text-burgundy">€25,000</p>
                  </div>
                </div>
                <p className="text-sm text-charcoal/70">
                  {fr
                    ? 'Pour les partenaires qui veulent faire partie du voyage. Participation au capital avec sortie ciblée à €1B.'
                    : 'For partners who want to be part of the journey. Equity participation with €1B target exit.'}
                </p>
              </CardContent>
            </Card>

            {/* Notes Card */}
            <Card className="border-2 border-gold/30 hover:border-gold transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-burgundy to-burgundy/50"></div>
              <CardHeader className="pb-2">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-12 h-12 bg-burgundy/10 rounded-full flex items-center justify-center">
                    <BadgeDollarSign className="w-6 h-6 text-burgundy" />
                  </div>
                  <CardTitle className="text-2xl text-burgundy">{fr ? 'Notes à Haut Rendement' : 'High‑Yield Notes'}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-burgundy/5 rounded-lg p-3">
                    <p className="text-xs text-charcoal/50">{fr ? 'Horizon' : 'Horizon'}</p>
                    <p className="font-bold text-burgundy">{fr ? '2-4 ans' : '2‑4 years'}</p>
                  </div>
                  <div className="bg-burgundy/5 rounded-lg p-3">
                    <p className="text-xs text-charcoal/50">{fr ? 'Retour' : 'Return'}</p>
                    <p className="font-bold text-burgundy">15‑30% {fr ? 'annuel' : 'annual'}</p>
                  </div>
                  <div className="bg-burgundy/5 rounded-lg p-3">
                    <p className="text-xs text-charcoal/50">{fr ? 'Risque' : 'Risk'}</p>
                    <p className="font-bold text-burgundy">{fr ? 'Structuré / Sécurisé' : 'Structured / Secured'}</p>
                  </div>
                  <div className="bg-burgundy/5 rounded-lg p-3">
                    <p className="text-xs text-charcoal/50">{fr ? 'Ticket Min.' : 'Min Ticket'}</p>
                    <p className="font-bold text-burgundy">€25,000</p>
                  </div>
                </div>
                <p className="text-sm text-charcoal/70">
                  {fr
                    ? 'Pour les investisseurs cherchant du rendement avec optionnalité. Notes sécurisées par les actifs miniers.'
                    : 'For yield‑focused investors seeking optionality. Notes secured against mining assets.'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Equity Details */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {fr ? 'Participation Equity' : 'Equity Participation'}
          </h2>
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="border border-gold/20"><CardContent className="p-5 text-center">
                <p className="text-xs text-charcoal/50 mb-1">{fr ? 'Ticket Minimum' : 'Minimum Ticket'}</p>
                <p className="text-2xl font-bold text-burgundy">€25,000</p>
              </CardContent></Card>
              <Card className="border border-gold/20"><CardContent className="p-5 text-center">
                <p className="text-xs text-charcoal/50 mb-1">{fr ? 'Horizon' : 'Horizon'}</p>
                <p className="text-2xl font-bold text-burgundy">{fr ? '6-8 ans (sortie 2030)' : '6‑8 years (exit 2030)'}</p>
              </CardContent></Card>
              <Card className="border border-gold/20"><CardContent className="p-5 text-center">
                <p className="text-xs text-charcoal/50 mb-1">{fr ? 'Retour' : 'Return'}</p>
                <p className="text-2xl font-bold text-burgundy">{fr ? 'Part de la sortie (cible €1B)' : 'Share of exit (target €1B)'}</p>
              </CardContent></Card>
            </div>

            <h3 className="text-2xl font-bold text-burgundy">{fr ? 'Retours Projetés (sortie à €1B)' : 'Projected Returns (at €1B exit)'}</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-burgundy text-white">
                    {[fr ? 'Investissement' : 'Investment', fr ? 'Participation*' : 'Ownership*', fr ? 'Valeur à la Sortie' : 'Value at Exit', 'Multiple'].map((h, i) => (
                      <th key={i} className="px-5 py-3 text-left text-sm font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['€25,000', '0.57%', '€5.7M', '228x'],
                    ['€50,000', '1.15%', '€11.5M', '230x'],
                    ['€100,000', '2.3%', '€23M', '230x'],
                    ['€250,000', '4.6%**', '€46M', '184x'],
                    ['€500,000', '9.2%**', '€92M', '184x'],
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-gold/10 hover:bg-gold/5">
                      {row.map((cell, j) => (
                        <td key={j} className={`px-5 py-3 text-sm ${j === 2 ? 'text-gold font-bold' : ''}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-charcoal/50 italic">
              {fr
                ? '*Basé sur une valorisation pre-seed de €2,5M (dilution non incluse). **Les tickets Series A seront à une valorisation de €12,5M.'
                : '*Based on €2.5M pre‑seed valuation (dilution not included). **Series A tickets at €12.5M valuation – different ownership calculation.'}
            </p>
          </div>
        </div>
      </section>

      {/* High-Yield Notes Details */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {fr ? 'Notes à Haut Rendement (Obligations)' : 'High‑Yield Notes (Bonds)'}
          </h2>
          <div className="max-w-5xl mx-auto space-y-10">
            {/* Key Features */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { icon: Lock, label: fr ? 'Sécurisé' : 'Secured', desc: fr ? 'Adossé aux réserves d\'or et concessions' : 'Backed by gold reserves & concessions' },
                { icon: Banknote, label: fr ? 'Intérêts Annuels' : 'Annual Interest', desc: fr ? 'Paiements annuels préférés' : 'Preferred annual payments' },
                { icon: Clock, label: fr ? 'Remboursement Anticipé' : 'Early Redemption', desc: fr ? 'Option de sortie anticipée' : 'Option to exit early' },
                { icon: Repeat, label: fr ? 'Convertibilité' : 'Convertibility', desc: fr ? 'Option de conversion en equity' : 'Option to convert to equity' },
              ].map((feat, i) => (
                <Card key={i} className="border border-gold/20">
                  <CardContent className="p-5 text-center">
                    <feat.icon className="w-8 h-8 text-gold mx-auto mb-2" />
                    <p className="font-bold text-burgundy text-sm mb-1">{feat.label}</p>
                    <p className="text-xs text-charcoal/60">{feat.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Tiered Returns */}
            <h3 className="text-2xl font-bold text-burgundy">{fr ? 'Rendements par Tranche' : 'Tiered Returns'}</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-burgundy text-white">
                    {['Tranche', fr ? 'Investissement' : 'Investment Range', fr ? 'Taux Annuel' : 'Annual Rate', fr ? 'Horizon' : 'Horizon'].map((h, i) => (
                      <th key={i} className="px-5 py-3 text-left text-sm font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Tier 1', '€25,000 – €99,999', '15%', fr ? '2-4 ans' : '2‑4 years'],
                    ['Tier 2', '€100,000 – €249,999', '20%', fr ? '2-4 ans' : '2‑4 years'],
                    ['Tier 3', '€250,000 – €499,999', '25%', fr ? '2-4 ans' : '2‑4 years'],
                    ['Tier 4', '€500,000+', '30%', fr ? '2-4 ans' : '2‑4 years'],
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-gold/10 hover:bg-gold/5">
                      {row.map((cell, j) => (
                        <td key={j} className={`px-5 py-3 text-sm ${j === 2 ? 'text-gold font-bold text-lg' : ''}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Notes Examples */}
            <h3 className="text-2xl font-bold text-burgundy">{fr ? 'Exemples de Rendement' : 'Return Examples'}</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-burgundy text-white">
                    {[fr ? 'Investissement' : 'Investment', fr ? 'Taux' : 'Rate', fr ? 'Intérêt Annuel' : 'Annual Interest', fr ? 'Retour 2 ans' : '2‑Year Return', fr ? 'Retour 4 ans' : '4‑Year Return'].map((h, i) => (
                      <th key={i} className="px-4 py-3 text-left text-sm font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['€25,000', '15%', '€3,750', '€7,500', '€15,000'],
                    ['€50,000', '15%', '€7,500', '€15,000', '€30,000'],
                    ['€100,000', '20%', '€20,000', '€40,000', '€80,000'],
                    ['€250,000', '25%', '€62,500', '€125,000', '€250,000'],
                    ['€500,000', '30%', '€150,000', '€300,000', '€600,000'],
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-gold/10 hover:bg-gold/5">
                      {row.map((cell, j) => (
                        <td key={j} className={`px-4 py-3 text-sm ${j >= 3 ? 'text-gold font-semibold' : ''}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {fr ? 'Comparaison' : 'Comparison Summary'}
          </h2>
          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-burgundy text-white">
                  {[fr ? 'Caractéristique' : 'Feature', 'Equity', fr ? 'Notes à Haut Rendement' : 'High‑Yield Notes'].map((h, i) => (
                    <th key={i} className="px-5 py-4 text-left text-sm font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  [fr ? 'Minimum' : 'Minimum', '€25,000', '€25,000'],
                  [fr ? 'Horizon' : 'Horizon', fr ? '6-8 ans' : '6‑8 years', fr ? '2-4 ans' : '2‑4 years'],
                  [fr ? 'Retour' : 'Return', '115‑230x multiple', fr ? '15-30% annuel' : '15‑30% annual'],
                  [fr ? 'Risque' : 'Risk', fr ? 'Élevé (potentiel de hausse)' : 'Higher (upside potential)', fr ? 'Plus faible (sécurisé, senior)' : 'Lower (secured, senior)'],
                  [fr ? 'Liquidité' : 'Liquidity', fr ? 'Événement de sortie' : 'Exit event', fr ? 'Option de remboursement anticipé' : 'Early redemption option'],
                  [fr ? 'Idéal pour' : 'Ideal for', fr ? 'Partenaires long terme' : 'Partners, long‑term believers', fr ? 'Investisseurs orientés rendement' : 'Yield‑focused investors'],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gold/10">
                    <td className="px-5 py-3 text-sm font-semibold text-burgundy">{row[0]}</td>
                    <td className="px-5 py-3 text-sm">{row[1]}</td>
                    <td className="px-5 py-3 text-sm">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Investment Simulator */}
      <section id="simulator" className="py-20 bg-burgundy text-white relative scroll-mt-24">
        <div className="absolute inset-0 african-pattern opacity-5"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            {fr ? 'Simulateur d\'Investissement' : 'Investment Simulator'}
          </h2>
          <p className="text-xl text-ivory/80 text-center mb-12">
            {fr ? 'Calculez votre retour potentiel pour chaque véhicule' : 'Calculate your potential return for each vehicle'}
          </p>

          <div className="max-w-5xl mx-auto">
            <Tabs defaultValue="equity" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-white/10 mb-8">
                <TabsTrigger value="equity" className="data-[state=active]:bg-gold data-[state=active]:text-charcoal text-ivory font-semibold">
                  Equity
                </TabsTrigger>
                <TabsTrigger value="notes" className="data-[state=active]:bg-gold data-[state=active]:text-charcoal text-ivory font-semibold">
                  {fr ? 'Notes à Haut Rendement' : 'High‑Yield Notes'}
                </TabsTrigger>
              </TabsList>

              {/* Equity Simulator */}
              <TabsContent value="equity">
                <div className="grid md:grid-cols-2 gap-8">
                  <Card className="bg-white/10 border-gold/30">
                    <CardContent className="p-8 space-y-6">
                      <div>
                        <Label className="text-ivory mb-2 block">{fr ? 'Votre Investissement (€)' : 'Your Investment (€)'}</Label>
                        <Input type="number" value={eqAmount} onChange={(e) => { const v = Number(e.target.value) || 0; setEqAmount(v); simulateEquity(v, eqRound, eqExit); }}
                          className="bg-white/10 border-gold/30 text-white text-lg" min={1000} step={1000} />
                      </div>
                      <div>
                        <Label className="text-ivory mb-2 block">{fr ? 'Round' : 'Round'}</Label>
                        <div className="grid grid-cols-3 gap-2">
                          {Object.entries(roundLabels).map(([key, label]) => (
                            <button key={key} onClick={() => { setEqRound(key); simulateEquity(eqAmount, key, eqExit); }}
                              className={`px-3 py-2 rounded text-sm font-semibold transition-all ${eqRound === key ? 'bg-gold text-charcoal' : 'bg-white/10 text-ivory hover:bg-white/20'}`}>
                              {label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <Label className="text-ivory mb-2 block">{fr ? 'Scénario de Sortie' : 'Exit Scenario'}</Label>
                        <div className="space-y-2">
                          {Object.entries(exitLabels).map(([key, label]) => (
                            <button key={key} onClick={() => { setEqExit(key); simulateEquity(eqAmount, eqRound, key); }}
                              className={`w-full px-3 py-2 rounded text-sm font-semibold text-left transition-all ${eqExit === key ? 'bg-gold text-charcoal' : 'bg-white/10 text-ivory hover:bg-white/20'}`}>
                              {label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/10 border-gold/30">
                    <CardContent className="p-8">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-2xl font-bold text-gold">{fr ? 'Résultats Equity' : 'Equity Results'}</h3>
                        {eqLoading && <Loader2 className="w-5 h-5 text-gold animate-spin" />}
                      </div>
                      <div className="space-y-4">
                        {[
                          [fr ? 'Investissement' : 'Investment', `€${eqAmount.toLocaleString()}`],
                          ['Round', roundLabels[eqRound]],
                          [fr ? 'Participation Estimée' : 'Estimated Ownership', `${eqResult.ownership_pct.toFixed(2)}%`],
                          [fr ? 'Valeur à la Sortie' : 'Value at Exit', fmt(eqResult.exit_value)],
                          ['Multiple', `${eqResult.multiple.toFixed(0)}x`],
                          [fr ? 'TRI Annualisé' : 'Annualized IRR', `${eqResult.irr.toFixed(1)}%`],
                        ].map(([label, value], i) => (
                          <div key={i} className={`flex justify-between ${i < 5 ? 'border-b border-gold/20 pb-3' : ''}`}>
                            <span className="text-ivory/80">{label}</span>
                            <span className={`font-bold ${i >= 3 ? 'text-gold text-xl' : i >= 2 ? 'text-gold' : 'text-ivory'}`}>{value}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Notes Simulator */}
              <TabsContent value="notes">
                <div className="grid md:grid-cols-2 gap-8">
                  <Card className="bg-white/10 border-gold/30">
                    <CardContent className="p-8 space-y-6">
                      <div>
                        <Label className="text-ivory mb-2 block">{fr ? 'Votre Investissement (€)' : 'Your Investment (€)'}</Label>
                        <Input type="number" value={ntAmount} onChange={(e) => { const v = Number(e.target.value) || 0; setNtAmount(v); simulateNotes(v, ntYears); }}
                          className="bg-white/10 border-gold/30 text-white text-lg" min={25000} step={25000} />
                      </div>
                      <div>
                        <Label className="text-ivory mb-2 block">{fr ? 'Horizon (années)' : 'Horizon (years)'}</Label>
                        <div className="grid grid-cols-3 gap-2">
                          {[2, 3, 4].map((yr) => (
                            <button key={yr} onClick={() => { setNtYears(yr); simulateNotes(ntAmount, yr); }}
                              className={`px-3 py-2 rounded text-sm font-semibold transition-all ${ntYears === yr ? 'bg-gold text-charcoal' : 'bg-white/10 text-ivory hover:bg-white/20'}`}>
                              {yr} {fr ? 'ans' : 'years'}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-4">
                        <p className="text-ivory/60 text-sm mb-2">{fr ? 'Votre tranche :' : 'Your tier:'}</p>
                        <p className="text-gold font-bold text-2xl">{ntResult.annual_rate}% {fr ? 'annuel' : 'annual'}</p>
                        <p className="text-ivory/50 text-xs mt-1">
                          {ntAmount >= 500000 ? 'Tier 4 (€500K+)' : ntAmount >= 250000 ? 'Tier 3 (€250K-€499K)' : ntAmount >= 100000 ? 'Tier 2 (€100K-€249K)' : 'Tier 1 (€25K-€99K)'}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/10 border-gold/30">
                    <CardContent className="p-8">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-2xl font-bold text-gold">{fr ? 'Résultats Notes' : 'Notes Results'}</h3>
                        {ntLoading && <Loader2 className="w-5 h-5 text-gold animate-spin" />}
                      </div>
                      <div className="space-y-4">
                        {[
                          [fr ? 'Investissement' : 'Investment', `€${ntAmount.toLocaleString()}`],
                          [fr ? 'Taux Annuel' : 'Annual Rate', `${ntResult.annual_rate}%`],
                          [fr ? 'Intérêt Annuel' : 'Annual Interest', fmt(ntResult.annual_interest)],
                          [fr ? 'Horizon' : 'Horizon', `${ntResult.horizon_years} ${fr ? 'ans' : 'years'}`],
                          [fr ? 'Intérêts Totaux' : 'Total Interest', fmt(ntResult.total_interest)],
                          [fr ? 'Retour Total' : 'Total Return', fmt(ntResult.total_return)],
                        ].map(([label, value], i) => (
                          <div key={i} className={`flex justify-between ${i < 5 ? 'border-b border-gold/20 pb-3' : ''}`}>
                            <span className="text-ivory/80">{label}</span>
                            <span className={`font-bold ${i >= 4 ? 'text-gold text-xl' : i >= 2 ? 'text-gold' : 'text-ivory'}`}>{value}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Why Invest */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {fr ? 'Pourquoi Investir dans Hazina ?' : 'Why Invest in Hazina?'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Gem, title: fr ? 'Actifs Réels' : 'Real Assets', desc: fr ? 'Mines en exploitation, permis officiels, 197t or, 77M carats diamants, 4,66Mt cuivre' : 'Operating mines, official permits, 197t gold, 77M carats diamonds, 4.66Mt copper' },
              { icon: Banknote, title: fr ? 'Cash-Flow Immédiat' : 'Immediate Cash‑Flow', desc: fr ? 'Trading d\'or à -25% sous le LME, cycles de 2 semaines, marges 26%+' : 'Gold trading at -25% below LME, 2‑week cycles, 26%+ margins' },
              { icon: Building2, title: fr ? 'Structure Dubai' : 'Dubai Structure', desc: fr ? '9% impôt sociétés, juridiction à faible fiscalité, protection juridique internationale' : '9% corporate tax, low tax jurisdiction, international legal protection' },
              { icon: Shield, title: fr ? 'Équipe Prouvée' : 'Proven Team', desc: fr ? '25 ans finance (BNP/ING) + 14 ans opérations minières' : '25 years finance (BNP/ING) + 14 years mining ops' },
              { icon: Target, title: fr ? 'Chemin de Sortie Clair' : 'Clear Exit Path', desc: fr ? 'Objectif 1 Md€ d\'ici 2030 via IPO ou vente stratégique' : '€1B target by 2030 via IPO or strategic sale' },
              { icon: Lock, title: fr ? 'Sécurité des Notes' : 'Notes Security', desc: fr ? 'Notes adossées aux réserves d\'or et concessions minières' : 'Notes secured against gold reserves and mining concessions' },
            ].map((item, i) => (
              <Card key={i} className="border-2 border-gold/20 hover:border-gold transition-all duration-300">
                <CardContent className="p-6">
                  <item.icon className="w-10 h-10 text-gold mb-3" />
                  <h3 className="text-xl font-bold text-burgundy mb-2">{item.title}</h3>
                  <p className="text-charcoal/70 text-sm">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Risk Mitigation */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {fr ? 'Atténuation des Risques' : 'Risk Mitigation'}
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { risk: fr ? 'Politique' : 'Political', mitigation: fr ? 'Structure Dubai, assurance MIGA, relations gouvernementales (Yves)' : 'Dubai structure, MIGA insurance, government relations (Yves)' },
              { risk: fr ? 'Sécurité' : 'Security', mitigation: fr ? 'Transport aérien privé, sociétés de sécurité internationales, assurance complète' : 'Private air transport, international security firms, full insurance' },
              { risk: fr ? 'Marché' : 'Market', mitigation: fr ? 'Décote d\'achat -25% = marge énorme, couverture, diversification' : 'Purchase discount -25% = huge buffer, hedging, diversification' },
              { risk: fr ? 'Opérationnel' : 'Operational', mitigation: fr ? 'Présence terrain permanente, relations fournisseurs exclusives' : 'Permanent field presence, exclusive supplier relationships' },
            ].map((item, i) => (
              <Card key={i} className="border-2 border-gold/20">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <Shield className="w-8 h-8 text-gold" />
                    <h3 className="text-xl font-bold text-burgundy">{item.risk}</h3>
                  </div>
                  <p className="text-charcoal/70 text-sm">{item.mitigation}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-burgundy text-center mb-12">
            {fr ? 'Questions Fréquentes' : 'Frequently Asked Questions'}
          </h2>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {(fr ? [
                { q: 'Quel est l\'investissement minimum ?', a: 'Les tickets commencent à €25 000 pour l\'equity et les notes.' },
                { q: 'Quelle est la différence entre equity et notes ?', a: 'L\'equity offre un potentiel de 115-230x à la sortie (6-8 ans). Les notes offrent 15-30% d\'intérêt annuel avec sécurité sur les actifs (2-4 ans).' },
                { q: 'Les notes sont-elles vraiment sécurisées ?', a: 'Oui, les notes sont senior par rapport à l\'equity et sécurisées par les réserves d\'or et les concessions minières.' },
                { q: 'Puis-je sortir anticipativement des notes ?', a: 'Oui, une option de remboursement anticipé est incluse (principal + intérêts courus).' },
                { q: 'Les notes peuvent-elles être converties en equity ?', a: 'Oui, une option de convertibilité est disponible à la valorisation du prochain round (décote négociable).' },
                { q: 'Quels documents de due diligence sont disponibles ?', a: 'Après signature d\'un NDA, accès complet à la data room incluant permis, rapports techniques, financiers et CVs.' },
              ] : [
                { q: 'What is the minimum investment?', a: 'Tickets start at €25,000 for both equity and notes.' },
                { q: 'What\'s the difference between equity and notes?', a: 'Equity offers 115-230x potential at exit (6-8 years). Notes offer 15-30% annual interest with asset security (2-4 years).' },
                { q: 'Are the notes really secured?', a: 'Yes, notes are senior to equity and secured against gold reserves and mining concessions.' },
                { q: 'Can I exit notes early?', a: 'Yes, an early redemption option is included (principal + accrued interest).' },
                { q: 'Can notes convert to equity?', a: 'Yes, a convertibility option is available at next round valuation (discount negotiable).' },
                { q: 'What due diligence materials are available?', a: 'After signing an NDA, full data room access including permits, technical reports, financials, and team CVs.' },
              ]).map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border-2 border-gold/20 rounded-lg px-6">
                  <AccordionTrigger className="text-left text-burgundy font-semibold hover:no-underline">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-charcoal/70">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Next Steps & Contact */}
      <section className="py-20 bg-burgundy text-white relative">
        <div className="absolute inset-0 african-pattern opacity-5"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
            {fr ? 'Prochaines Étapes' : 'Next Steps for Investors'}
          </h2>
          <div className="max-w-3xl mx-auto mb-12">
            <div className="space-y-6">
              {(fr ? [
                'Indiquer votre intérêt – equity ou notes ? Montant ?',
                'NDA & Data Room – accès à toute la documentation',
                'Term Sheet – conditions détaillées adaptées à votre investissement',
                'Clôture – documentation juridique, transfert de fonds',
              ] : [
                'Indicate interest – equity or notes? Amount?',
                'NDA & Data Room – access to all documentation',
                'Term Sheet – detailed terms customized to investment size',
                'Closing – legal documentation, funds transfer',
              ]).map((stepText, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                    <span className="font-bold text-charcoal">{i + 1}</span>
                  </div>
                  <p className="text-ivory/90 pt-2">{stepText}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-white/10 border-gold/30">
                <CardContent className="p-8 text-center">
                  <Calendar className="w-12 h-12 text-gold mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-4">{fr ? 'Planifier un Appel' : 'Schedule a Call'}</h3>
                  <p className="text-ivory/70 text-sm mb-4">
                    {fr ? '30 minutes avec Mondo' : '30‑minute call with Mondo'}
                  </p>
                  <Button
                    onClick={() => window.open('https://calendly.com/contact-hazina-holding/30min', '_blank', 'noopener,noreferrer')}
                    className="bg-gold text-charcoal hover:bg-gold/90 font-semibold"
                  >
                    {fr ? 'Planifier un Appel' : 'Schedule a Call'}
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white/10 border-gold/30">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6">{fr ? 'Contact' : 'Contact'}</h3>
                  <div className="space-y-4 text-sm">
                    <div>
                      <p className="font-semibold text-gold">Mondo Robert Sabwisa</p>
                      <p className="text-ivory/70">Chairman & Chief Development Officer</p>
                      <p className="text-ivory/70">Hazina Holding Ltd</p>
                      <p className="text-ivory/80 mt-2">📧 mondo@hazina-holding.com</p>
                      <p className="text-ivory/80">📞 +353 857 411 508</p>
                      <p className="text-ivory/80">🌍 Dubai | Brussels | Lubumbashi</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}