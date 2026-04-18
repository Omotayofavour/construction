
import Link from "next/link";
import { Hammer, Mail, MapPin, Phone, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-white p-2 rounded-lg text-primary">
                <Hammer className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold font-headline">ModernBuild</span>
            </Link>
            <p className="text-primary-foreground/80 leading-relaxed">
              Setting the standard in construction through innovation, sustainability, and exceptional craftsmanship.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-accent transition-colors"><Facebook className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Twitter className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Linkedin className="h-5 w-5" /></Link>
              <Link href="#" className="hover:text-accent transition-colors"><Instagram className="h-5 w-5" /></Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold font-headline mb-6">Quick Links</h3>
            <ul className="space-y-4 text-primary-foreground/80">
              <li><Link href="/projects" className="hover:text-accent transition-colors">Projects</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold font-headline mb-6">Services</h3>
            <ul className="space-y-4 text-primary-foreground/80">
              <li><Link href="/services/residential" className="hover:text-accent transition-colors">Residential Construction</Link></li>
              <li><Link href="/services/commercial" className="hover:text-accent transition-colors">Commercial Projects</Link></li>
              <li><Link href="/services/industrial" className="hover:text-accent transition-colors">Industrial Infrastructure</Link></li>
              <li><Link href="/services/renovation" className="hover:text-accent transition-colors">Renovation & Remodeling</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold font-headline mb-6">Contact Us</h3>
            <ul className="space-y-4 text-primary-foreground/80">
              <li className="flex gap-3"><MapPin className="h-5 w-5 text-accent shrink-0" /> 123 Building Way, Construction City, NY 10001</li>
              <li className="flex gap-3"><Phone className="h-5 w-5 text-accent shrink-0" /> +1 (555) 123-4567</li>
              <li className="flex gap-3"><Mail className="h-5 w-5 text-accent shrink-0" /> info@modernbuild.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-16 pt-8 text-center text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} ModernBuild Connect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
