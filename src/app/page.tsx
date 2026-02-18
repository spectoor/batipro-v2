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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Batipro & Co",
  description:
    "Vente et livraison de matériaux de construction en Grande Comore. Ciment, fer, sable, graviers, agglos, bois.",
  url: "https://www.batiproandco.com",
  logo: "https://www.batiproandco.com/assets/logo-batipro.png",
  image: "https://www.batiproandco.com/assets/logo-batipro.png",
  telephone: "+269 349 60 65",
  email: "contact@batiproandco.com",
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
  areaServed: {
    "@type": "Place",
    name: "Grande Comore",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
