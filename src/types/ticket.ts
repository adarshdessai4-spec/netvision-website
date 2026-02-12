export type TicketStatus = "open" | "in_progress" | "resolved";
export type TicketPriority = "low" | "medium" | "high" | "critical";

export interface Ticket {
  id: string;
  subject: string;
  deviceAssetId?: string;
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
}

export const ISSUE_CATEGORIES = [
  "IT Infrastructure",
  "AMC",
  "LED Displays",
  "AV Integration",
  "Other",
] as const;

export const PRIORITY_LEVELS = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "critical", label: "Critical" },
] as const;
