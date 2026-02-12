"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "./ui/ScrollReveal";
import { TiltCard } from "./ui/TiltCard";
import { DrawableIcon } from "./ui/DrawableIcon";
import { TextReveal } from "./ui/TextReveal";
import { useIsTouch } from "@/hooks/useIsTouch";

const services = [
  {
    id: "it",
    title: "IT Services & Infrastructure",
    description: "Enterprise-grade networking, cloud solutions, and secure IT infrastructure tailored for Dubai's demanding business environment.",
    icon: "Server" as const,
    size: "large" as const,
    gradient: "from-[#FF8C00]/15 to-transparent",
    isLed: false,
  },
  {
    id: "amc",
    title: "AMC & Technical Support",
    description: "Annual maintenance contracts and 24/7 technical support to keep your systems running flawlessly.",
    icon: "Wrench" as const,
    size: "medium" as const,
    gradient: "from-[#FF8C00]/10 to-transparent",
    isLed: false,
  },
  {
    id: "led",
    title: "Professional LED Displays",
    description: "Glass LED, indoor, and outdoor displays that transform spaces into immersive visual experiences.",
    icon: "Monitor" as const,
    size: "large" as const,
    gradient: "from-[#FF8C00]/15 to-transparent",
    isLed: true,
  },
  {
    id: "av",
    title: "Custom AV Integration",
    description: "Bespoke audio-visual solutions for boardrooms, auditoriums, and luxury venues.",
    icon: "Speaker" as const,
    size: "medium" as const,
    gradient: "from-[#FF8C00]/10 to-transparent",
    isLed: false,
  },
];

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 60,
    rotateY: -15,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateY: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  },
};

export function ServicesGrid() {
  const isTouch = useIsTouch();

  return (
    <section id="services" className="relative py-24 md:py-28 lg:py-32 px-6 md:px-12 lg:px-20 xl:px-28 bg-white">
      <ScrollReveal>
        <div className="max-w-7xl mx-auto mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full glass-subtle text-[#FF8C00] text-sm md:text-base font-medium mb-4 border border-[#FF8C00]/25">
            Our Services
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-[#1A2E5A] mb-4">
            <TextReveal trigger="onView">Four Pillars of </TextReveal>
            <span className="text-[#FF8C00]">
              <TextReveal trigger="onView">Excellence</TextReveal>
            </span>
          </h2>
          <p className="text-base md:text-lg text-[#1A2E5A]/70 max-w-2xl leading-[1.625]">
            Comprehensive solutions that power your business and elevate your brand presence.
          </p>
        </div>
      </ScrollReveal>

      {/* Bento Grid: 3D tilt, glassmorphism, drawable icons, LED light sweep */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {services.map((service, index) => {
          const isFirstOrThird = index === 0 || index === 2;
          const spanClass = index === 0 ? "sm:col-span-2" : index === 2 ? "lg:col-span-2" : "";

          return (
            <motion.div
              key={service.id}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              style={{ perspective: 1000 }}
              className={spanClass}
            >
              <TiltCard disabled={isTouch} className="h-full">
                <motion.a
                  href={`#${service.id}`}
                  className="group relative block rounded-2xl overflow-hidden border border-[#1A2E5A]/8 hover:border-[#FF8C00]/40 transition-all duration-300 bg-white/60 hover:bg-white/90 backdrop-blur-md hover:backdrop-blur-xl transition-all duration-300"
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  {/* Digital Glass Effect - LED card: low-opacity → vibrant 4K display on hover */}
                  {service.isLed && (
                    <>
                      <div
                        className="absolute inset-0 pointer-events-none overflow-hidden z-0 transition-opacity duration-500"
                        aria-hidden
                      >
                        <div
                          className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-[#FF8C00]/25 to-transparent opacity-0 group-hover:opacity-100"
                          style={{ animation: "light-sweep 3s ease-in-out infinite" }}
                        />
                      </div>
                      {/* Vibrant 4K content display - revealed on hover */}
                      <div
                        className="absolute inset-0 pointer-events-none z-[1] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"
                        aria-hidden
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FF8C00]/30 via-[#1A2E5A]/20 to-[#FF8C00]/40" />
                        <div
                          className="absolute inset-0 opacity-60"
                          style={{
                            backgroundImage: `radial-gradient(circle at 20% 30%, rgba(255,140,0,0.4) 0%, transparent 50%),
                              radial-gradient(circle at 80% 70%, rgba(26,46,90,0.3) 0%, transparent 50%),
                              linear-gradient(135deg, rgba(255,140,0,0.2) 0%, transparent 40%, rgba(26,46,90,0.15) 100%)`,
                          }}
                        />
                        <div
                          className="absolute inset-0 opacity-40"
                          style={{
                            backgroundImage: `repeating-linear-gradient(
                              0deg,
                              transparent,
                              transparent 2px,
                              rgba(255,255,255,0.03) 2px,
                              rgba(255,255,255,0.03) 4px
                            )`,
                          }}
                        />
                      </div>
                    </>
                  )}

                  <div
                    className={`relative p-6 md:p-8 lg:p-10 h-full min-h-[200px] md:min-h-[220px] flex flex-col ${service.gradient} bg-gradient-to-br z-10`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl glass flex items-center justify-center border border-[#FF8C00]/25 group-hover:border-[#FF8C00]/50 transition-colors text-[#FF8C00]">
                        <DrawableIcon name={service.icon} size={28} className="shrink-0" />
                      </div>
                    {isFirstOrThird && (
                      <span className="text-xs font-medium text-[#FF8C00]/70 uppercase tracking-wider">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="font-heading text-lg md:text-xl lg:text-2xl font-bold text-[#1A2E5A] mb-2 group-hover:text-[#FF8C00] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[#1A2E5A]/70 text-sm md:text-base leading-[1.625] flex-1">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-2 mt-4 text-[#FF8C00] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </motion.a>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
