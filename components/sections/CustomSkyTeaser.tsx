// components/sections/CustomSkyTeaser.tsx
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { EyebrowTag } from "@/components/ui/EyebrowTag";

export function CustomSkyTeaser() {
  return (
    <section className="py-32 max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Visual preview */}
        <ScrollReveal className="order-2 md:order-1">
          <div className="card-shell max-w-sm mx-auto">
            <div className="card-inner aspect-square bg-[var(--color-observatory-navy)] relative overflow-hidden flex items-center justify-center">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 80% at 50% 50%, rgba(103,199,212,0.05) 0%, transparent 60%)",
                }}
              />
              <svg
                className="absolute inset-0 w-full h-full opacity-20"
                viewBox="0 0 300 300"
                aria-hidden="true"
              >
                {(
                  [
                    [150, 80, 180, 120],
                    [180, 120, 160, 160],
                    [160, 160, 130, 140],
                    [130, 140, 150, 80],
                    [200, 100, 220, 140],
                    [100, 200, 140, 220],
                  ] as [number, number, number, number][]
                ).map(([x1, y1, x2, y2], i) => (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#b9bdc6"
                    strokeWidth="0.5"
                  />
                ))}
                {(
                  [
                    [150, 80],
                    [180, 120],
                    [160, 160],
                    [130, 140],
                    [200, 100],
                    [220, 140],
                    [100, 200],
                    [140, 220],
                    [80, 100],
                    [240, 200],
                    [170, 230],
                    [60, 180],
                  ] as [number, number][]
                ).map(([cx, cy], i) => (
                  <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r={i < 4 ? 2 : 1.2}
                    fill="#f4f1e8"
                  />
                ))}
              </svg>
              <div className="relative z-10 text-center px-8">
                <p
                  className="text-xs text-[var(--color-lunar-silver)] mb-1"
                  style={{
                    fontFamily: "var(--font-mono)",
                    letterSpacing: "0.15em",
                    opacity: 0.7,
                  }}
                >
                  Madrid · 14.02.2024
                </p>
                <p
                  className="text-xs text-[var(--color-lunar-silver)]"
                  style={{
                    fontFamily: "var(--font-mono)",
                    letterSpacing: "0.1em",
                    opacity: 0.5,
                  }}
                >
                  40.4168° N · 3.7038° W
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Copy */}
        <div className="order-1 md:order-2">
          <ScrollReveal className="mb-4">
            <EyebrowTag accent>Custom Sky</EyebrowTag>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="font-editorial text-5xl md:text-6xl font-light text-[var(--color-star-white)] leading-[1.05] mb-6"
              style={{ letterSpacing: "-0.01em" }}
            >
              El cielo de una noche{" "}
              <em className="italic text-[var(--color-supernova-gold)]">
                importante.
              </em>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="text-[var(--color-lunar-silver)] text-base leading-relaxed mb-8 max-w-md">
              Elige una fecha, un lugar y un mensaje. AURALIS crea una pieza
              luminosa personalizada con el cielo exacto de ese momento.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <Link
              href="/personaliza-tu-cielo"
              className="group inline-flex items-center gap-2 px-7 py-4 rounded-full border border-[var(--color-border)] text-[var(--color-star-white)] text-sm hover:border-[var(--color-supernova-gold)] hover:bg-[rgba(216,168,79,0.06)] transition-all duration-300"
              style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
            >
              <span>Crear mi cielo</span>
              <span className="w-6 h-6 rounded-full border border-[var(--color-border)] flex items-center justify-center group-hover:border-[var(--color-supernova-gold)] transition-colors duration-300 text-xs">
                →
              </span>
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
