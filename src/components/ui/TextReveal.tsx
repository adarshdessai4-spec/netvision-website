"use client";

import { motion } from "framer-motion";

interface TextRevealProps {
  children: string;
  className?: string;
  /** Delay before animation starts */
  delay?: number;
  /** Use whileInView for scroll-triggered reveal */
  trigger?: "onMount" | "onView";
}

export function TextReveal({
  children,
  className = "",
  delay = 0,
  trigger = "onMount",
}: TextRevealProps) {
  const chars = children.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: delay,
      },
    }),
  };

  const charVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 20,
      },
    },
  };

  const MotionWrapper = trigger === "onView" ? motion.span : motion.span;

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={container}
      initial="hidden"
      {...(trigger === "onView"
        ? { whileInView: "visible", viewport: { once: true, margin: "-50px" } }
        : { animate: "visible" })}
    >
      {chars.map((char, i) => (
        <motion.span
          key={i}
          className="inline-block"
          variants={charVariants}
          style={{ whiteSpace: char === " " ? "pre" : "normal" }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}
