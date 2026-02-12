"use client";

import { motion } from "framer-motion";
import { Server, Wrench, Monitor, Speaker, type LucideIcon } from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Server,
  Wrench,
  Monitor,
  Speaker,
};

interface DrawableIconProps {
  name: keyof typeof ICON_MAP;
  className?: string;
  size?: number;
}

/**
 * Icons with a "draw-in" reveal animation when scrolled into view.
 * Uses clip-path for a smooth reveal effect (works with all Lucide icon types).
 */
export function DrawableIcon({ name, className = "", size = 28 }: DrawableIconProps) {
  const Icon = ICON_MAP[name];
  if (!Icon) return null;

  return (
    <motion.div
      className="relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-20px" }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.5 },
        },
      }}
    >
      <motion.div
        variants={{
          hidden: { clipPath: "inset(0 100% 0 0)" },
          visible: {
            clipPath: "inset(0 0 0 0)",
            transition: { duration: 0.7, ease: [0.25, 0.4, 0.25, 1] },
          },
        }}
        className="flex items-center justify-center"
      >
        <Icon className={className} width={size} height={size} />
      </motion.div>
    </motion.div>
  );
}
