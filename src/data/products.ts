export interface Product {
  designation: string;
  prixFC: number;
  prixEUR: number;
  unite?: string;
}

export interface RegionPrice {
  designation: string;
  prixFC: number;
  prixEUR: number;
}

export interface AggloRegionPrice {
  designation: string;
  agglo15FC: number;
  agglo15EUR: number;
  agglo20FC: number;
  agglo20EUR: number;
  agglo10FC: number;
  agglo10EUR: number;
}

export const grosOeuvres: Product[] = [
  { designation: "CIMENT LIVRAISON MORONI", prixFC: 82500, prixEUR: 169, unite: "tonne" },
  { designation: "CIMENT LIVRAISON ITSANDRA BAMBAO", prixFC: 85000, prixEUR: 174, unite: "tonne" },
  { designation: "CIMENT AUTRES RÉGIONS", prixFC: 87500, prixEUR: 179, unite: "tonne" },
  { designation: "FER 6", prixFC: 1100, prixEUR: 2.24, unite: "barre" },
  { designation: "FER 8", prixFC: 1500, prixEUR: 3.06, unite: "barre" },
  { designation: "FER 10", prixFC: 2100, prixEUR: 4.29, unite: "barre" },
  { designation: "FER 12", prixFC: 3250, prixEUR: 6.63, unite: "barre" },
  { designation: "CONTREPLAQUÉ DE 4", prixFC: 5250, prixEUR: 10.71, unite: "panneau" },
  { designation: "CONTREPLAQUÉ DE 6", prixFC: 7250, prixEUR: 14.80, unite: "panneau" },
  { designation: "CONTREPLAQUÉ DE 9", prixFC: 10750, prixEUR: 21.94, unite: "panneau" },
  { designation: "CONTREPLAQUÉ DE 12", prixFC: 14000, prixEUR: 28.57, unite: "panneau" },
  { designation: "CONTREPLAQUÉ BETTONEX 15", prixFC: 22500, prixEUR: 45.92, unite: "panneau" },
  { designation: "PLANCHES MADAGASCAR", prixFC: 5000, prixEUR: 10.20, unite: "pièce" },
  { designation: "CHEVRONS MADAGASCAR", prixFC: 6000, prixEUR: 12.24, unite: "pièce" },
  { designation: "LAMBOURGS", prixFC: 3500, prixEUR: 7.14, unite: "pièce" },
  { designation: "BROUETTE 4x4", prixFC: 35000, prixEUR: 71.43, unite: "pièce" },
  { designation: "BROUETTE SIMPLE", prixFC: 25000, prixEUR: 51.02, unite: "pièce" },
  { designation: "SCEAUX", prixFC: 2500, prixEUR: 5.10, unite: "pièce" },
  { designation: "PELLES", prixFC: 3500, prixEUR: 7.14, unite: "pièce" },
  { designation: "FIL DE FER", prixFC: 1500, prixEUR: 3.06, unite: "rouleau" },
  { designation: "POINTE 25", prixFC: 1750, prixEUR: 3.57, unite: "kg" },
  { designation: "POINTE 40", prixFC: 1250, prixEUR: 2.55, unite: "kg" },
  { designation: "POINTE 50", prixFC: 1250, prixEUR: 2.55, unite: "kg" },
  { designation: "POINTE 60", prixFC: 1250, prixEUR: 2.55, unite: "kg" },
  { designation: "POINTE 70", prixFC: 1250, prixEUR: 2.55, unite: "kg" },
  { designation: "POINTE 100", prixFC: 1250, prixEUR: 2.55, unite: "kg" },
  { designation: "POINTE ACIER", prixFC: 2000, prixEUR: 4.08, unite: "kg" },
];

