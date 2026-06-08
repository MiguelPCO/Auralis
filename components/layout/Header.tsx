// components/layout/Header.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useScrollHeader } from "@/hooks/useScrollHeader";
import { cn } from "@/lib/cn";

const NAV_LINKS = [
  { label: "Colecciones", href: "/colecciones" },
  { label: "Personaliza", href: "/personaliza-tu-cielo" },
  { label: "Cómo funciona", href: "/como-funciona" },
  { label: "Inspiración", href: "/inspiracion" },
  { label: "Interioristas", href: "/para-interioristas" },
];

const MOBILE_LINKS = [
  ...NAV_LINKS,
  { label: "Tienda", href: "/shop" },
  { label: "Regalos", href: "/regalos" },
  { label: "Sobre AURALIS", href: "/sobre-auralis" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrollHeader();
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-editorial text-xl font-light tracking-[0.25em] uppercase text-[var(--color-star-white)] hover:text-[var(--color-supernova-gold)] transition-colors duration-300"
          >
            AURALIS
          </Link>

          {/* Desktop nav — floating pill */}
          <nav
            className={cn(
              "hidden md:flex items-center gap-1 px-4 py-2 rounded-full transition-all duration-500",
              scrolled
                ? "bg-[rgba(5,6,8,0.85)] backdrop-blur-xl border border-white/[0.1] shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                : "bg-transparent"
            )}
            style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2.5 text-sm text-[var(--color-lunar-silver)] hover:text-[var(--color-star-white)] rounded-full hover:bg-white/[0.08] transition-all duration-200"
                style={{ letterSpacing: "0.04em" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: CTA + hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/shop"
              className={cn(
                "hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium",
                "bg-[var(--color-supernova-gold)] text-[var(--color-space-black)]",
                "hover:bg-[#e8b85a] transition-colors duration-200 group"
              )}
            >
              <span>Explorar</span>
              <span className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                ↗
              </span>
            </Link>

            {/* Hamburger — morphs to X via CSS transform only */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-full border border-white/[0.18] hover:border-white/[0.35] hover:bg-white/[0.05] transition-all duration-200"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
            >
              <span
                className={cn(
                  "block w-5 h-px bg-[var(--color-star-white)] transition-all duration-300",
                  menuOpen ? "translate-y-[7px] rotate-45" : ""
                )}
              />
              <span
                className={cn(
                  "block w-5 h-px bg-[var(--color-star-white)] transition-all duration-300",
                  menuOpen ? "opacity-0 scale-x-0" : ""
                )}
              />
              <span
                className={cn(
                  "block w-5 h-px bg-[var(--color-star-white)] transition-all duration-300",
                  menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[rgba(5,6,8,0.95)] backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col items-center justify-center h-full gap-2">
              {MOBILE_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: 24 }}
                  transition={{
                    duration: 0.4,
                    delay: shouldReduceMotion ? 0 : i * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block text-3xl font-editorial font-light text-[var(--color-star-white)] hover:text-[var(--color-supernova-gold)] transition-colors duration-200 py-2"
                    style={{ letterSpacing: "0.05em" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
