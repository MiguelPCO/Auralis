// components/sections/WhatIsAuralis.tsx
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { fadeInUp, slideInRight } from "@/lib/animations";
import { BRAND } from "@/lib/images";

const SPECS = [
  { label: "Marco", value: "Aluminio anodizado / Nogal premium" },
  { label: "Luz", value: "LED CRI 90+ · 2700K–4000K" },
  { label: "Control", value: "Dimmer integrado" },
  { label: "Grosor", value: "35–55 mm" },
  { label: "Alimentación", value: "24 V DC certificado" },
  { label: "Garantía", value: "2–3 años" },
];

export function WhatIsAuralis() {
  return (
    <section className="py-32 max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <ScrollReveal className="mb-6">
            <EyebrowTag>Qué es AURALIS</EyebrowTag>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2
              className="font-editorial text-5xl md:text-6xl font-light text-[var(--color-star-white)] leading-[1.05] mb-8"
              style={{ letterSpacing: "-0.01em" }}
            >
              Un cuadro.
              <br />
              <span className="text-[var(--color-lunar-silver)]">
                Una ventana
              </span>
              <br />a otro lugar.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-[var(--color-lunar-silver)] text-base leading-relaxed mb-8 max-w-md">
              AURALIS combina arte mural, impresión premium, microperforaciones
              de luz y un sistema LED trasero regulable. Apagado, funciona como
              una obra decorativa. Encendido, revela profundidad, estrellas y
              atmósfera.
            </p>
          </ScrollReveal>

          <StaggerContainer staggerChildren={0.05} className="space-y-2">
            {SPECS.map((spec) => (
              <ScrollReveal key={spec.label} variants={fadeInUp}>
                <div className="flex justify-between items-center py-2 border-b border-[var(--color-border-subtle)]">
                  <span
                    className="text-xs uppercase tracking-[0.15em] text-[var(--color-lunar-silver)]"
                    style={{ fontFamily: "var(--font-mono)", opacity: 0.7 }}
                  >
                    {spec.label}
                  </span>
                  <span
                    className="text-xs text-[var(--color-star-white)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {spec.value}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </StaggerContainer>
        </div>

        <ScrollReveal variants={slideInRight} delay={0.15}>
          <div className="card-shell">
            <div className="card-inner aspect-[3/4] relative overflow-hidden bg-[#080d1a]">
              <Image
                src={BRAND.productoEncendido}
                alt="Pieza AURALIS encendida — arte mural retroiluminado"
                fill
                className="object-cover"
                sizes="(max-width:768px) 100vw, 50vw"
              />
              {/* Subtle frame vignette */}
              <div className="absolute inset-0 pointer-events-none" style={{
                boxShadow: "inset 0 0 60px rgba(0,0,0,0.5)"
              }} />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
