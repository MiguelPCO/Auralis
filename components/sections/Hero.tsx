// components/sections/Hero.tsx
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { heroTitle, heroSubtitle, heroCTA } from "@/lib/animations";

export function Hero() {
  const shouldReduce = useReducedMotion();

  return (
    <section
      className="relative flex items-end pb-24 overflow-hidden"
      style={{ minHeight: "100dvh" }}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1020] via-[#050608] to-[#050608]" />

      {/* Atmospheric light */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 70% 30%, rgba(103,199,212,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 20% 60%, rgba(166,77,120,0.08) 0%, transparent 50%),
            radial-gradient(ellipse 40% 40% at 50% 10%, rgba(216,168,79,0.04) 0%, transparent 60%)
          `,
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-space-black)] via-transparent to-[rgba(5,6,8,0.4)]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-8 w-full">
        <motion.div
          initial={shouldReduce ? undefined : "hidden"}
          animate="visible"
          className="max-w-2xl"
        >
          <motion.div
            variants={shouldReduce ? undefined : heroCTA}
            className="mb-6"
          >
            <EyebrowTag accent>Arte mural luminoso</EyebrowTag>
          </motion.div>

          <motion.h1
            variants={shouldReduce ? undefined : heroTitle}
            className="font-editorial text-6xl md:text-8xl font-light leading-[0.9] text-[var(--color-star-white)] mb-6"
            style={{ letterSpacing: "-0.01em" }}
          >
            Arte que
            <br />
            <em className="not-italic text-[var(--color-supernova-gold)]">
              despierta
            </em>
            <br />
            con la luz.
          </motion.h1>

          <motion.p
            variants={shouldReduce ? undefined : heroSubtitle}
            className="text-[var(--color-lunar-silver)] text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
          >
            Cuadros físicos retroiluminados, creados para transformar una pared
            en una atmósfera.
          </motion.p>

          <motion.div
            variants={shouldReduce ? undefined : heroCTA}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/colecciones"
              className="group inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] font-medium text-sm hover:bg-[#e8b85a] transition-colors duration-200 active:scale-[0.98]"
              style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
            >
              <span>Explorar colecciones</span>
              <span className="w-6 h-6 rounded-full bg-black/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                ↗
              </span>
            </Link>

            <Link
              href="/personaliza-tu-cielo"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-[var(--color-border)] text-[var(--color-star-white)] text-sm hover:border-[var(--color-lunar-silver)] hover:bg-white/5 transition-all duration-200"
            >
              Personalizar mi cielo
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={shouldReduce ? undefined : heroCTA}
          className="absolute bottom-8 right-6 flex flex-col items-center gap-2 opacity-40"
        >
          <span
            className="text-[9px] uppercase tracking-[0.25em] text-[var(--color-lunar-silver)] rotate-90 origin-center"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-[var(--color-lunar-silver)] to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
