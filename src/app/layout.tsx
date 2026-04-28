import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const siteUrl = "https://www.batiproandco.com";
const siteName = "Batipro & Co";
const defaultDescription =
  "Vente et livraison de matériaux de construction en Grande Comore. Ciment, fer, sable, graviers, agglos, bois. Commandez depuis la France et l'Europe.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Batipro & Co — Matériaux de construction aux Comores",
    template: "%s | Batipro & Co",
  },
  description: defaultDescription,
  keywords: [
    "matériaux construction comores",
    "ciment comores",
    "batipro",
    "livraison matériaux comores",
    "diaspora comores",
    "sable comores",
    "graviers comores",
    "agglos comores",
    "fer à béton comores",
    "construction grande comore",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName,
    title: "Batipro & Co — Matériaux de construction aux Comores",
    description: defaultDescription,
    images: [
      {
        url: "/assets/logo-batipro.png",
        width: 800,
        height: 600,
        alt: "Batipro & Co — Matériaux de construction aux Comores",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Batipro & Co — Matériaux de construction aux Comores",
    description: defaultDescription,
    images: ["/assets/logo-batipro.png"],
  },
  icons: {
    icon: "/assets/logo-icone.png",
    apple: "/web-app-manifest-192x192.png",
  },
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Batipro & Co",
  url: siteUrl,
  logo: `${siteUrl}/assets/logo-batipro.png`,
  foundingDate: "2013-10-01",
  founder: { "@type": "Person", name: "Fahar Aboudou" },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+269-349-60-65",
      contactType: "customer service",
      areaServed: "KM",
      availableLanguage: ["French", "Arabic"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+33-614-44-35-57",
      contactType: "customer service",
      areaServed: "FR",
      availableLanguage: "French",
    },
  ],
  sameAs: [
    "https://www.facebook.com/batiproandco",
    "https://www.instagram.com/batiproandco",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <meta name="apple-mobile-web-app-title" content="Batipro" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-dark antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
