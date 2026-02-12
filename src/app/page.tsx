import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ServicesGrid } from "@/components/ServicesGrid";
import { ProjectGallery } from "@/components/ProjectGallery";
import { AMCPricing } from "@/components/AMCPricing";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ServicesGrid />
      <ProjectGallery />
      <AMCPricing />
      <Footer />
    </main>
  );
}
