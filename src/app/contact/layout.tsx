import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Comment commander — Processus de commande",
  description:
    "Découvrez comment commander vos matériaux de construction depuis la France ou les Comores. Devis en ligne, paiement par virement, livraison sur chantier.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Comment commander — Processus de commande",
    description:
      "Découvrez comment commander vos matériaux de construction depuis la France ou les Comores. Devis en ligne, paiement par virement, livraison sur chantier.",
    url: "/contact",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.batiproandco.com" },
    { "@type": "ListItem", position: 2, name: "Comment commander", item: "https://www.batiproandco.com/contact" },
  ],
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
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
