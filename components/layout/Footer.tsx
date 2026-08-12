import React from 'react';
import Link from 'next/link';
import {
  Flame,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Instagram,
  Facebook,
  Youtube,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-24 md:pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Background subtle radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-brand-orange/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-orange to-brand-red flex items-center justify-center text-white shadow-md">
                <Flame className="w-6 h-6 fill-current" />
              </div>
              <div>
                <span className="font-heading font-black text-2xl tracking-tight text-white">
                  Urban Tadka
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-brand-orange/20 text-brand-orange ml-2 px-1.5 py-0.5 rounded">
                  Kitchen
                </span>
              </div>
            </Link>

            <p className="text-sm text-brand-gray-400 max-w-sm leading-relaxed">
              Freshly Made. Delivered With Love. A modern cloud kitchen crafting artisanal Indian curries, authentic dum biryanis, and street-style delicacies with 100% fresh ingredients.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-xs bg-white/5 border border-white/10 text-emerald-400 px-3 py-1 rounded-full flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>100% Hygienic FSSAI Kitchen</span>
              </span>
              <span className="text-xs bg-white/5 border border-white/10 text-amber-400 px-3 py-1 rounded-full flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5" />
                <span>30–45 Mins Superfast Delivery</span>
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-brand-orange hover:text-white flex items-center justify-center text-white/70 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-brand-orange hover:text-white flex items-center justify-center text-white/70 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-brand-orange hover:text-white flex items-center justify-center text-white/70 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919829012345"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-emerald-600 hover:text-white flex items-center justify-center text-white/70 transition-colors"
                aria-label="WhatsApp Support"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white/90">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-brand-gray-400">
              <li>
                <Link href="/" className="hover:text-brand-orange transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-brand-orange transition-colors">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link href="/menu/biryani" className="hover:text-brand-orange transition-colors">
                  Dum Biryanis
                </Link>
              </li>
              <li>
                <Link href="/menu/north-indian" className="hover:text-brand-orange transition-colors">
                  North Indian Curries
                </Link>
              </li>
              <li>
                <Link href="/menu/combos" className="hover:text-brand-orange transition-colors">
                  Thalis & Combos
                </Link>
              </li>
              <li>
                <Link href="/offers" className="hover:text-brand-orange transition-colors">
                  Today's Deals
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Company */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white/90">
              Support & Legal
            </h4>
            <ul className="space-y-2 text-sm text-brand-gray-400">
              <li>
                <Link href="/about" className="hover:text-brand-orange transition-colors">
                  Our Story & Chefs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-orange transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-brand-orange transition-colors">
                  Help & FAQs
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-brand-orange transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-brand-orange transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-brand-orange transition-colors">
                  Cancellation & Refund
                </Link>
              </li>
              <li>
                <Link href="/delivery-policy" className="hover:text-brand-orange transition-colors">
                  Delivery Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Kitchen Hours */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-white/90">
              Kitchen Hub
            </h4>
            <ul className="space-y-3 text-sm text-brand-gray-400">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>Plot 42, Queens Road, Vaishali Nagar, Jaipur 302021</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-brand-orange shrink-0" />
                <span>+91 98290 12345</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-brand-orange shrink-0" />
                <span>orders@urbantadka.com</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Open Daily: 11:00 AM – 11:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Delivery Areas Chip Row */}
        <div className="py-6 border-b border-white/10 text-xs text-brand-gray-400 flex flex-wrap items-center gap-2">
          <span className="font-bold text-white uppercase">Delivering In:</span>
          {[
            'Vaishali Nagar',
            'Mansarovar',
            'C-Scheme',
            'Malviya Nagar',
            'Raja Park',
            'Civil Lines',
            'Jagatpura',
            'Tonk Road',
            'Gopalpura',
            'Shyam Nagar',
          ].map((loc) => (
            <span
              key={loc}
              className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-md text-brand-gray-300"
            >
              {loc}
            </span>
          ))}
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-gray-500 space-y-2 sm:space-y-0">
          <p>© 2026 Urban Tadka Kitchen. All Rights Reserved.</p>
          <div className="flex items-center space-x-4">
            <Link href="/admin" className="text-white/40 hover:text-white transition-colors">
              Kitchen Admin Portal
            </Link>
            <span>•</span>
            <span className="text-emerald-400 font-medium">FSSAI Lic No: 12224999000123</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
