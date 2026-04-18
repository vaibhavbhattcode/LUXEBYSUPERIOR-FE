import { Link } from "wouter";
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from "lucide-react";
import { getSiteContent } from "@/lib/store";
import { useStorage } from "@/hooks/useStorage";

export function Footer() {
  const content = useStorage(getSiteContent);

  return (
    <footer className="bg-[#050505] border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-serif text-primary tracking-widest uppercase mb-6">
              LUXEBYSUPERIOR
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Exquisite diamonds and fine jewelry, crafted with precision and passion in Surat, India.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-foreground font-medium tracking-widest uppercase mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/natural-diamonds" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Natural Diamonds
                </Link>
              </li>
              <li>
                <Link href="/lab-grown-diamonds" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Lab-Grown Diamonds
                </Link>
              </li>
              <li>
                <Link href="/jewelry" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Fine Jewelry
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-medium tracking-widest uppercase mb-6">Support</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/request-inquiry" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Request Inquiry
                </Link>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-medium tracking-widest uppercase mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground text-sm">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span>{content.contactAddress || 'Surat, Gujarat, India'}<br />The Diamond Capital</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Mail size={18} className="text-primary shrink-0" />
                <a
                  href={`mailto:${content.contactEmail}`}
                  className="hover:text-primary transition-colors"
                >
                  {content.contactEmail}
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground text-sm">
                <Phone size={18} className="text-primary shrink-0" />
                <a
                  href={`https://wa.me/${(content.contactWhatsApp || '').replace(/\D/g, '')}`}
                  className="hover:text-primary transition-colors"
                >
                  {content.contactPhone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">
            © 2025 LUXEBYSUPERIOR. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a
              href="/admin.html"
              className="hover:text-primary transition-colors opacity-40 hover:opacity-100"
            >
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
