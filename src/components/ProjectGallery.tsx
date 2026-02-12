"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "./ui/ScrollReveal";
import { TiltCard } from "./ui/TiltCard";
import { TextReveal } from "./ui/TextReveal";
import { CaseStudyModal } from "./CaseStudyModal";
import { useIsTouch } from "@/hooks/useIsTouch";

export interface Project {
  id: string;
  name: string;
  category: string;
  isGlassLed: boolean;
  image: string;
  description: string;
  testimony?: string;
  testimonialAuthor?: string;
  specs?: {
    pixelPitch?: string;
    transparency?: string;
    brightness?: string;
  };
  images?: string[];
}

const projects: Project[] = [
  {
    id: "dubai-mall-led",
    name: "Dubai Mall Glass LED",
    category: "Glass LED Display",
    isGlassLed: true,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    description: "A stunning transparent LED installation spanning the main atrium of Dubai Mall, creating an immersive brand experience for visitors. The display seamlessly integrates with the mall's architecture while delivering crisp, vibrant content.",
    testimony: "Netvision delivered beyond our expectations. The Glass LED installation has become a landmark feature that visitors photograph daily.",
    testimonialAuthor: "Dubai Mall Facilities Management",
    specs: {
      pixelPitch: "3.9mm",
      transparency: "75%",
      brightness: "5,000 Nits",
    },
    images: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80",
      "https://images.unsplash.com/photo-1526495124232-a04e1849168c?w=1200&q=80",
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=80",
    ],
  },
  {
    id: "burj-plaza-it",
    name: "Burj Plaza IT Infrastructure",
    category: "IT Services",
    isGlassLed: false,
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    description: "Complete enterprise IT infrastructure deployment for Burj Plaza, including network backbone, server rooms, and cloud integration. Designed for 99.99% uptime.",
    testimony: "The infrastructure has been rock-solid. Netvision's team understood our scale and delivered a future-proof solution.",
    testimonialAuthor: "Burj Plaza IT Director",
    images: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80",
    ],
  },
  {
    id: "dubai-harbor-led",
    name: "Dubai Harbor Transparent LED",
    category: "Glass LED Display",
    isGlassLed: true,
    image: "https://images.unsplash.com/photo-1548013146-72439968eada?w=800&q=80",
    description: "Premium transparent LED facade for Dubai Harbor's main concourse. The high-transparency panels maintain waterfront views while delivering dynamic advertising and wayfinding content.",
    testimony: "The transparency level is remarkable. Guests can enjoy the harbor views while we display stunning content. A perfect balance.",
    testimonialAuthor: "Dubai Harbor Operations",
    specs: {
      pixelPitch: "2.8mm",
      transparency: "80%",
      brightness: "6,000 Nits",
    },
    images: [
      "https://images.unsplash.com/photo-1548013146-72439968eada?w=1200&q=80",
      "https://images.unsplash.com/photo-1526495124232-a04e1849168c?w=1200&q=80",
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80",
    ],
  },
  {
    id: "emirates-av",
    name: "Emirates Tower Boardroom AV",
    category: "AV Integration",
    isGlassLed: false,
    image: "https://images.unsplash.com/photo-1598520106830-8c45c2035460?w=800&q=80",
    description: "State-of-the-art audiovisual integration for Emirates Tower's executive boardrooms. 4K videowalls, acoustic treatment, and unified control systems.",
    testimony: "Impeccable quality and attention to detail. Our boardroom is now the benchmark for AV in the region.",
    testimonialAuthor: "Emirates Tower Facility Manager",
    images: [
      "https://images.unsplash.com/photo-1598520106830-8c45c2035460?w=1200&q=80",
      "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&q=80",
    ],
  },
  {
    id: "dfc-gallery-led",
    name: "DFC Retail Gallery LED",
    category: "Glass LED Display",
    isGlassLed: true,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    description: "Retail gallery LED installation at Dubai Financial Centre. Curved transparent panels create a premium shopping experience with seamless content delivery.",
    testimony: "Sales have increased since the installation. The screens create an aspirational atmosphere that resonates with our clientele.",
    testimonialAuthor: "DFC Retail Partner",
    specs: {
      pixelPitch: "3.9mm",
      transparency: "75%",
      brightness: "4,500 Nits",
    },
    images: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
      "https://images.unsplash.com/photo-1526495124232-a04e1849168c?w=1200&q=80",
    ],
  },
  {
    id: "jbr-outscreen",
    name: "JBR Outdoor LED Screen",
    category: "Outdoor Display",
    isGlassLed: false,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    description: "High-brightness outdoor LED screen for Jumeirah Beach Residence. Weather-resistant, 24/7 operation with remote content management.",
    testimony: "The screen has become an icon of the promenade. Netvision's outdoor expertise ensured flawless performance in Dubai's climate.",
    testimonialAuthor: "JBR Management",
    specs: {
      pixelPitch: "6mm",
      transparency: "N/A (Outdoor)",
      brightness: "8,000 Nits",
    },
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80",
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

export function ProjectGallery() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const isTouch = useIsTouch();

  return (
    <section id="gallery" className="relative py-24 md:py-28 lg:py-32 px-6 md:px-12 lg:px-20 xl:px-28 bg-[#F8F9FA]">
      <ScrollReveal>
        <div className="max-w-7xl mx-auto mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass-subtle text-[#FF8C00] text-sm md:text-base font-medium mb-4 border border-[#FF8C00]/25">
            Portfolio
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-[#1A2E5A] mb-4">
            <TextReveal trigger="onView">Our </TextReveal>
            <span className="text-[#FF8C00]">
              <TextReveal trigger="onView">Projects</TextReveal>
            </span>
          </h2>
          <p className="text-base md:text-lg text-[#1A2E5A]/70 max-w-2xl leading-[1.625]">
            Explore our successful installations across Dubai&apos;s most prestigious venues.
          </p>
        </div>
      </ScrollReveal>

      {/* Masonry/Bento Grid - mixed large and small, responsive stacking */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-fr">
        {projects.map((project, index) => {
          const sizeClass =
            index === 0
              ? "sm:col-span-2 sm:row-span-2 min-h-[320px] sm:min-h-[400px]"
              : index === 1
                ? "sm:col-span-2"
                : index === 2
                  ? "sm:col-span-2"
                  : index === 3
                    ? ""
                    : index === 4
                      ? "lg:col-span-2"
                      : "";

          return (
            <motion.div
              key={project.id}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className={sizeClass}
            >
              <TiltCard disabled={isTouch} className="h-full w-full">
                <ProjectCard
                  project={project}
                  onClick={() => setSelectedProject(project)}
                />
              </TiltCard>
            </motion.div>
          );
        })}
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

function ProjectCard({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative w-full h-full min-h-[240px] sm:min-h-[280px] rounded-2xl overflow-hidden border border-[#1A2E5A]/10 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C00]"
    >
      {/* Image container */}
      <div className="absolute inset-0">
        <motion.img
          src={project.image}
          alt={project.name}
          className="absolute inset-0 w-full h-full object-cover"
          initial={false}
          animate={{
            scale: isHovered ? 1.08 : 1,
            opacity: project.isGlassLed ? (isHovered ? 1 : 0.4) : isHovered ? 1 : 0.9,
          }}
          transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
        />
      </div>

      {/* Orange overlay on hover */}
      <motion.div
        className="absolute inset-0 bg-[#FF8C00]/80 flex flex-col justify-end p-6"
        initial={false}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-2">
          {project.name}
        </h3>
        <span className="text-sm text-white/90 mb-4">{project.category}</span>
        <span className="inline-flex items-center gap-2 text-white font-medium text-sm">
          View Details
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </motion.div>

      {/* Fallback label when not hovered - with gradient for readability */}
      {!isHovered && (
        <div className="absolute bottom-0 left-0 right-0 pt-16 pb-4 px-4 bg-gradient-to-t from-black/70 to-transparent">
          <h3 className="font-heading text-lg font-bold text-white">
            {project.name}
          </h3>
          <span className="text-sm text-white/90">{project.category}</span>
        </div>
      )}
    </motion.button>
  );
}
