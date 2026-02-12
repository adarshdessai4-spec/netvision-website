"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { MagneticButton } from "./ui/MagneticButton";
import { TextReveal } from "./ui/TextReveal";
import { useIsTouch } from "@/hooks/useIsTouch";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] as const },
  },
};

const maskRevealVariants = {
  hidden: { clipPath: "inset(100% 0 0 0)" },
  visible: {
    clipPath: "inset(0 0 0 0)",
    transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] as const },
  },
};

export function Hero() {
  const isTouch = useIsTouch();

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row items-center overflow-hidden pt-20 md:pt-24 lg:pt-0 bg-[#F8F9FA]">
      {/* Gradient orbs for ambiance */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#FF8C00]/10 rounded-full blur-[128px] -translate-x-1/2" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-[#FF8C00]/5 rounded-full blur-[100px] translate-x-1/2" />

      {/* Left: Content - Power-On staggered entrance */}
      <motion.div
        className="flex-1 px-6 md:px-12 lg:px-20 xl:px-28 py-12 md:py-16 lg:py-24 z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.span
          variants={itemVariants}
          className="inline-block px-4 py-1.5 rounded-full glass-subtle text-[#FF8C00] text-sm md:text-base font-medium mb-4 md:mb-6 border border-[#FF8C00]/25"
        >
          Dubai&apos;s Elite IT & AV Partner
        </motion.span>

        {/* Staggered character-by-character text reveal */}
        <motion.h1
          variants={itemVariants}
          className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1] text-[#1A2E5A] mb-4 md:mb-6 overflow-hidden"
        >
          <TextReveal trigger="onMount" delay={0.2}>
            {"Visionary IT & AV Solutions for "}
          </TextReveal>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF8C00] to-[#FF8C00]/80">
            <TextReveal trigger="onMount" delay={0.5}>
              {"Dubai's Elite"}
            </TextReveal>
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg lg:text-xl text-[#1A2E5A]/70 max-w-xl mb-8 md:mb-10 leading-[1.625]"
        >
          From enterprise infrastructure to stunning Glass LED displays and custom AV integration, we deliver cutting-edge technology that defines excellence.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <MagneticButton
            href="#services"
            disabled={isTouch}
            className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 md:px-8 md:py-4 rounded-full bg-[#FF8C00] text-white font-semibold hover:bg-[#E67D00] transition-all duration-200 shadow-lg shadow-[#FF8C00]/25 btn-primary-orange"
          >
            <span className="text-sm md:text-base">Explore Services</span>
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
          </MagneticButton>
          <a
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 md:px-8 md:py-4 rounded-full glass text-[#1A2E5A] font-medium border border-[#1A2E5A]/10 hover:border-[#FF8C00]/40 transition-all duration-200"
          >
            <Play className="w-4 h-4 md:w-5 md:h-5 text-[#FF8C00]" />
            <span className="text-sm md:text-base">Watch Showreel</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Right: Video placeholder - Digital Glass hover reveal */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
        className="flex-1 relative w-full lg:min-h-screen flex items-center justify-center px-6 lg:px-12 py-8 md:py-12 lg:py-0 z-10"
      >
        <DigitalGlassLed />
      </motion.div>
    </section>
  );
}

function DigitalGlassLed() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative w-full aspect-video lg:aspect-[4/3] max-w-2xl rounded-2xl overflow-hidden glass border border-[#FF8C00]/20 shadow-xl cursor-pointer"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Empty/Transparent state - fades on hover */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#1A2E5A]/80 via-[#2A3F6F]/60 to-[#1A2E5A]/80 z-10 pointer-events-none"
        animate={{ opacity: isHovered ? 0 : 1 }}
        transition={{ duration: 0.4 }}
      />

      {/* Vibrant content - revealed on hover via clip-path */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#1A2E5A] via-[#2A3F6F] to-[#1A2E5A]"
        initial={false}
        animate={{
          clipPath: isHovered ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
        }}
        transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] as const }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="grid grid-cols-4 gap-2 p-8 opacity-80">
            {Array.from({ length: 16 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-4 h-4 rounded-sm bg-[#FF8C00]"
                initial={{ opacity: 0.3 }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.05 }}
              />
            ))}
          </div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center bg-black/10">
          <motion.div
            className="w-16 h-16 md:w-20 md:h-20 rounded-full glass flex items-center justify-center border-2 border-[#FF8C00] shadow-[0_0_30px_rgba(255,140,0,0.4)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <Play className="w-6 h-6 md:w-8 md:h-8 text-[#FF8C00] ml-0.5 md:ml-1" fill="currentColor" />
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-4 left-4 right-4 text-center">
        <span className="text-xs md:text-sm text-white/70 font-medium">
          Glass LED Display — Hover to reveal
        </span>
      </div>
    </motion.div>
  );
}
