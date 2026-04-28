import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import {
  Truck,
  Package,
  Globe,
  Shield,
  Clock,
  Phone,
  ChevronRight,
  Star,
  Hammer,
  Boxes,
  HardHat,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Separator } from "@/components/ui/separator";

const services = [
  {
    icon: <Package size={32} />,
    title: "Matériaux de construction",
    desc: "Ciment, fer à béton, bois, contreplaqué, agglos, sable, graviers... Tout le gros œuvre pour votre chantier.",
  },
  {
    icon: <Hammer size={32} />,
    title: "Fabrication de briques & parpaings",
    desc: "Production locale d'agglos de 10, 15 et 20 cm. Qualité garantie et prix compétitifs.",
  },
  {
    icon: <Truck size={32} />,
    title: "Livraison toute la Grande Comore",
    desc: "24h sur Moroni et alentours, 48h pour les autres régions. Une logistique fiable à votre service.",
  },
  {
    icon: <Globe size={32} />,
    title: "Commande depuis la diaspora",
    desc: "Payez depuis la France ou l'Europe, nous livrons aux Comores. Service dédié à la diaspora.",
  },
];

const stats = [
  { value: "2013", label: "Année de création" },
  { value: "24h", label: "Livraison Moroni" },
  { value: "15+", label: "Régions desservies" },
  { value: "100%", label: "Grande Comore couverte" },
];

const engagements = [
  { icon: <Shield size={22} />, title: "Qualité garantie", desc: "Matériaux sélectionnés et produits aux normes" },
  { icon: <Clock size={22} />, title: "Livraison rapide", desc: "24h Moroni, 48h autres régions de Grande Comore" },
  { icon: <Boxes size={22} />, title: "Large gamme", desc: "Tout le nécessaire pour le gros œuvre et la finition" },
  { icon: <Globe size={22} />, title: "Service diaspora", desc: "Commandez et payez depuis la France / Europe" },
  { icon: <HardHat size={22} />, title: "Expertise locale", desc: "Plus de 10 ans d'expérience sur le marché comorien" },
];

