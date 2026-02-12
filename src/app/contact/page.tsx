"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { ContactMap } from "@/components/ContactMap";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F8F9FA]">
      <Navbar />

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
        className="pt-24 md:pt-28 pb-16 px-6 md:px-12 lg:px-20 xl:px-28"
      >
        <div className="max-w-7xl mx-auto mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass-subtle text-[#FF8C00] text-sm md:text-base font-medium mb-4 border border-[#FF8C00]/25">
            Contact Us
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#1A2E5A] mb-4">
            Partner with <span className="text-[#FF8C00]">Dubai&apos;s Elite</span>
          </h1>
          <p className="text-lg text-[#1A2E5A]/70 max-w-2xl leading-[1.625]">
            Ready to transform your IT and AV infrastructure? Get your free consultation today.
          </p>
        </div>

        {/* Form + Location - Form above on mobile */}
        <ContactForm />
      </motion.section>

      {/* Map - Full width below */}
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
        className="px-6 md:px-12 lg:px-20 xl:px-28 pb-24"
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-2xl font-bold text-[#1A2E5A] mb-6">
            Find Us
          </h2>
          <ContactMap />
        </div>
      </motion.section>

      <Footer />
    </main>
  );
}
