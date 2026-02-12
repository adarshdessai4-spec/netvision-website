"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface PaymentSuccessProps {
  message?: string;
  onClose?: () => void;
}

export function PaymentSuccess({ message = "Payment successful!", onClose }: PaymentSuccessProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
      className="flex flex-col items-center justify-center py-8"
    >
      {/* Glowing ring */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative"
      >
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.5, 0.2, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 w-24 h-24 rounded-full bg-emerald-500/30 blur-xl"
        />
        <motion.div
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute inset-0 w-24 h-24 rounded-full border-2 border-emerald-500/50"
        />
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
          className="relative w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/40"
        >
          <motion.div
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Check className="w-12 h-12 text-emerald-600" strokeWidth={2.5} />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-base md:text-lg font-semibold text-emerald-600"
      >
        {message}
      </motion.p>

      {onClose && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          onClick={onClose}
          className="mt-4 px-6 py-2 rounded-full glass text-[#1A2E5A] text-sm font-medium hover:border-emerald-500/30 transition-colors border border-[#1A2E5A]/10"
        >
          Done
        </motion.button>
      )}
    </motion.div>
  );
}
