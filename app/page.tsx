// app/page.tsx — final Home page
import { Hero } from "@/components/sections/Hero";
import { WhatIsAuralis } from "@/components/sections/WhatIsAuralis";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { CollectionsGrid } from "@/components/sections/CollectionsGrid";
import { CustomSkyTeaser } from "@/components/sections/CustomSkyTeaser";
import { TrustModule } from "@/components/sections/TrustModule";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatIsAuralis />
      <BeforeAfterSection />
      <HowItWorks />
      <CollectionsGrid />
      <CustomSkyTeaser />
      <TrustModule />
      <section className="relative py-40 text-center overflow-hidden">
        {/* Atmospheric BG */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 70% 60% at 50% 50%, rgba(216,168,79,0.07) 0%, transparent 65%),
              radial-gradient(ellipse 40% 40% at 20% 60%, rgba(103,199,212,0.05) 0%, transparent 55%),
              radial-gradient(ellipse 35% 35% at 80% 35%, rgba(166,77,120,0.05) 0%, transparent 55%)
            `,
          }}
        />
        {/* Faint horizontal rule top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6">
          <p
            className="text-[9px] uppercase tracking-[0.3em] text-[var(--color-lunar-silver)] opacity-50 mb-8"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            AURALIS · Arte mural luminoso
          </p>
          <h2
            className="font-editorial text-5xl md:text-7xl font-light text-[var(--color-star-white)] mb-8 leading-tight"
            style={{ letterSpacing: "-0.01em" }}
          >
            Elige la luz que quieres
            <br />
            <em className="italic text-[var(--color-supernova-gold)]">
              ver cada noche.
            </em>
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/colecciones"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] font-medium hover:bg-[#e8b85a] transition-colors duration-200 active:scale-[0.98]"
            >
              Explorar colecciones
              <span className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">↗</span>
            </a>
            <a
              href="/personaliza-tu-cielo"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[var(--color-border)] text-[var(--color-star-white)] hover:border-[var(--color-lunar-silver)] hover:bg-white/5 transition-all duration-200"
            >
              Personalizar mi cielo
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
