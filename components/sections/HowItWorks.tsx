// components/sections/HowItWorks.tsx
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { fadeInUp } from "@/lib/animations";

const STEPS = [
  {
    n: "01",
    title: "Lámina artística",
    desc: "Impresión fine art o backlit film de alta definición con acabado mate premium.",
  },
  {
    n: "02",
    title: "Microperforaciones",
    desc: "Puntos de paso de luz seleccionados por láser: estrellas, constelaciones, detalles.",
  },
  {
    n: "03",
    title: "Luz trasera LED",
    desc: "Panel LED regulable CRI 90+. Estable, eficiente, sin parpadeo.",
  },
  {
    n: "04",
    title: "Marco físico premium",
    desc: "Aluminio anodizado o nogal. 35–55 mm de profundidad. Instalación incluida.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-32 max-w-7xl mx-auto px-6">
      <div className="mb-16">
        <ScrollReveal className="mb-4">
          <EyebrowTag>Cómo funciona</EyebrowTag>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2
            className="font-editorial text-5xl md:text-6xl font-light text-[var(--color-star-white)] leading-tight max-w-xl"
            style={{ letterSpacing: "-0.01em" }}
          >
            La luz no se añade.{" "}
            <span className="italic text-[var(--color-lunar-silver)]">
              La revela.
            </span>
          </h2>
        </ScrollReveal>
      </div>

      <StaggerContainer
        staggerChildren={0.1}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--color-border)]"
      >
        {STEPS.map((step) => (
          <ScrollReveal
            key={step.n}
            variants={fadeInUp}
            className="bg-[var(--color-space-black)] p-8"
          >
            <p
              className="text-5xl font-light text-[var(--color-graphite-matter)] mb-6"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {step.n}
            </p>
            <h3 className="font-editorial text-xl font-medium text-[var(--color-star-white)] mb-3">
              {step.title}
            </h3>
            <p className="text-sm text-[var(--color-lunar-silver)] leading-relaxed">
              {step.desc}
            </p>
          </ScrollReveal>
        ))}
      </StaggerContainer>
    </section>
  );
}
