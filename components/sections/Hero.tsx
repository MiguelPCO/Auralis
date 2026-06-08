// components/sections/Hero.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { heroTitle, heroSubtitle, heroCTA } from "@/lib/animations";
import { BRAND } from "@/lib/images";

// Deterministic star field — computed once at module load
const STARS = (() => {
  const out: { x: number; y: number; r: number; o: number }[] = [];
  let s = 42;
  const next = () => { s = (s * 1664525 + 1013904223) & 0x7fffffff; return s; };
  for (let i = 0; i < 90; i++) {
    const x = (next() % 10000) / 100;
    const y = (next() % 7000) / 100; // top 70%
    const r = i % 18 === 0 ? 2 : i % 6 === 0 ? 1.4 : 0.8;
    const o = 0.2 + (next() % 60) / 100;
    out.push({ x, y, r, o });
  }
  return out;
})();

export function Hero() {
  const shouldReduce = useReducedMotion();

  return (
    <section
      className="relative flex items-end pb-24 overflow-hidden"
      style={{ minHeight: "100dvh" }}
    >
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080e22] via-[#050608] to-[#050608]" />

      {/* Hero background image */}
      <Image
        src={BRAND.salonPremium}
        alt="AURALIS — Arte mural luminoso en salón premium"
        fill
        priority
        className="object-cover object-center"
        style={{ opacity: 0.45, mixBlendMode: "luminosity" }}
        sizes="100vw"
      />

      {/* Star field */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 100 100"
      >
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r * 0.15} fill="#f4f1e8" opacity={s.o} />
        ))}
      </svg>

      {/* Nebula atmosphere — boosted opacity */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 70% 50% at 75% 25%, rgba(103,199,212,0.18) 0%, transparent 55%),
            radial-gradient(ellipse 55% 45% at 18% 55%, rgba(166,77,120,0.14) 0%, transparent 50%),
            radial-gradient(ellipse 45% 35% at 50% 8%, rgba(216,168,79,0.10) 0%, transparent 55%),
            radial-gradient(ellipse 30% 30% at 85% 70%, rgba(45,27,78,0.35) 0%, transparent 60%)
          `,
        }}
      />

      {/* Bottom vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-space-black)] via-transparent to-transparent" />

      {/* Subtle top vignette so header reads */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[rgba(5,6,8,0.5)] to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-8 w-full">
        <motion.div
          initial={shouldReduce ? undefined : "hidden"}
          animate="visible"
          className="max-w-2xl"
        >
          <motion.div variants={shouldReduce ? undefined : heroCTA} className="mb-6">
            <EyebrowTag accent>Arte mural luminoso</EyebrowTag>
          </motion.div>

          <motion.h1
            variants={shouldReduce ? undefined : heroTitle}
            className="font-editorial text-6xl md:text-8xl font-light leading-[0.9] text-[var(--color-star-white)] mb-6"
            style={{ letterSpacing: "-0.01em" }}
          >
            Arte que
            <br />
            <em className="not-italic text-[var(--color-supernova-gold)]">despierta</em>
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
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/[0.22] text-[var(--color-star-white)] text-sm hover:border-white/[0.45] hover:bg-white/[0.06] transition-all duration-200"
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
