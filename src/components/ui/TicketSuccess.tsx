"use client";

import { motion } from "framer-motion";
import { Send, Check } from "lucide-react";

interface TicketSuccessProps {
  ticketId?: string;
}

export function TicketSuccess({ ticketId }: TicketSuccessProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="relative flex flex-col items-center justify-center py-12"
    >
      {/* Paper plane flies in from left, morphs into check */}
      <div className="relative h-24 w-24 flex items-center justify-center">
        {/* Flying paper plane - enters from left, lands center */}
        <motion.div
          initial={{ x: -120, y: 40, opacity: 0, rotate: -45 }}
          animate={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.25, 0.4, 0.25, 1],
          }}
          className="absolute"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.3, delay: 0.6 }}
          >
            <Send className="w-12 h-12 text-[#FF8C00]" strokeWidth={2} />
          </motion.div>
        </motion.div>

        {/* Check mark overlays plane after landing */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            delay: 0.9,
          }}
          className="absolute w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center border-2 border-emerald-500/50"
        >
          <Check className="w-8 h-8 text-emerald-600" strokeWidth={2.5} />
        </motion.div>
      </div>

      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="font-heading text-2xl font-bold text-[#1A2E5A] mt-6 mb-2"
      >
        Ticket Submitted!
      </motion.h3>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="text-[#1A2E5A]/70 text-base leading-[1.625]"
      >
        {ticketId ? (
          <>
            Your ticket <span className="font-semibold text-[#FF8C00]">{ticketId}</span> has been
            created. Our team will respond shortly.
          </>
        ) : (
          "Our support team will get back to you within 24 hours."
        )}
      </motion.p>
    </motion.div>
  );
}
