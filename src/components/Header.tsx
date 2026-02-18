"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Accueil" },
    { href: "/produits", label: "Nos Prix" },
    { href: "/devis", label: "Devis" },
    { href: "/contact", label: "Commander" },
  ];

  return (
    <>
      {/* Top bar */}
      <div className="bg-dark text-white text-sm py-1.5 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span>Vente &amp; livraison de matériaux de construction aux Comores</span>
          <div className="flex items-center gap-4">
            <a href="tel:+33614443557" className="flex items-center gap-1 hover:text-accent transition-colors">
              <Phone size={14} /> France : 06 14 44 35 57
            </a>
            <Separator orientation="vertical" className="h-4 bg-white/20" />
            <a href="tel:+2693496065" className="flex items-center gap-1 hover:text-accent transition-colors">
              <Phone size={14} /> Comores : +269 349 60 65
            </a>
          </div>
        </div>
      </div>

      {/* Construction stripe */}
      <div className="construction-stripe" />

      {/* Main nav */}
      <header className="bg-white sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Image src="/assets/logo-icone.png" alt="Batipro & Co" width={24} height={24} />
            </div>
            <div>
              <span className="font-extrabold text-xl text-dark">Batipro</span>
              <span className="font-extrabold text-xl text-primary"> &amp; Co</span>
              <p className="text-[10px] text-muted-foreground -mt-1 leading-tight">Construire l&apos;avenir</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Button key={l.href} variant="ghost" size="sm" asChild>
                <Link href={l.href}>{l.label}</Link>
              </Button>
            ))}
            <Button variant="whatsapp" size="sm" asChild className="ml-2">
              <a href="https://wa.me/2693496065" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </Button>
          </nav>

          {/* Mobile hamburger */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t bg-white pb-4 animate-in slide-in-from-top-2 duration-200">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="block px-6 py-3 text-foreground font-semibold hover:bg-primary/10 hover:text-primary transition-colors"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="px-6 pt-3 flex flex-col gap-2">
              <Button variant="whatsapp" size="lg" asChild className="w-full">
                <a href="https://wa.me/2693496065" target="_blank" rel="noopener noreferrer">
                  Nous contacter sur WhatsApp
                </a>
              </Button>
              <a href="tel:+2693496065" className="text-center text-sm text-muted-foreground py-1">
                +269 349 60 65
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
