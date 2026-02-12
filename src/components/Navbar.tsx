"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#gallery", label: "Projects" },
  { href: "/contact", label: "Contact" },
  { href: "/quick-pay", label: "Quick Pay" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
      className="fixed top-0 left-0 right-0 z-50 py-3 px-4 md:py-4 md:px-8 lg:px-16"
    >
      <nav className="glass rounded-2xl px-4 py-2.5 md:px-6 md:py-3 flex items-center justify-between max-w-7xl mx-auto shadow-sm min-h-[52px] md:min-h-[56px]">
        <a href="#" className="flex items-center gap-1.5 md:gap-2 self-center">
          <span className="font-bold text-lg md:text-xl tracking-tight font-heading text-[#1A2E5A]">
            Netvision
          </span>
          <span className="font-semibold text-[#FF8C00] text-lg md:text-xl font-heading">
            Infotech
          </span>
        </a>

        {/* Desktop nav - vertically centered */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-[#1A2E5A]/80 hover:text-[#FF8C00] transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="flex items-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#FF8C00] text-white font-semibold text-sm hover:bg-[#E67D00] transition-all duration-200 shadow-sm btn-primary-orange"
            >
              Request Quote
            </a>
          </li>
        </ul>

        {/* Mobile hamburger - sleek */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2.5 rounded-xl text-[#1A2E5A] hover:bg-[#1A2E5A]/5 hover:text-[#FF8C00] transition-colors self-center"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} strokeWidth={2} /> : <Menu size={22} strokeWidth={2} />}
        </button>
      </nav>

      {/* Mobile menu - full-width dropdown */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="md:hidden mt-3 glass rounded-2xl p-4 mx-4 max-w-7xl mx-auto shadow-lg border border-[#1A2E5A]/5"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-base font-medium text-[#1A2E5A]/80 hover:text-[#FF8C00] transition-colors py-3 px-4 rounded-xl hover:bg-[#1A2E5A]/5"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2 pt-2 border-t border-[#1A2E5A]/10">
              <a
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center w-full px-5 py-3 rounded-xl bg-[#FF8C00] text-white font-semibold hover:bg-[#E67D00] transition-colors btn-primary-orange"
              >
                Request Quote
              </a>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
