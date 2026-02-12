"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { Shield, Zap, CreditCard, Check } from "lucide-react";
import { ScrollReveal } from "./ui/ScrollReveal";
import { TextReveal } from "./ui/TextReveal";
import { PaymentSuccess } from "./ui/PaymentSuccess";

const plans = [
  {
    id: "silver",
    name: "Silver",
    icon: Shield,
    price: 249,
    period: "month",
    description: "Essential maintenance for small to medium businesses.",
    features: [
      "Quarterly system health checks",
      "Email support (24h response)",
      "Up to 10 devices",
      "Software updates",
    ],
    popular: false,
  },
  {
    id: "gold",
    name: "Gold",
    icon: Zap,
    price: 499,
    period: "month",
    description: "Comprehensive coverage for growing enterprises.",
    features: [
      "Monthly on-site visits",
      "Priority phone support (4h response)",
      "Up to 50 devices",
      "Proactive monitoring",
      "Annual security audit",
    ],
    popular: true,
  },
  {
    id: "platinum",
    name: "Platinum",
    icon: CreditCard,
    price: 999,
    period: "month",
    description: "Premium care for mission-critical infrastructure.",
    features: [
      "24/7 dedicated support",
      "Same-day emergency response",
      "Unlimited devices",
      "Custom SLA",
      "Quarterly strategy reviews",
      "Dedicated account manager",
    ],
    popular: false,
  },
];

