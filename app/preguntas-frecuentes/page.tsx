// app/preguntas-frecuentes/page.tsx
import type { Metadata } from "next";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Preguntas frecuentes — AURALIS",
  description:
    "Respuestas a las dudas más frecuentes sobre los cuadros retroiluminados AURALIS y formulario de contacto.",
};

export default function PreguntasFrecuentesPage() {
  return (
    <div style={{ minHeight: "100dvh" }}>
      {/* ─── Header ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-8 max-w-4xl mx-auto px-6">
        <div className="pointer-events-none absolute -top-20 -left-32 w-[600px] h-[500px]" style={{ background: 'radial-gradient(circle at center, rgba(103,199,212,0.06) 0%, transparent 65%)' }} />
        <ScrollReveal className="mb-4">
          <EyebrowTag accent>Ayuda</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1
            className="font-editorial text-5xl md:text-7xl font-light text-[var(--color-star-white)] leading-tight mt-4 max-w-2xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            Preguntas{" "}
            <em className="italic text-[var(--color-supernova-gold)]">
              frecuentes
            </em>
            .
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-[var(--color-lunar-silver)] text-base mt-6 max-w-xl leading-relaxed">
            Todo lo que necesitas saber sobre los cuadros retroiluminados
            AURALIS, pedidos, envíos y garantías.
          </p>
        </ScrollReveal>
      </section>

      {/* ─── FAQ Accordion ───────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-4xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal className="mb-10">
          <EyebrowTag>FAQ</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <FaqAccordion />
        </ScrollReveal>
      </section>

      {/* ─── Contact Form ────────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-4xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal className="mb-4">
          <EyebrowTag>Contacto</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] leading-tight mt-4 mb-10"
            style={{ letterSpacing: "-0.01em" }}
          >
            ¿No encuentras lo que
            <br />
            <span className="text-[var(--color-lunar-silver)]">buscas?</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <p className="text-[var(--color-lunar-silver)] text-base mb-10 max-w-xl leading-relaxed">
            Escríbenos y te respondemos en menos de 24 horas.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="max-w-2xl">
            <ContactForm />
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
