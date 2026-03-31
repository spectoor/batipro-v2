import type { Product, RegionPrice, AggloRegionPrice, QuoteProduct, ProductData } from "@/data/products";

const CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRXTMCnX1RsORuRqhKpQjrJgbrW0h1SoBLujPHLbKBR-JoJRgFFuLr3fDaCxXxuibNm9jPy4jHAENy9/pub?gid=395440520&single=true&output=csv";

// --- Helpers ---

function parseFrenchNumber(str: string): number {
  // "82 500" → 82500 | "169,00" → 169.00
  const cleaned = str.trim().replace(/\s/g, "").replace(",", ".");
  return parseFloat(cleaned) || 0;
}

function slugify(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const LOWERCASE_WORDS = new Set(["de", "du", "des", "le", "la", "les", "et", "ou"]);

function titleCase(str: string): string {
  return str
    .split(" ")
    .map((w, i) => {
      const lower = w.toLowerCase();
      if (i > 0 && LOWERCASE_WORDS.has(lower)) return lower;
      if (/^\d/.test(w)) return w;
      return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    })
    .join(" ");
}

function getUnite(designation: string): string {
  const d = designation.toUpperCase();
  if (d.startsWith("CIMENT")) return "tonne";
  if (d.startsWith("FER")) return "barre";
  if (d.includes("CONTREPLAQ")) return "panneau";
  if (d.startsWith("PLANCHES") || d.startsWith("CHEVRONS") || d.startsWith("LAMBOURGS")) return "pièce";
  if (d.startsWith("BROUETTE") || d.startsWith("SCEAUX") || d.startsWith("PELLES")) return "pièce";
  if (d.startsWith("FIL DE FER")) return "rouleau";
  if (d.startsWith("POINTE")) return "kg";
  if (d.startsWith("AGGLOS")) return "pièce";
  if (d.startsWith("SABLE") || d.startsWith("GRAVIERS")) return "chargement 8m³";
  return "pièce";
}

function getCategory(designation: string): string {
  const d = designation.toUpperCase();
  if (d.startsWith("CIMENT")) return "Ciment";
  if (d.startsWith("FER")) return "Fer";
  if (d.includes("CONTREPLAQ") || d.startsWith("PLANCHES") || d.startsWith("CHEVRONS") || d.startsWith("LAMBOURGS"))
    return "Bois";
  if (d.startsWith("AGGLOS")) return "Agglos";
  if (d.startsWith("SABLE") || d.startsWith("GRAVIERS")) return "Sables & Graviers";
  if (d.startsWith("BROUETTE") || d.startsWith("PELLES") || d.startsWith("SCEAUX")) return "Outillage";
  if (d.startsWith("FIL DE FER") || d.startsWith("POINTE")) return "Quincaillerie";
  return "Autre";
}

// --- CSV parser (handles quoted fields with commas) ---

function parseCSV(csvText: string): string[][] {
  const rows: string[][] = [];
  const lines = csvText.replace(/\r/g, "").split("\n");

  for (const line of lines) {
    if (!line.trim()) continue;
    const cells: string[] = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (inQuotes) {
        if (char === '"' && line[i + 1] === '"') {
          current += '"';
          i++;
        } else if (char === '"') {
          inQuotes = false;
        } else {
          current += char;
        }
      } else {
        if (char === '"') {
          inQuotes = true;
        } else if (char === ",") {
          cells.push(current.trim());
          current = "";
        } else {
          current += char;
        }
      }
    }
    cells.push(current.trim());
    rows.push(cells);
  }

  return rows;
}

// --- Main fetch ---

