"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, ArrowLeft } from "lucide-react";
import { PaymentSuccess } from "./ui/PaymentSuccess";

export function QuickPayForm() {
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (invoiceNumber.trim() && amount.trim()) {
      setShowPaymentForm(true);
    }
  };

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Mock payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsProcessing(false);
    setIsSuccess(true);
  };

  const handleReset = () => {
    setInvoiceNumber("");
    setAmount("");
    setShowPaymentForm(false);
    setIsSuccess(false);
  };

  return (
    <section className="relative min-h-screen pt-24 md:pt-28 pb-16 px-6 md:px-12 lg:px-20 bg-[#F8F9FA]">
      <div className="max-w-lg mx-auto">
        <Link
          href="/#pricing"
          className="inline-flex items-center gap-2 text-[#1A2E5A]/60 hover:text-[#FF8C00] transition-colors mb-8 text-sm md:text-base"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to pricing
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl border border-[#1A2E5A]/10 overflow-hidden bg-white/90 shadow-lg"
        >
          {/* Header */}
          <div className="p-6 md:p-8 border-b border-[#1A2E5A]/10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl glass flex items-center justify-center border border-[#FF8C00]/25">
                <CreditCard className="w-6 h-6 text-[#FF8C00]" />
              </div>
              <div>
                <h1 className="font-heading text-2xl md:text-3xl font-bold text-[#1A2E5A]">
                  Quick Pay
                </h1>
                <p className="text-sm text-[#1A2E5A]/60">
                  Secure instant payment portal
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <PaymentSuccess
                    message="Payment processed successfully!"
                    onClose={handleReset}
                  />
                </motion.div>
              ) : !showPaymentForm ? (
                <motion.form
                  key="lookup"
                  onSubmit={handleLookup}
                  className="space-y-6"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div>
                    <label className="block text-sm md:text-base font-medium text-[#1A2E5A]/80 mb-2">
                      Invoice Number
                    </label>
                    <input
                      type="text"
                      value={invoiceNumber}
                      onChange={(e) => setInvoiceNumber(e.target.value)}
                      placeholder="e.g. INV-2024-001234"
                      required
                      className="w-full px-4 py-3 rounded-xl glass-subtle border border-[#1A2E5A]/15 text-[#1A2E5A] placeholder:text-[#1A2E5A]/40 focus:outline-none focus:border-[#FF8C00]/50 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm md:text-base font-medium text-[#1A2E5A]/80 mb-2">
                      Amount (AED)
                    </label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      required
                      className="w-full px-4 py-3 rounded-xl glass-subtle border border-[#1A2E5A]/15 text-[#1A2E5A] placeholder:text-[#1A2E5A]/40 focus:outline-none focus:border-[#FF8C00]/50 transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#FF8C00] text-white font-semibold hover:bg-[#E67D00] transition-colors flex items-center justify-center gap-2 btn-primary-orange"
                  >
                    Continue to Payment
                  </button>
                </motion.form>
              ) : (
                <motion.form
                  key="pay"
                  onSubmit={handlePay}
                  className="space-y-6"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Invoice summary */}
                  <div className="rounded-xl glass-subtle p-4 border border-[#1A2E5A]/10 space-y-2">
                    <div className="flex justify-between text-sm md:text-base">
                      <span className="text-[#1A2E5A]/60">Invoice</span>
                      <span className="text-[#1A2E5A] font-medium">{invoiceNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#1A2E5A]/60">Amount</span>
                      <span className="font-heading text-xl md:text-2xl font-bold text-[#FF8C00]">
                        AED {parseFloat(amount || "0").toLocaleString("en-AE", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>

                  {/* Card form */}
                  <div className="space-y-4">
                    <label className="block text-sm md:text-base font-medium text-[#1A2E5A]/80">
                      Card details
                    </label>
                    <input
                      type="text"
                      placeholder="4242 4242 4242 4242"
                      className="w-full px-4 py-3 rounded-xl glass-subtle border border-[#1A2E5A]/15 text-[#1A2E5A] placeholder:text-[#1A2E5A]/40 focus:outline-none focus:border-[#FF8C00]/50 transition-colors"
                    />
                    <div className="flex gap-3">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="flex-1 px-4 py-3 rounded-xl glass-subtle border border-[#1A2E5A]/15 text-[#1A2E5A] placeholder:text-[#1A2E5A]/40 focus:outline-none focus:border-[#FF8C00]/50 transition-colors"
                      />
                      <input
                        type="text"
                        placeholder="CVC"
                        className="flex-1 px-4 py-3 rounded-xl glass-subtle border border-[#1A2E5A]/15 text-[#1A2E5A] placeholder:text-[#1A2E5A]/40 focus:outline-none focus:border-[#FF8C00]/50 transition-colors"
                      />
                    </div>
                    <p className="text-xs text-[#1A2E5A]/40">
                      Demo mode — use test card 4242 4242 4242 4242
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setShowPaymentForm(false)}
                      disabled={isProcessing}
                      className="flex-1 py-4 rounded-xl glass border border-[#1A2E5A]/15 text-[#1A2E5A] font-medium hover:border-[#FF8C00]/40 transition-colors disabled:opacity-50"
                    >
                      Back
                    </button>
                    <motion.button
                      type="submit"
                      disabled={isProcessing}
                      className="flex-1 py-4 rounded-xl bg-[#FF8C00] text-white font-semibold hover:bg-[#E67D00] transition-colors disabled:cursor-not-allowed flex items-center justify-center min-h-[52px]"
                    >
                      <AnimatePresence mode="wait">
                        {isProcessing ? (
                          <motion.span
                            key="spinner"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.2 }}
                            className="flex items-center justify-center"
                          >
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full"
                            />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="text"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="whitespace-nowrap"
                          >
                            Pay AED {parseFloat(amount || "0").toLocaleString("en-AE", { minimumFractionDigits: 2 })}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <p className="mt-6 text-center text-sm text-[#1A2E5A]/40">
          Secured by Stripe. Your payment information is encrypted and never stored.
        </p>
      </div>
    </section>
  );
}
