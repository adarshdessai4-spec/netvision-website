"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Headphones, Award } from "lucide-react";

const SERVICE_OPTIONS = [
  "IT Infrastructure",
  "AMC",
  "LED Displays",
  "Custom AV",
] as const;

interface FormErrors {
  fullName?: string;
  email?: string;
  companyName?: string;
  service?: string;
  message?: string;
}

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!fullName.trim()) newErrors.fullName = "Required";
    if (!email.trim()) newErrors.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Invalid email";
    if (!companyName.trim()) newErrors.companyName = "Required";
    if (!service) newErrors.service = "Required";
    if (!message.trim()) newErrors.message = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const inputBase =
    "w-full px-4 py-3.5 rounded-xl border text-[#1A2E5A] placeholder:text-[#1A2E5A]/40 focus:outline-none focus:ring-2 focus:ring-[#FF8C00]/50 transition-all text-base min-[400px]:text-base";
  const inputError = "border-red-500 focus:ring-red-500/50";

  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 max-w-7xl mx-auto">
      {/* Mobile: Form first (above) | Desktop: Location left */}
      <div className="order-2 lg:order-1 flex-1">
        <div className="sticky top-28">
          <div className="space-y-6">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1A2E5A] mb-4">
                Get in Touch
              </h2>
              <address className="not-italic space-y-4 text-base">
                <p className="flex items-start gap-3 text-[#1A2E5A]/80 leading-[1.625]">
                  <MapPin className="w-5 h-5 text-[#FF8C00] shrink-0 mt-0.5" />
                  Al Raffa, Bur Dubai, Dubai, UAE
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#FF8C00] shrink-0" />
                  <a
                    href="tel:+97143939112"
                    className="text-[#1A2E5A]/80 hover:text-[#FF8C00] transition-colors"
                  >
                    +971 4 393 9112
                  </a>
                </p>
              </address>

              {/* Trust Elements */}
              <div className="flex flex-wrap gap-4 mt-8 pt-8 border-t border-[#1A2E5A]/10">
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1A2E5A]/5 border border-[#1A2E5A]/10">
                  <Headphones className="w-5 h-5 text-[#FF8C00]" />
                  <span className="text-sm font-medium text-[#1A2E5A]">24/7 Support</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1A2E5A]/5 border border-[#1A2E5A]/10">
                  <Award className="w-5 h-5 text-[#FF8C00]" />
                  <span className="text-sm font-medium text-[#1A2E5A]">Authorized LED Partner</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Form - Right on desktop, Top on mobile */}
      <div className="order-1 lg:order-2 flex-1 lg:max-w-xl">
        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              key="thankyou"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="glass rounded-2xl border border-[#1A2E5A]/10 p-8 md:p-10 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#FF8C00]/20 flex items-center justify-center"
              >
                <svg
                  className="w-8 h-8 text-[#FF8C00]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>
              <h3 className="font-heading text-2xl font-bold text-[#1A2E5A] mb-2">
                Thank You!
              </h3>
              <p className="text-[#1A2E5A]/70 leading-[1.625]">
                We&apos;ll contact you within 24 hours to schedule your free consultation.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass rounded-2xl border border-[#1A2E5A]/10 p-6 md:p-8"
            >
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1A2E5A] mb-6">
                Partner with Dubai&apos;s IT & AV Experts.
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-[#1A2E5A]/80 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((e) => ({ ...e, fullName: undefined }));
                    }}
                    placeholder="John Smith"
                    className={`${inputBase} ${errors.fullName ? inputError : "border-[#1A2E5A]/15"}`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1A2E5A]/80 mb-2">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((e) => ({ ...e, email: undefined }));
                    }}
                    placeholder="john@company.ae"
                    className={`${inputBase} ${errors.email ? inputError : "border-[#1A2E5A]/15"}`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1A2E5A]/80 mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => {
                      setCompanyName(e.target.value);
                      if (errors.companyName) setErrors((e) => ({ ...e, companyName: undefined }));
                    }}
                    placeholder="Your Company"
                    className={`${inputBase} ${errors.companyName ? inputError : "border-[#1A2E5A]/15"}`}
                  />
                  {errors.companyName && (
                    <p className="mt-1 text-sm text-red-500">{errors.companyName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1A2E5A]/80 mb-2">
                    Service Interested In *
                  </label>
                  <select
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      if (errors.service) setErrors((e) => ({ ...e, service: undefined }));
                    }}
                    className={`${inputBase} ${errors.service ? inputError : "border-[#1A2E5A]/15"} bg-white`}
                  >
                    <option value="">Select a service</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1 text-sm text-red-500">{errors.service}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#1A2E5A]/80 mb-2">
                    Message *
                  </label>
                  <textarea
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((e) => ({ ...e, message: undefined }));
                    }}
                    placeholder="Tell us about your project..."
                    rows={4}
                    className={`${inputBase} resize-none ${errors.message ? inputError : "border-[#1A2E5A]/15"}`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-500">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-[#FF8C00] text-white font-semibold text-lg hover:bg-[#E67D00] transition-colors disabled:opacity-70 disabled:cursor-not-allowed btn-primary-orange"
                >
                  {isSubmitting ? "Sending..." : "Get My Free Consultation"}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
