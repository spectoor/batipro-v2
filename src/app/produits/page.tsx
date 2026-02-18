"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import type { ProductData } from "@/data/products";
import { Search, ChevronRight, Package, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { formatFC, formatEUR } from "@/lib/utils";

export default function ProduitsPage() {
  const [search, setSearch] = useState("");
  const [currency, setCurrency] = useState<"FC" | "EUR">("EUR");
  const [data, setData] = useState<ProductData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((d: ProductData) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const grosOeuvres = data?.grosOeuvres ?? [];
  const sable8m3 = data?.sable8m3 ?? [];
  const graviers8m3 = data?.graviers8m3 ?? [];
  const agglosLivraisons = data?.agglosLivraisons ?? [];

  const filter = (text: string) => text.toLowerCase().includes(search.toLowerCase());
  const price = (fc: number, eur: number) => currency === "EUR" ? formatEUR(eur) : formatFC(fc);

  return (
    <>
      {/* Page header */}
      <section className="hero-gradient text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <ChevronRight size={14} />
            <span className="text-white">Nos Prix</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black mb-3 flex items-center gap-3">
            <Package size={36} />
            Nos tarifs
          </h1>
          <p className="text-white/80 max-w-xl">
            Consultez l&apos;ensemble de nos prix TTC. Livraison incluse pour le sable, graviers et agglos selon votre région.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 size={32} className="animate-spin text-primary" />
            <p className="text-muted-foreground text-sm">Chargement des tarifs...</p>
          </div>
        ) : (
          <>
            {/* Controls */}
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Rechercher un produit ou une région..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex bg-muted rounded-xl p-1 self-start">
                <Button
                  variant={currency === "EUR" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setCurrency("EUR")}
                  className="rounded-lg"
                >
                  Euro (€)
                </Button>
                <Button
                  variant={currency === "FC" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setCurrency("FC")}
                  className="rounded-lg"
                >
                  Franc Comorien (FC)
                </Button>
              </div>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="gros-oeuvres">
              <TabsList className="mb-6">
                <TabsTrigger value="gros-oeuvres">
                  <span className="hidden sm:inline">Gros Œuvres</span>
                  <span className="sm:hidden">Gros Œuvres</span>
                </TabsTrigger>
                <TabsTrigger value="sable">
                  <span className="hidden sm:inline">Sable (8m³)</span>
                  <span className="sm:hidden">Sable</span>
                </TabsTrigger>
                <TabsTrigger value="graviers">
                  <span className="hidden sm:inline">Graviers (8m³)</span>
                  <span className="sm:hidden">Graviers</span>
                </TabsTrigger>
                <TabsTrigger value="agglos">
                  <span className="hidden sm:inline">Agglos + Livraison</span>
                  <span className="sm:hidden">Agglos</span>
                </TabsTrigger>
              </TabsList>

              {/* GROS ŒUVRES */}
              <TabsContent value="gros-oeuvres">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Désignation</TableHead>
                      <TableHead className="text-right">Prix unitaire</TableHead>
                      <TableHead className="text-center hidden sm:table-cell">Unité</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {grosOeuvres.filter((p) => filter(p.designation)).map((p, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium">{p.designation}</TableCell>
                        <TableCell className="text-right font-semibold text-primary">
                          {price(p.prixFC, p.prixEUR)}
                        </TableCell>
                        <TableCell className="text-center text-muted-foreground hidden sm:table-cell">{p.unite}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              {/* SABLE */}
              <TabsContent value="sable">
                <Badge variant="accent" className="mb-4">Prix pour un chargement de 8m³ livré selon la région</Badge>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Région de livraison</TableHead>
                      <TableHead className="text-right">Prix livré</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sable8m3.filter((p) => filter(p.designation)).map((p, i) => (
                      <TableRow key={i}>
                        <TableCell>{p.designation}</TableCell>
                        <TableCell className="text-right font-semibold text-primary">
                          {price(p.prixFC, p.prixEUR)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              {/* GRAVIERS */}
              <TabsContent value="graviers">
                <Badge variant="accent" className="mb-4">Prix pour un chargement de 8m³ livré selon la région</Badge>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Région de livraison</TableHead>
                      <TableHead className="text-right">Prix livré</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {graviers8m3.filter((p) => filter(p.designation)).map((p, i) => (
                      <TableRow key={i}>
                        <TableCell>{p.designation}</TableCell>
                        <TableCell className="text-right font-semibold text-primary">
                          {price(p.prixFC, p.prixEUR)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>

              {/* AGGLOS */}
              <TabsContent value="agglos">
                <Badge variant="accent" className="mb-4">Prix unitaire par agglo, livraison incluse</Badge>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Région</TableHead>
                      <TableHead className="text-right">Agglo 10</TableHead>
                      <TableHead className="text-right">Agglo 15</TableHead>
                      <TableHead className="text-right">Agglo 20</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {agglosLivraisons.filter((p) => filter(p.designation)).map((p, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium">{p.designation}</TableCell>
                        <TableCell className="text-right text-primary font-semibold">
                          {price(p.agglo10FC, p.agglo10EUR)}
                        </TableCell>
                        <TableCell className="text-right text-primary font-semibold">
                          {price(p.agglo15FC, p.agglo15EUR)}
                        </TableCell>
                        <TableCell className="text-right text-primary font-semibold">
                          {price(p.agglo20FC, p.agglo20EUR)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>

            {/* CTA */}
            <Card className="mt-10 border-primary/20 bg-primary/5">
              <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
                <div className="flex-1">
                  <h3 className="font-bold text-xl mb-2">Besoin d&apos;un devis personnalisé ?</h3>
                  <p className="text-muted-foreground text-sm">
                    Sélectionnez vos produits et quantités dans notre configurateur pour obtenir une estimation instantanée.
                  </p>
                </div>
                <Button size="lg" asChild>
                  <Link href="/devis">Faire un devis</Link>
                </Button>
              </CardContent>
            </Card>
          </>
        )}
      </section>
    </>
  );
}
