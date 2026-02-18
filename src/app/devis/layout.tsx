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

export default function DevisLayout({ children }: { children: React.ReactNode }) {
  return children;
}
