"use client";

import { motion } from "framer-motion";
import { Ticket, Clock, AlertCircle } from "lucide-react";
import type { Ticket as TicketType } from "@/types/ticket";

interface TicketDashboardProps {
  tickets: TicketType[];
}

const statusConfig: Record<
  TicketType["status"],
  { bg: string; text: string; label: string }
> = {
  open: { bg: "bg-[#1A2E5A]/15", text: "text-[#1A2E5A]", label: "Open" },
  in_progress: {
    bg: "bg-[#FF8C00]/15",
    text: "text-[#FF8C00]",
    label: "In Progress",
  },
  resolved: { bg: "bg-emerald-500/15", text: "text-emerald-600", label: "Resolved" },
};

const priorityConfig: Record<TicketType["priority"], { label: string }> = {
  low: { label: "Low" },
  medium: { label: "Medium" },
  high: { label: "High" },
  critical: { label: "Critical" },
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-AE", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function TicketDashboard({ tickets }: TicketDashboardProps) {
  if (tickets.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl border border-[#1A2E5A]/10 p-12 text-center"
      >
        <Ticket className="w-12 h-12 text-[#1A2E5A]/30 mx-auto mb-4" />
        <h3 className="font-heading text-lg font-semibold text-[#1A2E5A] mb-2">
          No tickets yet
        </h3>
        <p className="text-[#1A2E5A]/60 text-sm leading-[1.625]">
          Submit a support ticket to get started.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass rounded-2xl border border-[#1A2E5A]/10 overflow-hidden"
    >
      <div className="p-6 border-b border-[#1A2E5A]/10">
        <h2 className="font-heading text-xl md:text-2xl font-bold text-[#1A2E5A]">
          My Tickets
        </h2>
        <p className="text-sm text-[#1A2E5A]/60 mt-1">
          {tickets.length} active ticket{tickets.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Table on desktop, list on mobile */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1A2E5A]/10 bg-[#1A2E5A]/5">
              <th className="text-left py-4 px-4 md:px-6 text-xs font-semibold text-[#1A2E5A]/70 uppercase tracking-wider">
                ID / Subject
              </th>
              <th className="hidden sm:table-cell text-left py-4 px-4 md:px-6 text-xs font-semibold text-[#1A2E5A]/70 uppercase tracking-wider">
                Category
              </th>
              <th className="hidden md:table-cell text-left py-4 px-4 md:px-6 text-xs font-semibold text-[#1A2E5A]/70 uppercase tracking-wider">
                Priority
              </th>
              <th className="text-left py-4 px-4 md:px-6 text-xs font-semibold text-[#1A2E5A]/70 uppercase tracking-wider">
                Status
              </th>
              <th className="hidden lg:table-cell text-left py-4 px-4 md:px-6 text-xs font-semibold text-[#1A2E5A]/70 uppercase tracking-wider">
                Created
              </th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket, i) => {
              const status = statusConfig[ticket.status];
              const priority = priorityConfig[ticket.priority];
              const isCritical = ticket.priority === "critical";

              return (
                <motion.tr
                  key={ticket.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className={`border-b border-[#1A2E5A]/5 hover:bg-[#1A2E5A]/[0.02] transition-colors ${
                    isCritical
                      ? "border-l-4 border-l-red-500/50 bg-red-500/[0.03] shadow-[inset_0_0_30px_-10px_rgba(220,38,38,0.15)]"
                      : ""
                  }`}
                >
                  <td className="py-4 px-4 md:px-6">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-sm font-medium text-[#1A2E5A]">
                        {ticket.id}
                      </span>
                      <span className="text-sm text-[#1A2E5A]/80">{ticket.subject}</span>
                      {ticket.deviceAssetId && (
                        <span className="text-xs text-[#1A2E5A]/50">
                          {ticket.deviceAssetId}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="hidden sm:table-cell py-4 px-4 md:px-6 text-sm text-[#1A2E5A]/80">
                    {ticket.category}
                  </td>
                  <td className="hidden md:table-cell py-4 px-4 md:px-6">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${
                        isCritical
                          ? "bg-red-500/15 text-red-600"
                          : "bg-[#1A2E5A]/10 text-[#1A2E5A]/80"
                      }`}
                    >
                      {isCritical && <AlertCircle className="w-3.5 h-3.5" />}
                      {priority.label}
                    </span>
                  </td>
                  <td className="py-4 px-4 md:px-6">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${status.bg} ${status.text}`}
                    >
                      {ticket.status === "in_progress" && (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      {status.label}
                    </span>
                  </td>
                  <td className="hidden lg:table-cell py-4 px-4 md:px-6 text-sm text-[#1A2E5A]/60">
                    {formatDate(ticket.createdAt)}
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
