"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send } from "lucide-react";
import { TicketSuccess } from "./ui/TicketSuccess";
import {
  type Ticket,
  type TicketPriority,
  ISSUE_CATEGORIES,
  PRIORITY_LEVELS,
} from "@/types/ticket";

interface SupportFormProps {
  onTicketSubmitted?: (ticket: Ticket) => void;
}

const inputBase =
  "w-full px-4 py-3.5 rounded-xl bg-white/60 backdrop-blur-sm border text-[#1A2E5A] placeholder:text-[#1A2E5A]/40 focus:outline-none focus:ring-2 focus:ring-[#FF8C00]/50 focus:border-[#FF8C00]/50 transition-all text-base";
const inputError = "border-red-500 focus:ring-red-500/50";

export function SupportForm({ onTicketSubmitted }: SupportFormProps) {
  const [subject, setSubject] = useState("");
  const [deviceAssetId, setDeviceAssetId] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState<TicketPriority>("medium");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedTicketId, setSubmittedTicketId] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!subject.trim()) newErrors.subject = "Required";
    if (!category) newErrors.category = "Required";
    if (!priority) newErrors.priority = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: subject.trim(),
          deviceAssetId: deviceAssetId.trim() || undefined,
          category,
          priority,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit");

      setSubmittedTicketId(data.ticket.id);
      setIsSubmitted(true);
      onTicketSubmitted?.(data.ticket);
    } catch {
      setErrors({ submit: "Failed to submit ticket. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass rounded-2xl border border-[#1A2E5A]/10 p-6 md:p-8">
      <AnimatePresence mode="wait">
        {isSubmitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <TicketSuccess ticketId={submittedTicketId ?? undefined} />
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1A2E5A] mb-6">
              Submit a Support Ticket
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-[#1A2E5A]/80 mb-2">
                  Ticket Subject *
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: "" }));
                  }}
                  placeholder="Brief description of the issue"
                  className={`${inputBase} ${errors.subject ? inputError : "border-[#1A2E5A]/15"}`}
                />
                {errors.subject && (
                  <p className="mt-1 text-sm text-red-500">{errors.subject}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1A2E5A]/80 mb-2">
                  Device / Asset ID <span className="text-[#1A2E5A]/50">(optional)</span>
                </label>
                <input
                  type="text"
                  value={deviceAssetId}
                  onChange={(e) => setDeviceAssetId(e.target.value)}
                  placeholder="e.g. SRV-001, AV-102"
                  className={`${inputBase} border-[#1A2E5A]/15`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1A2E5A]/80 mb-2">
                  Issue Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    if (errors.category) setErrors((prev) => ({ ...prev, category: "" }));
                  }}
                  className={`${inputBase} ${errors.category ? inputError : "border-[#1A2E5A]/15"}`}
                >
                  <option value="">Select category</option>
                  {ISSUE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="mt-1 text-sm text-red-500">{errors.category}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1A2E5A]/80 mb-2">
                  Priority Level *
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as TicketPriority)}
                  className={`${inputBase} ${errors.priority ? inputError : "border-[#1A2E5A]/15"}`}
                >
                  {PRIORITY_LEVELS.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
                {errors.priority && (
                  <p className="mt-1 text-sm text-red-500">{errors.priority}</p>
                )}
              </div>

              {errors.submit && (
                <p className="text-sm text-red-500">{errors.submit}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-[#FF8C00] text-white font-semibold text-lg hover:bg-[#E67D00] transition-colors disabled:opacity-70 disabled:cursor-not-allowed btn-primary-orange flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Submit Ticket
                  </>
                )}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