export function AMCPricing() {
  const [checkoutPlan, setCheckoutPlan] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubscribe = async (planId: string) => {
    setCheckoutPlan(planId);
    setIsProcessing(true);

    // Mock Stripe checkout simulation
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsProcessing(false);
    setIsSuccess(true);
  };

  const handleCloseCheckout = () => {
    setCheckoutPlan(null);
    setIsSuccess(false);
  };

  return (
    <section id="pricing" className="relative py-24 md:py-28 lg:py-32 px-6 md:px-12 lg:px-20 xl:px-28 bg-[#F8F9FA]">
      <ScrollReveal>
        <div className="max-w-7xl mx-auto mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass-subtle text-[#FF8C00] text-sm md:text-base font-medium mb-4 border border-[#FF8C00]/25">
            AMC Plans
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-[#1A2E5A] mb-4">
            <TextReveal trigger="onView">Annual Maintenance </TextReveal>
            <span className="text-[#FF8C00]">
              <TextReveal trigger="onView">Contracts</TextReveal>
            </span>
          </h2>
          <p className="text-base md:text-lg text-[#1A2E5A]/70 max-w-2xl leading-[1.625]">
            Choose the right level of support for your business. All plans include our commitment to uptime and excellence.
          </p>
        </div>
      </ScrollReveal>

      {/* Checkout overlay */}
      {checkoutPlan && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={handleCloseCheckout}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="glass rounded-2xl border border-[#1A2E5A]/10 max-w-md w-full p-6 md:p-8 shadow-2xl bg-white/90"
          >
            {isSuccess ? (
              <PaymentSuccess
                message="Subscription activated! Welcome to the plan."
                onClose={handleCloseCheckout}
              />
            ) : (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl glass flex items-center justify-center border border-[#FF8C00]/25">
                    <Shield className="w-6 h-6 text-[#FF8C00]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg md:text-xl font-bold text-[#1A2E5A]">
                      {plans.find((p) => p.id === checkoutPlan)?.name} Plan
                    </h3>
                    <p className="text-sm text-[#1A2E5A]/60">
                      Secure checkout via Stripe
                    </p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="rounded-xl glass-subtle p-4 border border-[#1A2E5A]/10">
                    <p className="text-sm text-[#1A2E5A]/60 mb-1">Plan</p>
                    <p className="font-heading text-base md:text-lg font-semibold text-[#1A2E5A]">
                      {plans.find((p) => p.id === checkoutPlan)?.name} AMC — AED{" "}
                      {plans.find((p) => p.id === checkoutPlan)?.price}/
                      {plans.find((p) => p.id === checkoutPlan)?.period}
                    </p>
                  </div>
                  <div className="rounded-xl glass-subtle p-4 border border-[#1A2E5A]/10">
                    <p className="text-sm text-[#1A2E5A]/60 mb-2">Card details</p>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="4242 4242 4242 4242"
                        className="w-full px-4 py-3 rounded-lg bg-white/80 border border-[#1A2E5A]/15 text-[#1A2E5A] placeholder:text-[#1A2E5A]/40 focus:outline-none focus:border-[#FF8C00]/50"
                        disabled
                      />
                      <div className="flex gap-3">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="flex-1 px-4 py-3 rounded-lg bg-white/80 border border-[#1A2E5A]/15 text-[#1A2E5A] placeholder:text-[#1A2E5A]/40 focus:outline-none focus:border-[#FF8C00]/50"
                          disabled
                        />
                        <input
                          type="text"
                          placeholder="CVC"
                          className="flex-1 px-4 py-3 rounded-lg bg-white/80 border border-[#1A2E5A]/15 text-[#1A2E5A] placeholder:text-[#1A2E5A]/40 focus:outline-none focus:border-[#FF8C00]/50"
                          disabled
                        />
                      </div>
                    </div>
                    <p className="text-xs text-[#1A2E5A]/40 mt-2">
                      Demo mode — use test card 4242 4242 4242 4242
                    </p>
                  </div>
                </div>

                <button
                  disabled={isProcessing}
                  onClick={() => handleSubscribe(checkoutPlan)}
                  className="w-full py-4 rounded-xl bg-[#FF8C00] text-white font-semibold hover:bg-[#E67D00] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 btn-primary-orange"
                >
                  {isProcessing ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Processing...
                    </>
                  ) : (
                    "Subscribe Now"
                  )}
                </button>

                <button
                  onClick={handleCloseCheckout}
                  className="w-full mt-3 py-2 text-sm text-[#1A2E5A]/60 hover:text-[#1A2E5A] transition-colors"
                >
                  Cancel
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}

      {/* Pricing cards - Gold stands out, non-featured use outline buttons */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {plans.map((plan, index) => {
          const Icon = plan.icon;
          return (
            <ScrollReveal key={plan.id} delay={index * 0.1}>
              <motion.div
                className={`relative rounded-2xl overflow-hidden glass border transition-all duration-300 bg-white/90 ${
                  plan.popular
                    ? "border-[#FF8C00]/50 md:-mt-4 md:mb-4 shadow-[0_0_30px_-5px_rgba(255,140,0,0.25)]"
                    : "border-[#1A2E5A]/10"
                }`}
                whileHover={{
                  scale: plan.popular ? 1.05 : 1.03,
                  boxShadow: plan.popular
                    ? "0 0 20px rgba(255, 140, 0, 0.2), 0 0 0 2px rgba(255, 140, 0, 0.3)"
                    : "0 0 0 2px rgba(255, 140, 0, 0.4), 0 20px 40px -15px rgba(255, 140, 0, 0.2)",
                  transition: { duration: 0.2 },
                }}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 py-1.5 bg-[#FF8C00]/20 text-[#FF8C00] text-center text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className={`p-6 md:p-8 lg:p-10 ${plan.popular ? "pt-12" : ""}`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl glass flex items-center justify-center border border-[#FF8C00]/25">
                      <Icon className="w-6 h-6 md:w-7 md:h-7 text-[#FF8C00]" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl md:text-2xl font-bold text-[#1A2E5A]">
                        {plan.name}
                      </h3>
                      <p className="text-sm text-[#1A2E5A]/60 leading-[1.625]">{plan.description}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <span className="font-heading text-3xl md:text-4xl font-bold text-[#1A2E5A]">
                      AED {plan.price}
                    </span>
                    <span className="text-[#1A2E5A]/60">/{plan.period}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-[#1A2E5A]/80 text-sm md:text-base leading-[1.625]">
                        <Check className="w-4 h-4 text-[#FF8C00] shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Gold: solid orange | Silver/Platinum: outline style */}
                  <button
                    onClick={() => handleSubscribe(plan.id)}
                    className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 ${
                      plan.popular
                        ? "bg-[#FF8C00] text-white hover:bg-[#E67D00] shadow-lg shadow-[#FF8C00]/25 btn-primary-orange"
                        : "border-2 border-[#FF8C00] bg-transparent text-[#FF8C00] hover:bg-[#FF8C00]/10"
                    }`}
                  >
                    Subscribe Now
                  </button>
                </div>
              </motion.div>
            </ScrollReveal>
          );
        })}
      </div>

      <ScrollReveal delay={0.4}>
        <div className="max-w-7xl mx-auto mt-12 text-center">
          <Link
            href="/quick-pay"
            className="inline-flex items-center gap-2 text-[#FF8C00] hover:text-[#E67D00] font-medium transition-colors text-base md:text-lg"
          >
            Have an invoice? Pay instantly →
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
