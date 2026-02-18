"use client";
import { useState, useMemo, useCallback, useEffect } from "react";
import Link from "next/link";
import type { QuoteProduct, ProductData } from "@/data/products";
import {
  ChevronRight, Plus, Minus, Trash2, FileDown, Send,
  Calculator, ShoppingCart, Loader2, AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatEUR } from "@/lib/utils";

interface QuoteLine {
  productId: string;
  quantity: number;
}

export default function DevisPage() {
  const [data, setData] = useState<ProductData | null>(null);
  const [loading, setLoading] = useState(true);
  const [lines, setLines] = useState<QuoteLine[]>([]);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientRegion, setClientRegion] = useState("");
  const [filterCat, setFilterCat] = useState<string>("all");
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((d: ProductData) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const allQuoteProducts = data?.allQuoteProducts ?? [];
  const regions = data?.regions ?? [];

  const canConfigure = clientName.trim() !== "" && clientRegion !== "";

  // Warn before leaving if cart has items (reload / close tab)
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (lines.length > 0) {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [lines.length]);

  // Warn on browser back button
  useEffect(() => {
    if (lines.length === 0) return;
    window.history.pushState({ devis: true }, "");
    const onPopState = () => {
      if (window.confirm("Vous avez un devis en cours. Voulez-vous vraiment quitter cette page ?")) {
        window.history.back();
      } else {
        window.history.pushState({ devis: true }, "");
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [lines.length > 0]); // eslint-disable-line react-hooks/exhaustive-deps

  // Warn on client-side link clicks (Next.js <Link>)
  useEffect(() => {
    if (lines.length === 0) return;
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor || !anchor.href) return;
      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      if (!window.confirm("Vous avez un devis en cours. Voulez-vous vraiment quitter cette page ?")) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [lines.length > 0]); // eslint-disable-line react-hooks/exhaustive-deps

  // Derive region-specific prices
  const regionProducts = useMemo(() => {
    if (!clientRegion || !data) return allQuoteProducts;
    return allQuoteProducts.map((p) => {
      if (p.id === "sable") {
        const entry = data.sable8m3.find((s) => s.designation === clientRegion);
        if (entry) return { ...p, prixEUR: entry.prixEUR };
      }
      if (p.id === "graviers") {
        const entry = data.graviers8m3.find((g) => g.designation === clientRegion);
        if (entry) return { ...p, prixEUR: entry.prixEUR };
      }
      if (p.id === "agglos-de-10") {
        const entry = data.agglosLivraisons.find((a) => a.designation === clientRegion);
        if (entry) return { ...p, prixEUR: entry.agglo10EUR };
      }
      if (p.id === "agglos-de-15") {
        const entry = data.agglosLivraisons.find((a) => a.designation === clientRegion);
        if (entry) return { ...p, prixEUR: entry.agglo15EUR };
      }
      if (p.id === "agglos-de-20") {
        const entry = data.agglosLivraisons.find((a) => a.designation === clientRegion);
        if (entry) return { ...p, prixEUR: entry.agglo20EUR };
      }
      return p;
    });
  }, [allQuoteProducts, clientRegion, data]);

  const categories = useMemo(() => [...new Set(regionProducts.map((p) => p.category))], [regionProducts]);

  const addProduct = useCallback((productId: string) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.productId === productId);
      if (existing) {
        return prev.map((l) => (l.productId === productId ? { ...l, quantity: l.quantity + 1 } : l));
      }
      return [...prev, { productId, quantity: 1 }];
    });
  }, []);

  const updateQty = useCallback((productId: string, qty: number) => {
    if (qty <= 0) {
      setLines((prev) => prev.filter((l) => l.productId !== productId));
    } else {
      setLines((prev) => prev.map((l) => (l.productId === productId ? { ...l, quantity: qty } : l)));
    }
  }, []);

  const removeLine = useCallback((productId: string) => {
    setLines((prev) => prev.filter((l) => l.productId !== productId));
  }, []);

  const total = useMemo(() => {
    return lines.reduce((sum, l) => {
      const product = regionProducts.find((p) => p.id === l.productId);
      return sum + (product ? product.prixEUR * l.quantity : 0);
    }, 0);
  }, [lines, regionProducts]);

  const lineCount = lines.reduce((s, l) => s + l.quantity, 0);

  const filteredProducts =
    filterCat === "all" ? regionProducts : regionProducts.filter((p) => p.category === filterCat);

  const getQty = (id: string) => lines.find((l) => l.productId === id)?.quantity || 0;

  async function generatePDF() {
    const { jsPDF } = await import("jspdf");
    const autoTable = (await import("jspdf-autotable")).default;
    const doc = new jsPDF();
    const now = new Date();
    const dateStr = now.toLocaleDateString("fr-FR");
    const ref = `DEV-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}`;

    doc.setFillColor(255, 95, 0);
    doc.rect(0, 0, 210, 35, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("BATIPRO & CO", 15, 18);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Vente & livraison de matériaux de construction", 15, 26);

    doc.setTextColor(100, 100, 100);
    doc.setFontSize(8);
    doc.text("En face Ligue Arabe, Moroni, Grande Comore", 15, 42);
    doc.text("Tel: +269 349 60 65 | France: 06 14 44 35 57", 15, 47);
    doc.text("Email: contact@batiproandco.com", 15, 52);

    doc.setFillColor(245, 245, 245);
    doc.rect(120, 38, 75, 22, "F");
    doc.setTextColor(50, 50, 50);
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text(`Devis N° ${ref}`, 125, 45);
    doc.setFont("helvetica", "normal");
    doc.text(`Date: ${dateStr}`, 125, 51);
    doc.text("Validité: 10 jours", 125, 57);

    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(255, 95, 0);
    doc.text("CLIENT", 15, 65);
    doc.setTextColor(50, 50, 50);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(clientName || "Non renseigné", 15, 72);
    doc.text(clientPhone || "", 15, 78);
    doc.text(clientRegion || "", 15, 84);

    const tableData = lines.map((l) => {
      const p = regionProducts.find((pr) => pr.id === l.productId)!;
      return [p.name, p.unite, l.quantity.toString(), formatEUR(p.prixEUR), formatEUR(p.prixEUR * l.quantity)];
    });

    autoTable(doc, {
      startY: 92,
      head: [["Désignation", "Unité", "Qté", "Prix unit.", "Total"]],
      body: tableData,
      headStyles: { fillColor: [255, 95, 0], textColor: 255, fontStyle: "bold", fontSize: 9 },
      bodyStyles: { fontSize: 9 },
      alternateRowStyles: { fillColor: [255, 248, 240] },
      columnStyles: {
        0: { cellWidth: 70 },
        2: { halign: "center" },
        3: { halign: "right" },
        4: { halign: "right", fontStyle: "bold" },
      },
      margin: { left: 15, right: 15 },
    });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const finalY = (doc as any).lastAutoTable?.finalY || 180;

    doc.setFillColor(255, 95, 0);
    doc.rect(120, finalY + 5, 75, 12, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(`TOTAL : ${formatEUR(total)}`, 125, finalY + 13);

    doc.setTextColor(100, 100, 100);
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    const footY = finalY + 28;
    doc.text("Ce devis est indicatif. Les prix incluent la TVA.", 15, footY);
    doc.text("Pour confirmer votre commande, envoyez ce devis sur WhatsApp au +269 349 60 65", 15, footY + 5);
    doc.text("puis effectuez le paiement par virement bancaire.", 15, footY + 10);

    doc.setFillColor(255, 212, 0);
    doc.rect(0, 287, 210, 10, "F");
    doc.setFillColor(26, 26, 26);
    for (let i = 0; i < 210; i += 20) {
      doc.rect(i + 10, 287, 10, 10, "F");
    }

    doc.save(`Devis-BatiproCo-${ref}.pdf`);
  }

  function sendWhatsApp() {
    let msg = `*DEVIS BATIPRO & CO*\n\n`;
    msg += `Client: ${clientName || "Non renseigné"}\n`;
    msg += `Tél: ${clientPhone || "Non renseigné"}\n`;
    msg += `Région: ${clientRegion || "Non renseignée"}\n\n`;
    msg += `*Détail du devis:*\n`;
    lines.forEach((l) => {
      const p = regionProducts.find((pr) => pr.id === l.productId)!;
      msg += `- ${p.name} x${l.quantity} = ${formatEUR(p.prixEUR * l.quantity)}\n`;
    });
    msg += `\n*TOTAL: ${formatEUR(total)}*`;
    window.open(`https://wa.me/2693496065?text=${encodeURIComponent(msg)}`, "_blank");
  }

  return (
    <>
      {/* Header */}
      <section className="hero-gradient text-white py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <ChevronRight size={14} />
            <span className="text-white">Configurateur de devis</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black mb-3 flex items-center gap-3">
            <Calculator size={36} />
            Configurateur de devis
          </h1>
          <p className="text-white/80 max-w-xl">
            Sélectionnez vos produits, ajustez les quantités et téléchargez votre devis en PDF.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-6 md:py-10">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 size={32} className="animate-spin text-primary" />
            <p className="text-muted-foreground text-sm">Chargement des produits...</p>
          </div>
        ) : (
          <>
            {/* Client info */}
            <Card className="mb-6 border-0 bg-muted shadow-none">
              <CardContent className="p-4 md:p-6">
                <h2 className="font-bold text-lg mb-4">Vos informations</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Votre nom <span className="text-red-500">*</span>
                    </label>
                    <Input placeholder="Votre nom" value={clientName} onChange={(e) => setClientName(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Votre téléphone</label>
                    <Input type="tel" placeholder="Votre téléphone" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Région de livraison <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={clientRegion}
                      onChange={(e) => setClientRegion(e.target.value)}
                      className="flex h-10 w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary"
                    >
                      <option value="">Sélectionnez une région</option>
                      {regions.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {!canConfigure ? (
              <div className="flex items-center gap-3 bg-orange-50 border border-orange-200 rounded-xl p-4 text-orange-800">
                <AlertCircle size={20} className="shrink-0" />
                <p className="text-sm">Veuillez renseigner votre <strong>nom</strong> et votre <strong>région de livraison</strong> pour accéder au configurateur de devis.</p>
              </div>
            ) : (
            <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Product selector */}
              <div className="lg:col-span-2">
                {/* Category filter */}
                <div className="flex overflow-x-auto gap-2 mb-4 pb-1">
                  <Badge
                    variant={filterCat === "all" ? "default" : "outline"}
                    className="cursor-pointer whitespace-nowrap"
                    onClick={() => setFilterCat("all")}
                  >
                    Tous
                  </Badge>
                  {categories.map((c) => (
                    <Badge
                      key={c}
                      variant={filterCat === c ? "default" : "outline"}
                      className="cursor-pointer whitespace-nowrap"
                      onClick={() => setFilterCat(c)}
                    >
                      {c}
                    </Badge>
                  ))}
                </div>

                {/* Product grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredProducts.map((p) => {
                    const qty = getQty(p.id);
                    return (
                      <Card
                        key={p.id}
                        className={`product-card ${qty > 0 ? "border-primary bg-primary/5 shadow-md" : "border-border"}`}
                      >
                        <CardContent className="p-4">
                          <span className="text-[10px] font-semibold text-muted-foreground uppercase">{p.category}</span>
                          <h3 className="font-bold text-sm mt-0.5">{p.name}</h3>
                          <p className="text-primary font-bold text-lg mt-1">
                            {formatEUR(p.prixEUR)}
                            <span className="text-xs text-muted-foreground font-normal"> / {p.unite}</span>
                          </p>
                          <div className="mt-3">
                            {qty === 0 ? (
                              <Button size="sm" className="w-full" onClick={() => addProduct(p.id)}>
                                <Plus size={16} /> Ajouter
                              </Button>
                            ) : (
                              <div className="flex items-center gap-2">
                                <Button variant="ghost" size="icon" className="h-9 w-9 bg-muted" onClick={() => updateQty(p.id, qty - 1)}>
                                  <Minus size={16} />
                                </Button>
                                <Input
                                  type="number"
                                  min={0}
                                  value={qty}
                                  onChange={(e) => updateQty(p.id, parseInt(e.target.value) || 0)}
                                  className="text-center font-bold h-9"
                                />
                                <Button size="icon" className="h-9 w-9" onClick={() => updateQty(p.id, qty + 1)}>
                                  <Plus size={16} />
                                </Button>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* Cart — desktop */}
              <div className="hidden lg:block">
                <div className="sticky top-20">
                  <CartSummary
                    lines={lines}
                    total={total}
                    products={regionProducts}
                    onRemove={removeLine}
                    onUpdateQty={updateQty}
                    onDownloadPDF={generatePDF}
                    onSendWhatsApp={sendWhatsApp}
                  />
                </div>
              </div>
            </div>

            {/* Mobile floating cart */}
            {lines.length > 0 && (
              <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-2xl p-4 z-50">
                {!showCart ? (
                  <Button size="lg" className="w-full" onClick={() => setShowCart(true)}>
                    <ShoppingCart size={20} />
                    Voir mon devis ({lineCount} article{lineCount > 1 ? "s" : ""}) — {formatEUR(total)}
                  </Button>
                ) : (
                  <div>
                    <button onClick={() => setShowCart(false)} className="text-sm text-muted-foreground mb-3 underline">
                      Fermer
                    </button>
                    <CartSummary
                      lines={lines}
                      total={total}
                      products={regionProducts}
                      onRemove={removeLine}
                      onUpdateQty={updateQty}
                      onDownloadPDF={generatePDF}
                      onSendWhatsApp={sendWhatsApp}
                    />
                  </div>
                )}
              </div>
            )}

            {lines.length > 0 && <div className="lg:hidden h-24" />}
            </>
            )}
          </>
        )}
      </section>
    </>
  );
}

function CartSummary({
  lines, total, products, onRemove, onUpdateQty, onDownloadPDF, onSendWhatsApp,
}: {
  lines: QuoteLine[];
  total: number;
  products: QuoteProduct[];
  onRemove: (id: string) => void;
  onUpdateQty: (id: string, qty: number) => void;
  onDownloadPDF: () => void;
  onSendWhatsApp: () => void;
}) {
  if (lines.length === 0) {
    return (
      <Card className="border-0 bg-muted shadow-none">
        <CardContent className="p-6 text-center">
          <ShoppingCart size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-muted-foreground text-sm">Votre devis est vide. Ajoutez des produits.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 bg-muted shadow-none">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg">
          <ShoppingCart size={20} className="text-primary" /> Récapitulatif
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="space-y-2 max-h-64 overflow-y-auto mb-4">
          {lines.map((l) => {
            const p = products.find((pr) => pr.id === l.productId)!;
            return (
              <div key={l.productId} className="flex items-center gap-2 bg-white rounded-xl p-2.5 border border-border">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{formatEUR(p.prixEUR)} / {p.unite}</p>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onUpdateQty(l.productId, l.quantity - 1)}>
                    <Minus size={12} />
                  </Button>
                  <span className="w-8 text-center text-sm font-bold">{l.quantity}</span>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onUpdateQty(l.productId, l.quantity + 1)}>
                    <Plus size={12} />
                  </Button>
                </div>
                <p className="text-sm font-bold text-primary w-16 text-right">{formatEUR(p.prixEUR * l.quantity)}</p>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => onRemove(l.productId)}>
                  <Trash2 size={14} />
                </Button>
              </div>
            );
          })}
        </div>

        <Separator className="mb-3 bg-primary" />

        <div className="flex justify-between items-center mb-4">
          <span className="font-bold text-lg">Total</span>
          <span className="font-black text-2xl text-primary">{formatEUR(total)}</span>
        </div>

        <div className="space-y-2">
          <Button size="lg" className="w-full" onClick={onDownloadPDF}>
            <FileDown size={18} /> Télécharger le devis PDF
          </Button>
          <Button variant="whatsapp" size="lg" className="w-full" onClick={onSendWhatsApp}>
            <Send size={18} /> Envoyer sur WhatsApp
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mt-3 text-center">
          Les prix sont indicatifs TTC. Devis valable 30 jours.
        </p>
      </CardContent>
    </Card>
  );
}
