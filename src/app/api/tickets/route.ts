import { NextRequest, NextResponse } from "next/server";
import type { Ticket, TicketPriority } from "@/types/ticket";

// In-memory store for demo (replace with DB in production)
const ticketsStore: Ticket[] = [
  {
    id: "TKT-001",
    subject: "Server room cooling issue",
    deviceAssetId: "SRV-001",
    category: "IT Infrastructure",
    priority: "critical",
    status: "in_progress",
    createdAt: "2025-02-10T09:00:00Z",
  },
  {
    id: "TKT-002",
    subject: "LED display flickering",
    category: "LED Displays",
    priority: "high",
    status: "open",
    createdAt: "2025-02-11T14:30:00Z",
  },
  {
    id: "TKT-003",
    subject: "Software license renewal",
    category: "AMC",
    priority: "medium",
    status: "resolved",
    createdAt: "2025-02-08T11:00:00Z",
  },
  {
    id: "TKT-004",
    subject: "Boardroom microphone not working",
    deviceAssetId: "AV-102",
    category: "AV Integration",
    priority: "low",
    status: "open",
    createdAt: "2025-02-12T08:15:00Z",
  },
];

export async function GET() {
  return NextResponse.json({ tickets: ticketsStore });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { subject, deviceAssetId, category, priority } = body;

    if (!subject || !category || !priority) {
      return NextResponse.json(
        { error: "Missing required fields: subject, category, priority" },
        { status: 400 }
      );
    }

    const newTicket: Ticket = {
      id: `TKT-${String(ticketsStore.length + 1).padStart(3, "0")}`,
      subject,
      deviceAssetId: deviceAssetId || undefined,
      category,
      priority: priority as TicketPriority,
      status: "open",
      createdAt: new Date().toISOString(),
    };

    ticketsStore.push(newTicket);
    return NextResponse.json({ ticket: newTicket }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
