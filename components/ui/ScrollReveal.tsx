// components/ui/ScrollReveal.tsx
"use client";

import { useReducedMotion, motion, type Variants } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface ScrollRevealProps {
  children: React.ReactNode;
  variants?: Variants;
  delay?: number;
  className?: string;
  once?: boolean;
  margin?: string;
}

export function ScrollReveal({
  children,
  variants = fadeInUp,
  delay = 0,
  className,
  once = true,
  margin = "-10%",
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