export async function fetchProducts(): Promise<ProductData> {
  const response = await fetch(CSV_URL, { next: { revalidate: 600 } });
  if (!response.ok) {
    throw new Error(`Failed to fetch CSV: ${response.status}`);
  }

  const csvText = await response.text();
  const rows = parseCSV(csvText);
  const dataRows = rows.slice(1); // skip header

  const grosOeuvres: Product[] = [];
  const sable8m3: RegionPrice[] = [];
  const graviers8m3: RegionPrice[] = [];
  const agglosMap = new Map<
    string,
    { agglo10FC: number; agglo10EUR: number; agglo15FC: number; agglo15EUR: number; agglo20FC: number; agglo20EUR: number }
  >();
  const allQuoteProducts: QuoteProduct[] = [];
  const regionSet = new Set<string>();

  for (const row of dataRows) {
    if (row.length < 4) continue;
    const [designation, region, prixFCStr, prixEURStr] = row;
    if (!designation) continue;

    const prixFC = parseFrenchNumber(prixFCStr);
    const prixEUR = parseFrenchNumber(prixEURStr);
    const dUpper = designation.toUpperCase();

    if (region === "TOUTES") {
      const isAgglo = dUpper.startsWith("AGGLOS");
      const isSable = dUpper.startsWith("SABLE");
      const isGravier = dUpper.startsWith("GRAVIERS");

      if (!isAgglo && !isSable && !isGravier) {
        // Gros oeuvres
        grosOeuvres.push({ designation, prixFC, prixEUR, unite: getUnite(designation) });
        allQuoteProducts.push({
          id: slugify(designation),
          name: titleCase(designation),
          prixEUR,
          unite: getUnite(designation),
          category: getCategory(designation),
        });
      } else if (isAgglo) {
        // Agglos prix départ → allQuoteProducts only
        const cleanName = designation.replace(/\s*\(.*\)/, "");
        allQuoteProducts.push({
          id: slugify(cleanName),
          name: titleCase(cleanName),
          prixEUR,
          unite: "pièce",
          category: "Agglos",
        });
      }
    } else if (dUpper.startsWith("SABLE 8M3")) {
      sable8m3.push({ designation: region, prixFC, prixEUR });
      regionSet.add(region);
    } else if (dUpper.startsWith("GRAVIERS 8M3")) {
      graviers8m3.push({ designation: region, prixFC, prixEUR });
      regionSet.add(region);
    } else if (dUpper.startsWith("AGGLOS DE")) {
      // Agglos with specific region → grouped by region
      const sizeMatch = dUpper.match(/AGGLOS DE (\d+)/);
      if (sizeMatch) {
        const size = sizeMatch[1];
        if (!agglosMap.has(region)) {
          agglosMap.set(region, {
            agglo10FC: 0, agglo10EUR: 0,
            agglo15FC: 0, agglo15EUR: 0,
            agglo20FC: 0, agglo20EUR: 0,
          });
        }
        const entry = agglosMap.get(region)!;
        if (size === "10") { entry.agglo10FC = prixFC; entry.agglo10EUR = prixEUR; }
        else if (size === "15") { entry.agglo15FC = prixFC; entry.agglo15EUR = prixEUR; }
        else if (size === "20") { entry.agglo20FC = prixFC; entry.agglo20EUR = prixEUR; }
      }
    }
  }

  // Add Sable & Graviers as single entries in allQuoteProducts (Moroni price as default)
  if (sable8m3.length > 0) {
    const moroni = sable8m3.find((s) => s.designation.includes("MORONI"));
    allQuoteProducts.push({
      id: "sable",
      name: "Sable (8m³)",
      prixEUR: moroni?.prixEUR || sable8m3[0].prixEUR,
      unite: "chargement 8m³",
      category: "Sables & Graviers",
    });
  }
  if (graviers8m3.length > 0) {
    const moroni = graviers8m3.find((g) => g.designation.includes("MORONI"));
    allQuoteProducts.push({
      id: "graviers",
      name: "Graviers (8m³)",
      prixEUR: moroni?.prixEUR || graviers8m3[0].prixEUR,
      unite: "chargement 8m³",
      category: "Sables & Graviers",
    });
  }

  // Convert agglos map to array
  const agglosLivraisons: AggloRegionPrice[] = [];
  for (const [region, prices] of agglosMap) {
    agglosLivraisons.push({ designation: region, ...prices });
  }

  // Regions from sable/graviers unique values
  const regions = Array.from(regionSet);

  return { grosOeuvres, sable8m3, graviers8m3, agglosLivraisons, allQuoteProducts, regions };
}