export const sable8m3: RegionPrice[] = [
  { designation: "HAMANVOU (bibavou, milepvani, oussivo, hahaya, diboini)", prixFC: 170000, prixEUR: 350 },
  { designation: "VANABOINI, VOIDJOU", prixFC: 170000, prixEUR: 350 },
  { designation: "MORONI, ITSANDRA MDJINI", prixFC: 180000, prixEUR: 370 },
  { designation: "BAMBAO (Mvouni, VOUVOUNI)", prixFC: 185000, prixEUR: 380 },
  { designation: "DOMOIDJOU", prixFC: 180000, prixEUR: 370 },
  { designation: "NTASOUENI", prixFC: 180000, prixEUR: 370 },
  { designation: "BAMBAO (Mvouni, VOUVOUNI, sereheni, nrouani)", prixFC: 185000, prixEUR: 380 },
  { designation: "NTSUDJINI, DZAHADJOU, ZIPVANDANI, ISAMBAKOUNI, BAHANI", prixFC: 180000, prixEUR: 380 },
  { designation: "OICHILI", prixFC: 190000, prixEUR: 390 },
  { designation: "HAMAHAMET (hadjambou, mbeni, gnadowbweni, etc.)", prixFC: 200000, prixEUR: 410 },
  { designation: "MITSAMIOULI MDJINI, FACE, NDZAOUDZ", prixFC: 190000, prixEUR: 390 },
  { designation: "HAMBOU MITSOUDJÉ", prixFC: 200000, prixEUR: 410 },
  { designation: "OUELLAH / OUZIO", prixFC: 200000, prixEUR: 410 },
  { designation: "IVEMBENI MAOUENI", prixFC: 200000, prixEUR: 410 },
  { designation: "DEMBENI", prixFC: 210000, prixEUR: 430 },
  { designation: "FOUMBOUNI / MALÉ", prixFC: 210000, prixEUR: 430 },
];

export const graviers8m3: RegionPrice[] = [
  { designation: "HAMANVOU", prixFC: 165000, prixEUR: 340 },
  { designation: "VANABOINI, VOIDJOU", prixFC: 165000, prixEUR: 340 },
  { designation: "MORONI, ITSANDRA MDJINI", prixFC: 175000, prixEUR: 360 },
  { designation: "BAMBAO (Mvouni, VOUVOUNI)", prixFC: 200000, prixEUR: 370 },
  { designation: "DOMOIDJOU", prixFC: 175000, prixEUR: 360 },
  { designation: "NTASOUENI", prixFC: 175000, prixEUR: 360 },
  { designation: "BAMBAO (Mvouni, VOUVOUNI)", prixFC: 180000, prixEUR: 370 },
  { designation: "NTSUDJINI, DZAHADJOU, ZIPVANDANI", prixFC: 175000, prixEUR: 370 },
  { designation: "OICHILI", prixFC: 185000, prixEUR: 380 },
  { designation: "HAMAHAMET", prixFC: 195000, prixEUR: 400 },
  { designation: "MITSAMIOULI MDJINI, FACE, NDZAOUDZ", prixFC: 185000, prixEUR: 380 },
  { designation: "HAMBOU MITSOUDJÉ", prixFC: 195000, prixEUR: 400 },
  { designation: "OUELLAH / OUZIO", prixFC: 195000, prixEUR: 400 },
  { designation: "IVEMBENI MAOUENI", prixFC: 195000, prixEUR: 420 },
  { designation: "DEMBENI", prixFC: 205000, prixEUR: 420 },
  { designation: "FOUMBOUNI / MALÉ", prixFC: 205000, prixEUR: 420 },
];

