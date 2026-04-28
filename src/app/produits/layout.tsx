import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nos tarifs — Prix des matériaux de construction",
  description:
    "Consultez les prix actualisés de nos matériaux : ciment, fer à béton, sable, graviers, agglos, bois et contreplaqué. Livraison partout en Grande Comore.",
  alternates: { canonical: "/produits" },
  openGraph: {
    title: "Nos tarifs — Prix des matériaux de construction",
    description:
      "Consultez les prix actualisés de nos matériaux : ciment, fer à béton, sable, graviers, agglos, bois et contreplaqué. Livraison partout en Grande Comore.",
    url: "/produits",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.batiproandco.com" },
    { "@type": "ListItem", position: 2, name: "Nos tarifs", item: "https://www.batiproandco.com/produits" },
  ],
};

export default function ProduitsLayout({ children }: { children: React.ReactNode }) {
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
