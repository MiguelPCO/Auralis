// components/sections/CustomSkyTeaser.tsx
import Link from "next/link";
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { BRAND } from "@/lib/images";

export function CustomSkyTeaser() {
  return (
    <section className="py-32 max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Visual preview */}
        <ScrollReveal className="order-2 md:order-1">
          <div className="card-shell max-w-sm mx-auto">
            <div className="card-inner aspect-[3/4] relative overflow-hidden bg-[#080d1a]">
              <Image
                src={BRAND.campanaNightChose}
                alt="Custom Sky — El cielo de una noche importante"
                fill
                className="object-cover"
                sizes="(max-width:768px) 100vw, 384px"
              />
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