export const agglosLivraisons: AggloRegionPrice[] = [
  { designation: "HAMANVOU", agglo15FC: 650, agglo15EUR: 1.33, agglo20FC: 850, agglo20EUR: 1.73, agglo10FC: 450, agglo10EUR: 0.92 },
  { designation: "VANABOINI, VOIDJOU", agglo15FC: 650, agglo15EUR: 1.33, agglo20FC: 850, agglo20EUR: 1.73, agglo10FC: 450, agglo10EUR: 0.92 },
  { designation: "MORONI, ITSANDRA MDJINI", agglo15FC: 650, agglo15EUR: 1.33, agglo20FC: 850, agglo20EUR: 1.73, agglo10FC: 450, agglo10EUR: 0.92 },
  { designation: "BAMBAO (Mvouni, VOUVOUNI)", agglo15FC: 650, agglo15EUR: 1.33, agglo20FC: 850, agglo20EUR: 1.73, agglo10FC: 450, agglo10EUR: 0.92 },
  { designation: "DOMOIDJOU", agglo15FC: 650, agglo15EUR: 1.33, agglo20FC: 850, agglo20EUR: 1.73, agglo10FC: 450, agglo10EUR: 0.92 },
  { designation: "NTASOUENI", agglo15FC: 650, agglo15EUR: 1.33, agglo20FC: 850, agglo20EUR: 1.73, agglo10FC: 450, agglo10EUR: 0.92 },
  { designation: "NTSUDJINI, DZAHADJOU, ZIPVANDANI", agglo15FC: 675, agglo15EUR: 1.38, agglo20FC: 875, agglo20EUR: 1.79, agglo10FC: 475, agglo10EUR: 0.97 },
  { designation: "OICHILI", agglo15FC: 700, agglo15EUR: 1.43, agglo20FC: 900, agglo20EUR: 1.84, agglo10FC: 500, agglo10EUR: 1.02 },
  { designation: "HAMAHAMET", agglo15FC: 750, agglo15EUR: 1.53, agglo20FC: 950, agglo20EUR: 1.94, agglo10FC: 550, agglo10EUR: 1.12 },
  { designation: "MITSAMIOULI MDJINI, FACE, NDZAOUDZ", agglo15FC: 700, agglo15EUR: 1.43, agglo20FC: 900, agglo20EUR: 1.84, agglo10FC: 500, agglo10EUR: 1.02 },
  { designation: "HAMBOU MITSOUDJÉ", agglo15FC: 650, agglo15EUR: 1.33, agglo20FC: 850, agglo20EUR: 1.73, agglo10FC: 450, agglo10EUR: 0.92 },
  { designation: "OUELLAH / OUZIO", agglo15FC: 750, agglo15EUR: 1.53, agglo20FC: 950, agglo20EUR: 1.94, agglo10FC: 550, agglo10EUR: 1.12 },
  { designation: "IVEMBENI MAOUENI", agglo15FC: 750, agglo15EUR: 1.53, agglo20FC: 950, agglo20EUR: 1.94, agglo10FC: 550, agglo10EUR: 1.12 },
  { designation: "DEMBENI", agglo15FC: 800, agglo15EUR: 1.63, agglo20FC: 1000, agglo20EUR: 2.04, agglo10FC: 600, agglo10EUR: 1.22 },
  { designation: "FOUMBOUNI / MALÉ", agglo15FC: 800, agglo15EUR: 1.63, agglo20FC: 1000, agglo20EUR: 2.04, agglo10FC: 600, agglo10EUR: 1.22 },
];

