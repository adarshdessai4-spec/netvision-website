"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Shield } from "lucide-react";

const siteMapLinks = [
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#gallery", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer id="contact" className="bg-[#1A2E5A] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 xl:px-28 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="#" className="inline-flex items-center gap-2 mb-4">
              <span className="font-bold text-xl tracking-tight font-heading">
                Netvision
              </span>
              <span className="font-semibold text-[#FF8C00] text-xl font-heading">
                Infotech
              </span>
            </Link>
            <p className="text-white/70 text-sm leading-[1.625] max-w-xs">
              Visionary IT & AV solutions for Dubai&apos;s elite. Enterprise-grade technology that defines excellence.
            </p>
          </div>

          {/* Site Map */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-white/90 mb-4">
              Site Map
            </h4>
            <ul className="space-y-3">
              {siteMapLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-[#FF8C00] transition-colors text-sm leading-[1.625]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Dubai Office */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-white/90 mb-4">
              Dubai Office
            </h4>
            <address className="not-italic space-y-3 text-sm text-white/70 leading-[1.625]">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#FF8C00] shrink-0 mt-0.5" />
                <span>Business Bay, Dubai, UAE</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#FF8C00] shrink-0" />
                <a href="tel:+971501234567" className="hover:text-[#FF8C00] transition-colors">
                  +971 50 123 4567
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FF8C00] shrink-0" />
                <a href="mailto:info@netvisioninfotech.ae" className="hover:text-[#FF8C00] transition-colors">
                  info@netvisioninfotech.ae
                </a>
              </p>
            </address>
          </div>

          {/* Quick Pay + Secure Badge */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-white/90 mb-4">
              Payments
            </h4>
            <div className="space-y-4">
              <Link
                href="/quick-pay"
                className="inline-flex items-center gap-2 text-[#FF8C00] hover:text-[#FF8C00]/80 font-medium transition-colors"
              >
                Quick Pay Portal →
              </Link>
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-medium text-white/80">Secure Payment</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Netvision Infotech. All rights reserved.
          </p>
          <p className="text-xs text-white/50">
            Dubai, United Arab Emirates
          </p>
        </div>
      </div>
    </footer>
  );
}
