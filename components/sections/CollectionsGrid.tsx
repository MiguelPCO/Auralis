// components/sections/CollectionsGrid.tsx
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { fadeInUp } from "@/lib/animations";

const COLLECTIONS = [
  {
    slug: "deep-space",
    name: "Deep Space",
    desc: "Galaxias, nebulosas y estrellas profundas.",
    accent: "#67c7d4",
    rgb: "103,199,212",
  },
  {
    slug: "lunar",
    name: "Lunar",
    desc: "Superficies lunares, fases y eclipses.",
    accent: "#b9bdc6",
    rgb: "185,189,198",
  },
  {
    slug: "constellation",
    name: "Constellation",
    desc: "Mapas estelares y constelaciones.",
    accent: "#d8a84f",
    rgb: "216,168,79",
  },
  {
    slug: "ocean-light",
    name: "Ocean Light",
    desc: "Bioluminiscencia y océano profundo.",
    accent: "#67c7d4",
    rgb: "103,199,212",
  },
  {
    slug: "custom-sky",
    name: "Custom Sky",
    desc: "El cielo de una noche importante.",
    accent: "#a64d78",
    rgb: "166,77,120",
  },
];

export function CollectionsGrid() {
  return (
    <section className="py-32 bg-[var(--color-observatory-navy)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-16">
          <div>
            <ScrollReveal className="mb-4">
              <EyebrowTag>Colecciones</EyebrowTag>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2
                className="font-editorial text-5xl md:text-6xl font-light text-[var(--color-star-white)] leading-tight"
                style={{ letterSpacing: "-0.01em" }}
              >
                Universos de luz.
              </h2>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2} className="hidden md:block">
            <Link
              href="/colecciones"
              className="text-sm text-[var(--color-lunar-silver)] hover:text-[var(--color-star-white)] transition-colors duration-200"
              style={{ letterSpacing: "0.08em" }}
            >
              Ver todas →
            </Link>
          </ScrollReveal>
        </div>

        <StaggerContainer
          staggerChildren={0.07}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {COLLECTIONS.map((col, index) => (
            <ScrollReveal
              key={col.slug}
              variants={fadeInUp}
              className={index < 2 ? "md:col-span-1" : ""}
            >
              <Link href={`/colecciones/${col.slug}`} className="group block">
                <div className="card-shell">
                  <div
                    className={`card-inner relative flex flex-col justify-end p-6 ${index < 2 ? "aspect-[4/3]" : "aspect-square"}`}
                    style={{
                      background: `linear-gradient(135deg, var(--color-observatory-navy) 0%, rgba(${col.rgb},0.08) 100%)`,
                    }}
                  >
                    <div
                      className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-700"
                      style={{
                        background: `radial-gradient(ellipse 60% 60% at 70% 30%, ${col.accent} 0%, transparent 70%)`,
                      }}
                    />
                    <div className="relative z-10">
                      <p
                        className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-lunar-silver)] mb-1"
                        style={{ fontFamily: "var(--font-mono)", opacity: 0.6 }}
                      >
                        Colección
                      </p>
                      <h3 className="font-editorial text-2xl font-medium text-[var(--color-star-white)] mb-1">
                        {col.name}
                      </h3>
                      <p className="text-sm text-[var(--color-lunar-silver)]">
                        {col.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </StaggerContainer>

        <ScrollReveal delay={0.3} className="mt-8 text-center md:hidden">
          <Link
            href="/colecciones"
            className="text-sm text-[var(--color-lunar-silver)] hover:text-[var(--color-star-white)] transition-colors"
          >
            Ver todas las colecciones →
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
