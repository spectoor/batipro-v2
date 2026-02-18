import { Phone, Mail, MapPin, Facebook, Instagram, HardHat } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="construction-stripe" />
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <HardHat className="text-white" size={24} />
              </div>
              <div>
                <span className="font-extrabold text-xl">Batipro</span>
                <span className="font-extrabold text-xl text-primary"> &amp; Co</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Spécialiste de la vente et livraison de matériaux de construction aux Comores depuis 2013.
              Fabrication de briques et parpaings. Commandez depuis la France et l&apos;Europe.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-accent">Contact</h3>
            <div className="space-y-3 text-sm text-gray-300">
              <a href="tel:+2693496065" className="flex items-center gap-2.5 hover:text-primary transition-colors">
                <Phone size={16} className="text-primary flex-shrink-0" /> Comores : +269 349 60 65
              </a>
              <a href="tel:+2694822043" className="flex items-center gap-2.5 hover:text-primary transition-colors">
                <Phone size={16} className="text-primary flex-shrink-0" /> Comores : +269 482 20 43
              </a>
              <a href="tel:+33614443557" className="flex items-center gap-2.5 hover:text-primary transition-colors">
                <Phone size={16} className="text-primary flex-shrink-0" /> France : 06 14 44 35 57
              </a>
              <a href="mailto:contact@batiproandco.com" className="flex items-center gap-2.5 hover:text-primary transition-colors">
                <Mail size={16} className="text-primary flex-shrink-0" /> contact@batiproandco.com
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin size={16} className="text-primary flex-shrink-0" />
                <span>En face Ligue Arabe, Moroni, Grande Comore</span>
              </div>
            </div>
          </div>

          {/* Social & Hours */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-accent">Suivez-nous</h3>
            <div className="flex gap-3 mb-6">
              {[
                { href: "https://www.facebook.com/batiproandco", icon: <Facebook size={20} />, hoverBg: "hover:bg-[#1877F2]" },
                { href: "https://www.instagram.com/batiproandco", icon: <Instagram size={20} />, hoverBg: "hover:bg-gradient-to-br hover:from-[#f09433] hover:to-[#bc1888]" },
                {
                  href: "https://wa.me/2693496065",
                  icon: (
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  ),
                  hoverBg: "hover:bg-[#25D366]",
                },
              ].map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center ${social.hoverBg} transition-all duration-200`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <h4 className="font-semibold text-sm mb-2 text-gray-300">Horaires</h4>
            <p className="text-sm text-gray-400">Lun - Sam : 7h30 - 17h30</p>
            <p className="text-sm text-gray-400">Dimanche : Fermé</p>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />

        <p className="text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Batipro &amp; Co — Tous droits réservés — Gérant : Fahar Aboudou
        </p>
      </div>
    </footer>
  );
}
