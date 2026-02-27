import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, MapPin, Phone, Calendar } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const { language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const c = language === 'fr' ? {
    hero: { title: 'Contactez-Nous', subtitle: 'Nous sommes là pour répondre à vos questions' },
    form: {
      title: 'Envoyez-nous un Message',
      name: 'Nom',
      email: 'Email',
      phone: 'Téléphone (optionnel)',
      message: 'Message',
      send: 'Envoyer le Message',
      success: 'Message envoyé avec succès!',
    },
    offices: {
      title: 'Nos Bureaux',
      items: [
        { title: 'Dubai (Siège)', address: 'JAFZA / DIFC, Dubai, EAU' },
        { title: 'Maurice (Régional)', address: 'Ebene, Maurice' },
        { title: 'RDC (Opérations)', address: 'Lubumbashi, Haut-Katanga' },
        { title: 'RCA (Opérations)', address: 'Bangui' },
      ],
    },
    schedule: { title: 'Planifier un Appel', desc: 'Créneaux de 30 minutes avec Mondo ou Xavier', button: 'Réserver un Créneau' },
    directContacts: 'Contacts Directs',
    generalInquiries: 'Demandes Générales',
  } : {
    hero: { title: 'Contact Us', subtitle: 'We are here to answer your questions' },
    form: {
      title: 'Send Us a Message',
      name: 'Name',
      email: 'Email',
      phone: 'Phone (optional)',
      message: 'Message',
      send: 'Send Message',
      success: 'Message sent successfully!',
    },
    offices: {
      title: 'Our Offices',
      items: [
        { title: 'Dubai (Headquarters)', address: 'JAFZA / DIFC, Dubai, UAE' },
        { title: 'Mauritius (Regional)', address: 'Ebene, Mauritius' },
        { title: 'DRC (Operations)', address: 'Lubumbashi, Haut-Katanga' },
        { title: 'CAR (Operations)', address: 'Bangui' },
      ],
    },
    schedule: { title: 'Schedule a Call', desc: '30-minute slots with Mondo or Xavier', button: 'Book a Slot' },
    directContacts: 'Direct Contacts',
    generalInquiries: 'General Inquiries',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(c.form.success);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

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

      {/* Contact Form & Info */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Form */}
            <Card className="border-2 border-gold/20">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold text-burgundy mb-6">{c.form.title}</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label>{c.form.name}</Label>
                    <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                  </div>
                  <div>
                    <Label>{c.form.email}</Label>
                    <Input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                  </div>
                  <div>
                    <Label>{c.form.phone}</Label>
                    <Input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                  </div>
                  <div>
                    <Label>{c.form.message}</Label>
                    <Textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={6} required />
                  </div>
                  <Button type="submit" className="w-full bg-gold text-charcoal hover:bg-gold/90 font-semibold">
                    {c.form.send}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Offices */}
              <Card className="border-2 border-gold/20">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-burgundy mb-6">{c.offices.title}</h3>
                  <div className="space-y-4">
                    {c.offices.items.map((office, i) => (
                      <div key={i} className="flex items-start space-x-3">
                        <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                        <div>
                          <h4 className="font-semibold text-burgundy text-sm">{office.title}</h4>
                          <p className="text-charcoal/70 text-sm">{office.address}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Schedule Call */}
              <Card className="border-2 border-gold/20 bg-burgundy text-white">
                <CardContent className="p-8 text-center">
                  <Calendar className="w-12 h-12 text-gold mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">{c.schedule.title}</h3>
                  <p className="text-ivory/70 text-sm mb-4">{c.schedule.desc}</p>
                  <Button className="bg-gold text-charcoal hover:bg-gold/90 font-semibold">
                    {c.schedule.button}
                  </Button>
                </CardContent>
              </Card>

              {/* Direct Contacts */}
              <Card className="border-2 border-gold/20">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-burgundy mb-6">{c.directContacts}</h3>
                  <div className="space-y-5">
                    <div>
                      <p className="font-semibold text-burgundy">Mondo Robert Sabwisa</p>
                      <p className="text-charcoal/60 text-sm">Chairman & CDO</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Mail size={14} className="text-gold" />
                        <a href="mailto:msabwisa@gmail.com" className="text-sm text-charcoal/80 hover:text-gold transition-colors">msabwisa@gmail.com</a>
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        <Phone size={14} className="text-gold" />
                        <span className="text-sm text-charcoal/80">+353 857 411 508</span>
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-burgundy">Xavier Stanzos</p>
                      <p className="text-charcoal/60 text-sm">CEO</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Mail size={14} className="text-gold" />
                        <a href="mailto:xs@dmx-katanga.com" className="text-sm text-charcoal/80 hover:text-gold transition-colors">xs@dmx-katanga.com</a>
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        <Phone size={14} className="text-gold" />
                        <span className="text-sm text-charcoal/80">+32 470 22 15 33</span>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-gold/20">
                      <p className="font-semibold text-burgundy">{c.generalInquiries}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Mail size={14} className="text-gold" />
                        <a href="mailto:contact@hazina-holding.com" className="text-sm text-charcoal/80 hover:text-gold transition-colors">contact@hazina-holding.com</a>
                      </div>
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