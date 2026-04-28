import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Configurateur de devis — Estimez votre commande",
  description:
    "Créez votre devis en ligne gratuitement. Sélectionnez vos matériaux, choisissez votre région de livraison et téléchargez le devis en PDF.",
  alternates: { canonical: "/devis" },
  openGraph: {
    title: "Configurateur de devis — Estimez votre commande",
    description:
      "Créez votre devis en ligne gratuitement. Sélectionnez vos matériaux, choisissez votre région de livraison et téléchargez le devis en PDF.",
    url: "/devis",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.batiproandco.com" },
    { "@type": "ListItem", position: 2, name: "Devis en ligne", item: "https://www.batiproandco.com/devis" },
  ],
};

export default function DevisLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
