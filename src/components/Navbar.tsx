"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { MagneticButton } from "./ui/MagneticButton";
import { useIsTouch } from "@/hooks/useIsTouch";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#gallery", label: "Projects" },
  { href: "/support", label: "Support" },
  { href: "/contact", label: "Contact" },
  { href: "/quick-pay", label: "Quick Pay" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const isTouch = useIsTouch();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
      className="fixed top-0 left-0 right-0 z-[90] py-3 px-4 md:py-4 md:px-8 lg:px-16"
    >
      <nav className="rounded-2xl px-4 py-2.5 md:px-6 md:py-3 flex items-center justify-between max-w-7xl mx-auto shadow-sm min-h-[52px] md:min-h-[56px] bg-white/80 backdrop-blur-md border border-[#1A2E5A]/8">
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
            <MagneticButton
              href="/contact"
              disabled={isTouch}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#FF8C00] text-white font-semibold text-sm hover:bg-[#E67D00] transition-all duration-200 shadow-sm btn-primary-orange"
            >
              Request Quote
            </MagneticButton>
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

      {/* Mobile menu - solid frosted background, z-100, body overflow locked via useEffect */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.4, 0.25, 1] }}
            className="md:hidden fixed inset-0 z-[100] bg-white backdrop-blur-xl pt-24 px-6 overscroll-none"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2.5 rounded-xl text-[#1A2E5A] hover:bg-[#1A2E5A]/5 hover:text-[#FF8C00] transition-colors"
              aria-label="Close menu"
            >
              <X size={24} strokeWidth={2} />
            </button>
            <ul className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block text-base font-medium text-[#1A2E5A] hover:text-[#FF8C00] transition-colors py-3 px-4 rounded-xl hover:bg-[#1A2E5A]/5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center w-full px-5 py-4 rounded-xl bg-[#FF8C00] text-white font-semibold hover:bg-[#E67D00] transition-colors btn-primary-orange"
                >
                  Request Quote
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
