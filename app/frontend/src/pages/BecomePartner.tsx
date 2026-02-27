import { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle2, Calendar } from 'lucide-react';
import { toast } from 'sonner';

function CalendlyEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Calendly widget script
    const existing = document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]');
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="calendly-inline-widget"
      data-url="https://calendly.com/contact-hazina-holding/30min?primary_color=3a0d1b"
      style={{ minWidth: '320px', height: '700px', width: '100%' }}
    />
  );
}

export default function BecomePartner() {
  const { language } = useLanguage();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    partnerType: '',
    fullName: '',
    company: '',
    position: '',
    email: '',
    phone: '',
    country: '',
    investmentRange: '',
    partnershipInterest: '',
    confirmAccuracy: false,
    agreeTerms: false,
  });

  const totalSteps = 4;

  const c = language === 'fr' ? {
    hero: { title: 'Devenir Partenaire', subtitle: 'Rejoignez notre réseau de partenaires de confiance' },
    steps: ['Type de Partenaire', 'Informations de Contact', 'Détails du Partenariat', 'Soumission'],
    step1: {
      title: 'Sélection du Type de Partenaire',
      types: [
        { value: 'financial', label: 'Partenaire Financier (Investisseur)' },
        { value: 'technical', label: 'Partenaire Technique' },
        { value: 'commercial', label: 'Partenaire Commercial' },
        { value: 'esg', label: 'Partenaire Local / ESG' },
      ],
    },
    step2: {
      title: 'Informations de Contact',
      fullName: 'Nom Complet',
      company: 'Nom de l\'Entreprise / Entité',
      position: 'Poste / Fonction',
      email: 'Adresse Email',
      phone: 'Numéro de Téléphone',
      country: 'Pays de Résidence',
    },
    step3: {
      title: 'Détails d\'Investissement / Partenariat',
      investmentRange: 'Fourchette d\'Investissement',
      ranges: [
        { value: '25-75k', label: '€25 000 - €75 000' },
        { value: '100-250k', label: '€100 000 - €250 000' },
        { value: '250-500k', label: '€250 000 - €500 000' },
        { value: '1m+', label: '€1 000 000+' },
        { value: 'na', label: 'Non applicable' },
      ],
      partnershipInterest: 'Intérêt de Partenariat',
      partnershipPlaceholder: 'Veuillez décrire votre intérêt et comment vous souhaitez collaborer avec Hazina Holding...',
    },
    step4: {
      title: 'Soumettre la Candidature',
      confirmAccuracy: 'Je confirme que les informations fournies sont exactes.',
      agreeTerms: 'J\'accepte les Conditions Générales et la Politique de Confidentialité.',
      agreeTermsRequired: 'Vous devez accepter les Conditions Générales et la Politique de Confidentialité pour continuer.',
      submit: 'Soumettre la Candidature',
      note: 'Notre équipe examinera votre candidature et vous contactera dans les 48 heures.',
      scheduleTitle: 'Planifier un Meeting',
      scheduleDesc: 'Vous pouvez également planifier un meeting directement avec notre équipe.',
    },
    back: 'Retour',
    next: 'Suivant',
    success: {
      title: 'Candidature Soumise !',
      message: 'Merci pour votre intérêt à devenir partenaire de Hazina Holding. Notre équipe examinera votre candidature et vous contactera dans les 48 heures.',
      scheduleTitle: 'Planifier un Meeting',
      scheduleDesc: 'Vous souhaitez discuter de votre candidature ? Planifiez un meeting avec notre équipe.',
      home: 'Retour à l\'Accueil',
    },
  } : {
    hero: { title: 'Become a Partner', subtitle: 'Join our network of trusted partners' },
    steps: ['Partner Type', 'Contact Information', 'Partnership Details', 'Submit'],
    step1: {
      title: 'Partner Type Selection',
      types: [
        { value: 'financial', label: 'Financial Partner (Investor)' },
        { value: 'technical', label: 'Technical Partner' },
        { value: 'commercial', label: 'Commercial Partner' },
        { value: 'esg', label: 'Local / ESG Partner' },
      ],
    },
    step2: {
      title: 'Contact Information',
      fullName: 'Full Name',
      company: 'Company/Entity Name',
      position: 'Position/Role',
      email: 'Email Address',
      phone: 'Phone Number',
      country: 'Country of Residence',
    },
    step3: {
      title: 'Investment / Partnership Details',
      investmentRange: 'Investment Range',
      ranges: [
        { value: '25-75k', label: '€25,000 - €75,000' },
        { value: '100-250k', label: '€100,000 - €250,000' },
        { value: '250-500k', label: '€250,000 - €500,000' },
        { value: '1m+', label: '€1,000,000+' },
        { value: 'na', label: 'Not applicable' },
      ],
      partnershipInterest: 'Partnership Interest',
      partnershipPlaceholder: 'Please describe your interest and how you would like to collaborate with Hazina Holding...',
    },
    step4: {
      title: 'Submit Application',
      confirmAccuracy: 'I confirm the information provided is accurate.',
      agreeTerms: 'I agree to the Terms of Service and Privacy Policy.',
      agreeTermsRequired: 'You must agree to the Terms of Service and Privacy Policy to continue.',
      submit: 'Submit Application',
      note: 'Our team will review your application and contact you within 48 hours.',
      scheduleTitle: 'Schedule a Meeting',
      scheduleDesc: 'You can also schedule a meeting directly with our team.',
    },
    back: 'Back',
    next: 'Next',
    success: {
      title: 'Application Submitted!',
      message: 'Thank you for your interest in becoming a Hazina Holding partner. Our team will review your application and contact you within 48 hours.',
      scheduleTitle: 'Schedule a Meeting',
      scheduleDesc: 'Want to discuss your application? Schedule a meeting with our team.',
      home: 'Back to Home',
    },
  };

  const handleNext = () => {
    if (step === 1 && !formData.partnerType) {
      toast.error(language === 'fr' ? 'Veuillez sélectionner un type de partenaire' : 'Please select a partner type');
      return;
    }
    if (step === 2 && (!formData.fullName || !formData.email || !formData.company)) {
      toast.error(language === 'fr' ? 'Veuillez remplir tous les champs obligatoires' : 'Please fill in all required fields');
      return;
    }
    setStep(step + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreeTerms) {
      toast.error(c.step4.agreeTermsRequired);
      return;
    }
    if (!formData.confirmAccuracy) {
      toast.error(language === 'fr' ? 'Veuillez confirmer l\'exactitude des informations' : 'Please confirm the accuracy of the information');
      return;
    }
    setSubmitted(true);
    toast.success(language === 'fr' ? 'Candidature soumise avec succès!' : 'Application submitted successfully!');
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-ivory py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <CheckCircle2 className="w-20 h-20 text-gold mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-burgundy mb-4">{c.success.title}</h1>
            <p className="text-lg text-charcoal/80 mb-8">{c.success.message}</p>

            {/* Calendly Embed */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-burgundy mb-2">{c.success.scheduleTitle}</h3>
              <p className="text-charcoal/60 text-sm mb-4">{c.success.scheduleDesc}</p>
              <CalendlyEmbed />
            </div>

            <Button asChild size="lg" className="bg-burgundy text-white hover:bg-burgundy/90 font-semibold">
              <a href="/">{c.success.home}</a>
            </Button>
          </div>
        </div>
      </div>
    );
  }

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

      {/* Form */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            {/* Progress Steps */}
            <div className="flex justify-between mb-12 overflow-x-auto">
              {Array.from({ length: totalSteps }, (_, i) => i + 1).map((s) => (
                <div key={s} className="flex items-center flex-shrink-0">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                        step >= s ? 'bg-gold text-charcoal' : 'bg-white text-charcoal/40 border-2 border-charcoal/20'
                      }`}
                    >
                      {step > s ? <CheckCircle2 size={18} /> : s}
                    </div>
                    <span className="text-xs mt-1 text-charcoal/60 hidden md:block max-w-[80px] text-center">{c.steps[s - 1]}</span>
                  </div>
                  {s < totalSteps && (
                    <div className={`w-8 md:w-16 h-0.5 mx-1 ${step > s ? 'bg-gold' : 'bg-charcoal/20'}`}></div>
                  )}
                </div>
              ))}
            </div>

            <Card className="border-2 border-gold/20">
              <CardHeader>
                <CardTitle className="text-3xl text-burgundy">
                  {step === 1 && c.step1.title}
                  {step === 2 && c.step2.title}
                  {step === 3 && c.step3.title}
                  {step === 4 && c.step4.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Step 1: Partner Type */}
                  {step === 1 && (
                    <>
                      <div className="grid gap-4">
                        {c.step1.types.map((type) => (
                          <button
                            key={type.value}
                            type="button"
                            onClick={() => setFormData({ ...formData, partnerType: type.value })}
                            className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                              formData.partnerType === type.value
                                ? 'border-gold bg-gold/10'
                                : 'border-charcoal/20 hover:border-gold/50'
                            }`}
                          >
                            <span className="font-semibold text-burgundy">{type.label}</span>
                          </button>
                        ))}
                      </div>
                      <Button type="button" onClick={handleNext} className="w-full bg-gold text-charcoal hover:bg-gold/90 font-semibold">
                        {c.next}
                      </Button>
                    </>
                  )}

                  {/* Step 2: Contact Information */}
                  {step === 2 && (
                    <>
                      <div>
                        <Label>{c.step2.fullName} *</Label>
                        <Input value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} required />
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label>{c.step2.company} *</Label>
                          <Input value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} required />
                        </div>
                        <div>
                          <Label>{c.step2.position}</Label>
                          <Input value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <Label>{c.step2.email} *</Label>
                          <Input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                        </div>
                        <div>
                          <Label>{c.step2.phone}</Label>
                          <Input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                        </div>
                      </div>
                      <div>
                        <Label>{c.step2.country}</Label>
                        <Input value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })} />
                      </div>
                      <div className="flex gap-4">
                        <Button type="button" onClick={() => setStep(1)} variant="outline" className="flex-1 border-2 border-burgundy text-burgundy hover:bg-burgundy hover:text-white">
                          {c.back}
                        </Button>
                        <Button type="button" onClick={handleNext} className="flex-1 bg-gold text-charcoal hover:bg-gold/90 font-semibold">
                          {c.next}
                        </Button>
                      </div>
                    </>
                  )}

                  {/* Step 3: Investment / Partnership Details */}
                  {step === 3 && (
                    <>
                      <div>
                        <Label>{c.step3.investmentRange}</Label>
                        <Select value={formData.investmentRange} onValueChange={(v) => setFormData({ ...formData, investmentRange: v })}>
                          <SelectTrigger>
                            <SelectValue placeholder={language === 'fr' ? 'Sélectionner...' : 'Select...'} />
                          </SelectTrigger>
                          <SelectContent>
                            {c.step3.ranges.map((r) => (
                              <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>{c.step3.partnershipInterest}</Label>
                        <Textarea
                          value={formData.partnershipInterest}
                          onChange={(e) => setFormData({ ...formData, partnershipInterest: e.target.value })}
                          placeholder={c.step3.partnershipPlaceholder}
                          rows={6}
                        />
                      </div>
                      <div className="flex gap-4">
                        <Button type="button" onClick={() => setStep(2)} variant="outline" className="flex-1 border-2 border-burgundy text-burgundy hover:bg-burgundy hover:text-white">
                          {c.back}
                        </Button>
                        <Button type="button" onClick={handleNext} className="flex-1 bg-gold text-charcoal hover:bg-gold/90 font-semibold">
                          {c.next}
                        </Button>
                      </div>
                    </>
                  )}

                  {/* Step 4: Submit */}
                  {step === 4 && (
                    <>
                      <div className="space-y-4">
                        <div className="flex items-start space-x-3">
                          <Checkbox
                            id="confirmAccuracy"
                            checked={formData.confirmAccuracy}
                            onCheckedChange={(checked) => setFormData({ ...formData, confirmAccuracy: checked as boolean })}
                          />
                          <Label htmlFor="confirmAccuracy" className="text-sm leading-relaxed cursor-pointer">
                            {c.step4.confirmAccuracy}
                          </Label>
                        </div>
                        <div className="flex items-start space-x-3">
                          <Checkbox
                            id="agreeTerms"
                            checked={formData.agreeTerms}
                            onCheckedChange={(checked) => setFormData({ ...formData, agreeTerms: checked as boolean })}
                          />
                          <Label htmlFor="agreeTerms" className="text-sm leading-relaxed cursor-pointer">
                            {c.step4.agreeTerms} <span className="text-red-500">*</span>
                          </Label>
                        </div>
                        {!formData.agreeTerms && (
                          <p className="text-xs text-red-500 ml-7">{c.step4.agreeTermsRequired}</p>
                        )}
                      </div>

                      <p className="text-sm text-charcoal/60 bg-ivory p-4 rounded-lg">{c.step4.note}</p>

                      {/* Calendly Inline Embed */}
                      <div className="border-2 border-gold/20 rounded-lg overflow-hidden">
                        <div className="bg-burgundy/5 p-4 text-center">
                          <Calendar className="w-8 h-8 text-gold mx-auto mb-2" />
                          <h4 className="text-lg font-bold text-burgundy mb-1">{c.step4.scheduleTitle}</h4>
                          <p className="text-sm text-charcoal/60">{c.step4.scheduleDesc}</p>
                        </div>
                        <CalendlyEmbed />
                      </div>

                      <div className="flex gap-4">
                        <Button type="button" onClick={() => setStep(3)} variant="outline" className="flex-1 border-2 border-burgundy text-burgundy hover:bg-burgundy hover:text-white">
                          {c.back}
                        </Button>
                        <Button
                          type="submit"
                          className={`flex-1 font-semibold ${
                            formData.agreeTerms
                              ? 'bg-gold text-charcoal hover:bg-gold/90'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                          disabled={!formData.agreeTerms}
                        >
                          {c.step4.submit}
                        </Button>
                      </div>
                    </>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}