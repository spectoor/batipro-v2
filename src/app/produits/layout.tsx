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

export default function ProduitsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