const faqItems = [
  {
    question: "Comment commander des matériaux de construction aux Comores depuis la France ?",
    answer:
      "Batipro & Co propose un service dédié à la diaspora comorienne. Vous pouvez commander en ligne ou par WhatsApp, payer par virement bancaire depuis la France ou l'Europe, et vos matériaux seront livrés directement sur votre chantier en Grande Comore.",
  },
  {
    question: "Quels matériaux de construction vendez-vous aux Comores ?",
    answer:
      "Batipro & Co vend une gamme complète de matériaux de gros œuvre : ciment, fer à béton, sable, graviers, agglos (parpaings de 10, 15 et 20 cm), bois, contreplaqué et outillage. L'entreprise fabrique également ses propres briques et parpaings.",
  },
  {
    question: "Quel est le délai de livraison aux Comores ?",
    answer:
      "La livraison est assurée en 24h pour Moroni et les alentours, et en 48h pour les autres régions de Grande Comore. Batipro & Co couvre plus de 15 régions sur l'île.",
  },
  {
    question: "Peut-on payer en euros pour une livraison aux Comores ?",
    answer:
      "Oui, Batipro & Co accepte le paiement par virement bancaire en euros depuis la France ou tout autre pays européen. Les prix sont affichés en euros (EUR) et en francs comoriens (FC) sur le site.",
  },
  {
    question: "Où est situé Batipro & Co ?",
    answer:
      "Batipro & Co est situé en face de la Ligue Arabe à Moroni, Grande Comore, Comores. L'entreprise est joignable au +269 349 60 65 (Comores) ou au 06 14 44 35 57 (France).",
  },
  {
    question: "Comment obtenir un devis pour des matériaux de construction aux Comores ?",
    answer:
      "Vous pouvez obtenir un devis gratuit directement sur le site batiproandco.com grâce au configurateur de devis en ligne. Sélectionnez vos matériaux, choisissez votre région de livraison et téléchargez le devis en PDF ou envoyez-le par WhatsApp.",
  },
  {
    question: "Batipro & Co livre-t-il dans toute la Grande Comore ?",
    answer:
      "Oui, Batipro & Co assure la livraison dans toute la Grande Comore, couvrant plus de 15 régions. Les tarifs de livraison varient selon la région et sont affichés directement sur la page des tarifs.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Batipro & Co",
  description:
    "Vente et livraison de matériaux de construction en Grande Comore. Ciment, fer, sable, graviers, agglos, bois. Service dédié à la diaspora comorienne en France et en Europe.",
  url: "https://www.batiproandco.com",
  logo: "https://www.batiproandco.com/assets/logo-batipro.png",
  image: "https://www.batiproandco.com/assets/logo-batipro.png",
  telephone: "+269 349 60 65",
  email: "contact@batiproandco.com",
  foundingDate: "2013-10-01",
  founder: {
    "@type": "Person",
    name: "Fahar Aboudou",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "En face Ligue Arabe",
    addressLocality: "Moroni",
    addressRegion: "Grande Comore",
    addressCountry: "KM",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -11.7172,
    longitude: 43.2473,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "07:00",
    closes: "18:00",
  },
  priceRange: "€€",
  currenciesAccepted: "EUR, KMF",
  paymentAccepted: "Virement bancaire",
  areaServed: [
    { "@type": "Place", name: "Grande Comore" },
    { "@type": "Place", name: "Moroni" },
    { "@type": "Country", name: "Comoros" },
  ],
  sameAs: [
    "https://www.facebook.com/batiproandco",
    "https://www.instagram.com/batiproandco",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Matériaux de construction aux Comores",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Ciment",
          description: "Ciment en sac pour la construction aux Comores",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Fer à béton",
          description: "Barres de fer à béton pour structures en béton armé",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Sable",
          description: "Sable de construction livré en Grande Comore",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Graviers",
          description: "Graviers pour béton et fondations",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Agglos / Parpaings",
          description: "Parpaings de 10, 15 et 20 cm fabriqués localement",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: "Bois et contreplaqué",
          description: "Bois de construction et contreplaqué",
        },
      },
    ],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* ========== HERO ========== */}
      <section className="hero-gradient text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="max-w-7xl mx-auto px-4 py-16 md:py-28 relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="max-w-2xl flex-1">
            <Badge variant="accent" className="mb-6 gap-1.5 px-4 py-1.5 text-sm">
              <Star size={16} /> Depuis 2013 aux Comores
            </Badge>
            <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
              Vos matériaux de construction
              <span className="block text-accent-light">livrés aux Comores</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed max-w-xl">
              Batipro &amp; Co, votre partenaire de confiance pour tous vos projets de construction en Grande Comore.
              Commandez depuis la France ou sur place.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="xl" className="bg-white text-primary hover:bg-gray-100 shadow-lg" asChild>
                <Link href="/devis">Faire un devis gratuit</Link>
              </Button>
              <Button size="xl" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
                <Link href="/produits">Voir nos prix</Link>
              </Button>
            </div>
          </div>

          {/* Logo with fade-in */}
          <div className="hidden md:flex items-center justify-center flex-1 animate-fade-in">
            <div className="border border-white/20 rounded-2xl p-6 backdrop-blur-sm">
              <Image
                src="/assets/logo-batipro.png"
                alt="Batipro & Co"
                width={400}
                height={400}
                className="drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========== STATS BAR ========== */}
      <section className="bg-dark text-white py-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl md:text-4xl font-black text-primary">
                <AnimatedCounter value={s.value} />
              </p>
              <p className="text-sm text-gray-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========== SERVICES ========== */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">NOS SERVICES</Badge>
            <h2 className="text-3xl md:text-4xl font-black text-foreground">
              Tout pour votre chantier
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <Card key={s.title} className="product-card border-0 shadow-sm hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4">
                    {s.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ========== ABOUT ========== */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">QUI SOMMES-NOUS</Badge>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Une PME dynamique au service de la construction
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Créée le <strong className="text-foreground">1er octobre 2013</strong> par{" "}
                  <strong className="text-foreground">Fahar Aboudou</strong>, Batipro &amp; Co est une jeune société
                  dynamique spécialisée dans la vente et la livraison de matériaux de construction aux Comores.
                </p>
                <p>
                  Nous proposons une gamme complète de produits gros œuvre : ciment, fer à béton, sable, graviers, bois,
                  contreplaqué, agglos et outillage. Notre unité de fabrication produit des briques et parpaings de qualité.
                </p>
                <p>
                  Grâce à notre service dédié à la <strong className="text-foreground">diaspora comorienne</strong>, il est
                  désormais possible de commander et payer depuis la France ou l&apos;Europe, et d&apos;être livré directement
                  aux Comores.
                </p>
              </div>

              <div className="mt-8">
                <Button size="lg" asChild>
                  <Link href="/contact">
                    Comment commander <ChevronRight size={18} />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Engagements */}
            <Card className="border-0 bg-muted shadow-none">
              <CardContent className="p-8">
                <h3 className="font-bold text-xl mb-6 text-foreground">Nos engagements</h3>
                <div className="space-y-5">
                  {engagements.map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ========== CTA DEVIS ========== */}
      <section className="hero-gradient text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">
            Prêt à démarrer votre projet ?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Utilisez notre configurateur de devis en ligne pour estimer le coût de vos matériaux, puis envoyez-le directement sur WhatsApp.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="xl" className="bg-white text-primary hover:bg-gray-100 shadow-lg" asChild>
              <Link href="/devis">Configurer mon devis</Link>
            </Button>
            <Button size="xl" variant="whatsapp" className="shadow-lg" asChild>
              <a href="https://wa.me/2693496065" target="_blank" rel="noopener noreferrer">
                <Phone size={18} /> Nous contacter
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* ========== SOCIAL FEED SECTION ========== */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <Badge variant="secondary" className="mb-4">ACTUALITÉS</Badge>
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-2">
              Suivez-nous sur les réseaux
            </h2>
            <p className="text-muted-foreground">Retrouvez nos dernières actualités, promotions et arrivages</p>
          </div>

          <div className="flex justify-center">
            <div
              className="powr-social-feed w-full"
              id="37bec4f5_1771416180"
            />
            <Script
              src="https://www.powr.io/powr.js?platform=hostinger"
              strategy="lazyOnload"
            />
          </div>
        </div>
      </section>

      {/* ========== FAQ ========== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">FAQ</Badge>
            <h2 className="text-3xl md:text-4xl font-black text-foreground">
              Questions fréquentes
            </h2>
            <p className="text-muted-foreground mt-3">
              Tout ce que vous devez savoir pour commander vos matériaux aux Comores
            </p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group border border-border rounded-xl overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-4 font-semibold text-foreground cursor-pointer select-none list-none hover:bg-muted transition-colors">
                  <span>{item.question}</span>
                  <ChevronRight
                    size={18}
                    className="flex-shrink-0 text-primary transition-transform group-open:rotate-90"
                  />
                </summary>
                <div className="px-6 pb-5 pt-1 text-muted-foreground leading-relaxed text-sm">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CONTACT RAPIDE ========== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <Card className="bg-dark text-white border-0 overflow-hidden">
            <CardContent className="p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-black mb-4">
                  Besoin d&apos;un renseignement ?
                </h2>
                <p className="text-gray-400 mb-6">
                  Nos équipes sont disponibles par téléphone, email ou WhatsApp pour répondre à toutes vos questions.
                </p>
                <div className="space-y-3">
                  <a href="tel:+2693496065" className="flex items-center gap-3 text-white hover:text-primary transition-colors">
                    <Phone size={18} className="text-primary" /> +269 349 60 65 (Comores)
                  </a>
                  <a href="tel:+33614443557" className="flex items-center gap-3 text-white hover:text-primary transition-colors">
                    <Phone size={18} className="text-primary" /> 06 14 44 35 57 (France)
                  </a>
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <Button variant="whatsapp" size="xl" asChild className="w-full">
                  <a href="https://wa.me/2693496065" target="_blank" rel="noopener noreferrer">
                    Écrire sur WhatsApp
                  </a>
                </Button>
                <Button size="xl" asChild className="w-full">
                  <a href="mailto:contact@batiproandco.com">
                    Envoyer un email
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
