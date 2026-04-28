"use client";
import Link from "next/link";
import {
  ChevronRight, FileText, Send, CreditCard, Truck,
  CheckCircle2, Phone, Copy, Check,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const steps = [
  {
    icon: <FileText size={28} />,
    number: "1",
    title: "Préparez votre devis",
    desc: "Utilisez notre configurateur en ligne pour sélectionner vos matériaux et quantités. Téléchargez le devis en PDF.",
    action: { label: "Aller au configurateur", href: "/devis" },
  },
  {
    icon: <Send size={28} />,
    number: "2",
    title: "Envoyez le devis sur WhatsApp",
    desc: "Transmettez votre devis PDF directement sur WhatsApp au +269 349 60 65 pour validation par notre équipe.",
    action: { label: "Ouvrir WhatsApp", href: "https://wa.me/2693496065", external: true },
  },
  {
    icon: <CreditCard size={28} />,
    number: "3",
    title: "Effectuez le paiement par virement",
    desc: "Une fois le devis validé, procédez au virement bancaire avec les coordonnées ci-dessous. Envoyez la preuve de virement sur WhatsApp.",
  },
  {
    icon: <Truck size={28} />,
    number: "4",
    title: "Livraison à votre adresse",
    desc: "Dès réception du paiement, nous préparons et livrons votre commande. 24h sur Moroni, 48h pour les autres régions.",
  },
];

const ribInfo = {
  titulaire: "Batipro&Co France Trade Consulting",
  banque: "Qonto (Olinda SAS)",
  iban: "FR76 1695 8000 0167 2682 6418 939",
  bic: "QNTOFRP1XXX",
  agence: "Paris, FRANCE",
};

export default function ContactPage() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <>
      {/* Header */}
      <section className="hero-gradient text-white py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <ChevronRight size={14} />
            <span className="text-white">Comment commander</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black mb-3">
            Comment commander ?
          </h1>
          <p className="text-white/80 max-w-xl">
            Commandez vos matériaux de construction en toute simplicité, depuis les Comores ou depuis la France.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-10 md:py-16">
        {/* Steps */}
        <div className="space-y-0">
          {steps.map((step, i) => (
            <div key={i} className="relative flex gap-4 md:gap-8 pb-8">
              {i < steps.length - 1 && (
                <div className="absolute left-6 md:left-8 top-16 bottom-0 w-0.5 bg-primary/20" />
              )}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-primary text-white rounded-2xl flex items-center justify-center text-xl font-black shadow-lg">
                  {step.number}
                </div>
              </div>
              <div className="flex-1 pb-6">
                <Card className="border-border shadow-sm">
                  <CardContent className="p-5 md:p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-primary">{step.icon}</div>
                      <h3 className="font-bold text-lg md:text-xl">{step.title}</h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                    {step.action && (
                      <div className="mt-4">
                        {step.action.external ? (
                          <Button variant="secondary" size="sm" asChild>
                            <a href={step.action.href} target="_blank" rel="noopener noreferrer">
                              {step.action.label} <ChevronRight size={16} />
                            </a>
                          </Button>
                        ) : (
                          <Button variant="secondary" size="sm" asChild>
                            <Link href={step.action.href}>
                              {step.action.label} <ChevronRight size={16} />
                            </Link>
                          </Button>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
          {/* Done */}
          <div className="flex gap-4 md:gap-8">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-green-500 text-white rounded-2xl flex items-center justify-center shadow-lg">
                <CheckCircle2 size={28} />
              </div>
            </div>
            <div className="flex-1">
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-5 md:p-6">
                  <h3 className="font-bold text-lg text-green-800">Commande livrée !</h3>
                  <p className="text-green-700 text-sm">Vos matériaux sont livrés directement sur votre chantier en Grande Comore.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* RIB Section */}
        <div className="mt-12 md:mt-16">
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-3">COORDONNÉES BANCAIRES</Badge>
            <h2 className="text-2xl md:text-3xl font-black">RIB pour le virement</h2>
          </div>

          <Card className="bg-dark text-white border-0 max-w-xl mx-auto">
            <CardContent className="p-6 md:p-8">
              <div className="space-y-4">
                {[
                  { label: "Titulaire", value: ribInfo.titulaire, key: "titulaire" },
                  { label: "Banque", value: ribInfo.banque, key: "banque" },
                  { label: "IBAN", value: ribInfo.iban, key: "iban" },
                  { label: "BIC / SWIFT", value: ribInfo.bic, key: "bic" },
                  { label: "Agence", value: ribInfo.agence, key: "agence" },
                ].map((field) => (
                  <div key={field.key} className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-gray-400 uppercase font-semibold">{field.label}</p>
                      <p className="font-mono text-sm md:text-base mt-0.5">{field.value}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="flex-shrink-0 mt-2 text-gray-400 hover:text-white hover:bg-white/10"
                      onClick={() => copyToClipboard(field.value, field.key)}
                    >
                      {copied === field.key ? (
                        <Check size={16} className="text-green-400" />
                      ) : (
                        <Copy size={16} />
                      )}
                    </Button>
                  </div>
                ))}
              </div>

              <Separator className="my-6 bg-white/10" />

              <p className="text-xs text-gray-400">
                Après le virement, envoyez la preuve de paiement sur WhatsApp pour accélérer le traitement de votre commande.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Contact CTA */}
        <Card className="mt-12 border-primary/20 bg-primary/5">
          <CardContent className="p-6 md:p-8 text-center">
            <h3 className="font-bold text-xl mb-3">Une question ?</h3>
            <p className="text-muted-foreground text-sm mb-6 max-w-md mx-auto">
              Notre équipe est disponible pour vous accompagner dans votre commande.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="whatsapp" size="lg" asChild>
                <a href="https://wa.me/2693496065" target="_blank" rel="noopener noreferrer">
                  <Send size={18} /> WhatsApp
                </a>
              </Button>
              <Button variant="dark" size="lg" asChild>
                <a href="tel:+2693496065">
                  <Phone size={18} /> +269 349 60 65
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="tel:+33614443557">
                  <Phone size={18} /> France : 06 14 44 35 57
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
