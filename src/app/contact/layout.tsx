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

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
