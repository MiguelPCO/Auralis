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
      <section className="py-40 text-center max-w-7xl mx-auto px-6">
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
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] font-medium hover:bg-[#e8b85a] transition-colors duration-200"
          >
            Explorar colecciones
          </a>
          <a
            href="/personaliza-tu-cielo"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[var(--color-border)] text-[var(--color-star-white)] hover:border-[var(--color-lunar-silver)] transition-colors duration-200"
          >
            Personalizar mi cielo
          </a>
        </div>
      </section>
    </>
  );
}
