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

export interface QuoteProduct {
  id: string;
  name: string;
  prixEUR: number;
  unite: string;
  category: string;
}

export interface ProductData {
  grosOeuvres: Product[];
  sable8m3: RegionPrice[];
  graviers8m3: RegionPrice[];
  agglosLivraisons: AggloRegionPrice[];
  allQuoteProducts: QuoteProduct[];
  regions: string[];
}
