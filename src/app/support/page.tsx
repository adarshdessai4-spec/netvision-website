"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SupportForm } from "@/components/SupportForm";
import { TicketDashboard } from "@/components/TicketDashboard";
import type { Ticket } from "@/types/ticket";

export default function SupportPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTickets = async () => {
    try {
      const res = await fetch("/api/tickets");
      const data = await res.json();
      if (res.ok) setTickets(data.tickets || []);
    } catch {
      setTickets([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleTicketSubmitted = (ticket: Ticket) => {
    setTickets((prev) => [ticket, ...prev]);
  };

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
            Client Support
          </span>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#1A2E5A] mb-4">
            Support <span className="text-[#FF8C00]">Portal</span>
          </h1>
          <p className="text-lg text-[#1A2E5A]/70 max-w-2xl leading-[1.625]">
            Submit a ticket or track your existing support requests. Our team is committed to
            resolving your issues promptly.
          </p>
        </div>

        {/* 2-column layout: Form left, Dashboard right */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#1A2E5A]">
              New Ticket
            </h2>
            <SupportForm onTicketSubmitted={handleTicketSubmitted} />
          </div>

          <div className="space-y-2">
            <h2 className="font-heading text-xl font-bold text-[#1A2E5A]">
              My Tickets
            </h2>
            {loading ? (
              <div className="glass rounded-2xl border border-[#1A2E5A]/10 p-12 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 border-2 border-[#FF8C00]/30 border-t-[#FF8C00] rounded-full"
                />
              </div>
            ) : (
              <TicketDashboard tickets={tickets} />
            )}
          </div>
        </div>
      </motion.section>

      <Footer />
    </main>
  );
}
