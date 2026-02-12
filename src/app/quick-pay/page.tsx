"use client";

import { Navbar } from "@/components/Navbar";
import { QuickPayForm } from "@/components/QuickPayForm";
import { Footer } from "@/components/Footer";

export default function QuickPayPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <QuickPayForm />
      <Footer />
    </main>
  );
}