// All products available for quote configurator
export const allQuoteProducts = [
  { id: "ciment-moroni", name: "Ciment (livré Moroni)", prixEUR: 169, unite: "tonne", category: "Ciment" },
  { id: "ciment-itsandra", name: "Ciment (livré Itsandra Bambao)", prixEUR: 174, unite: "tonne", category: "Ciment" },
  { id: "ciment-autres", name: "Ciment (autres régions)", prixEUR: 179, unite: "tonne", category: "Ciment" },
  { id: "fer6", name: "Fer 6", prixEUR: 2.24, unite: "barre", category: "Fer" },
  { id: "fer8", name: "Fer 8", prixEUR: 3.06, unite: "barre", category: "Fer" },
  { id: "fer10", name: "Fer 10", prixEUR: 4.29, unite: "barre", category: "Fer" },
  { id: "fer12", name: "Fer 12", prixEUR: 6.63, unite: "barre", category: "Fer" },
  { id: "cp4", name: "Contreplaqué de 4", prixEUR: 10.71, unite: "panneau", category: "Bois" },
  { id: "cp6", name: "Contreplaqué de 6", prixEUR: 14.80, unite: "panneau", category: "Bois" },
  { id: "cp9", name: "Contreplaqué de 9", prixEUR: 21.94, unite: "panneau", category: "Bois" },
  { id: "cp12", name: "Contreplaqué de 12", prixEUR: 28.57, unite: "panneau", category: "Bois" },
  { id: "cp15", name: "Contreplaqué Bettonex 15", prixEUR: 45.92, unite: "panneau", category: "Bois" },
  { id: "planches", name: "Planches Madagascar", prixEUR: 10.20, unite: "pièce", category: "Bois" },
  { id: "chevrons", name: "Chevrons Madagascar", prixEUR: 12.24, unite: "pièce", category: "Bois" },
  { id: "lambourgs", name: "Lambourgs", prixEUR: 7.14, unite: "pièce", category: "Bois" },
  { id: "agglo10", name: "Agglos de 10", prixEUR: 0.92, unite: "pièce", category: "Agglos" },
  { id: "agglo15", name: "Agglos de 15", prixEUR: 1.33, unite: "pièce", category: "Agglos" },
  { id: "agglo20", name: "Agglos de 20", prixEUR: 1.73, unite: "pièce", category: "Agglos" },
  { id: "sable", name: "Sable (8m³)", prixEUR: 370, unite: "chargement 8m³", category: "Sables & Graviers" },
  { id: "graviers", name: "Graviers (8m³)", prixEUR: 360, unite: "chargement 8m³", category: "Sables & Graviers" },
  { id: "brouette4x4", name: "Brouette 4x4", prixEUR: 71.43, unite: "pièce", category: "Outillage" },
  { id: "brouette-simple", name: "Brouette simple", prixEUR: 51.02, unite: "pièce", category: "Outillage" },
  { id: "pelles", name: "Pelles", prixEUR: 7.14, unite: "pièce", category: "Outillage" },
  { id: "sceaux", name: "Sceaux", prixEUR: 5.10, unite: "pièce", category: "Outillage" },
  { id: "fil-fer", name: "Fil de fer", prixEUR: 3.06, unite: "rouleau", category: "Quincaillerie" },
  { id: "pointe25", name: "Pointe 25", prixEUR: 3.57, unite: "kg", category: "Quincaillerie" },
  { id: "pointe40", name: "Pointe 40", prixEUR: 2.55, unite: "kg", category: "Quincaillerie" },
  { id: "pointe50", name: "Pointe 50", prixEUR: 2.55, unite: "kg", category: "Quincaillerie" },
  { id: "pointe60", name: "Pointe 60", prixEUR: 2.55, unite: "kg", category: "Quincaillerie" },
  { id: "pointe70", name: "Pointe 70", prixEUR: 2.55, unite: "kg", category: "Quincaillerie" },
  { id: "pointe100", name: "Pointe 100", prixEUR: 2.55, unite: "kg", category: "Quincaillerie" },
  { id: "pointe-acier", name: "Pointe acier", prixEUR: 4.08, unite: "kg", category: "Quincaillerie" },
];

export const regions = [
  "HAMANVOU",
  "VANABOINI, VOIDJOU",
  "MORONI, ITSANDRA MDJINI",
  "BAMBAO (Mvouni, VOUVOUNI)",
  "DOMOIDJOU",
  "NTASOUENI",
  "NTSUDJINI, DZAHADJOU, ZIPVANDANI",
  "OICHILI",
  "HAMAHAMET",
  "MITSAMIOULI MDJINI, FACE, NDZAOUDZ",
  "HAMBOU MITSOUDJÉ",
  "OUELLAH / OUZIO",
  "IVEMBENI MAOUENI",
  "DEMBENI",
  "FOUMBOUNI / MALÉ",
];
