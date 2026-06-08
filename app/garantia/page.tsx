// app/garantia/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BRAND } from "@/lib/images";

export const metadata: Metadata = {
  title: "Garantía — AURALIS",
  description:
    "Garantía de 2 a 3 años en todos los cuadros AURALIS. Cobertura del panel LED, electrónica y fabricación.",
};

const WARRANTY_ITEMS = [
  {
    component: "Panel LED",
    coverage: "3 años",
    detail: "Defectos de fabricación, pérdida de uniformidad superior al 15 %, fallos electrónicos.",
    accent: true,
  },
  {
    component: "Marco y estructura",
    coverage: "3 años",
    detail: "Deformaciones, fallos en el sistema de montaje incluido y defectos de anodizado.",
    accent: false,
  },
  {
    component: "Impresión",
    coverage: "2 años",
    detail: "Desvanecimiento superior al 10 % en condiciones normales de interior, burbujas o separaciones.",
    accent: false,
  },
  {
    component: "Vidrio y difusor",
    coverage: "2 años",
    detail: "Roturas en transporte certificadas con fotos en 48 h desde la recepción.",
    accent: true,
  },
] as const;

export default function GarantiaPage() {
  return (
    <div style={{ minHeight: "100dvh" }}>
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <ScrollReveal className="mb-4">
          <EyebrowTag accent>Garantía</EyebrowTag>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h1
            className="font-editorial text-5xl md:text-6xl font-light text-[var(--color-star-white)] mt-4 mb-4"
            style={{ letterSpacing: "-0.01em" }}
          >
            Construido para{" "}
            <em className="italic text-[var(--color-supernova-gold)]">durar.</em>
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="text-[var(--color-lunar-silver)] text-base leading-relaxed max-w-xl mb-16">
            Cada pieza AURALIS pasa un control de calidad antes de salir del
            taller. Si algo falla, estamos aquí. Garantía de 2 a 3 años según
            componente, con soporte directo sin intermediarios.
          </p>
        </ScrollReveal>

        {/* Product detail image */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
          <ScrollReveal>
            <div className="card-shell">
              <div className="card-inner aspect-[4/3] relative overflow-hidden bg-[#080d1a]">
                <Image
                  src={BRAND.detalleEsquina}
                  alt="Detalle esquina marco AURALIS — acabado premium"
                  fill
                  className="object-cover"
                  sizes="(max-width:640px) 100vw, 50vw"
                />
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="card-shell">
              <div className="card-inner aspect-[4/3] relative overflow-hidden bg-[#080d1a]">
                <Image
                  src={BRAND.vistaLateral}
                  alt="Vista lateral cuadro AURALIS — grosor y construcción"
                  fill
                  className="object-cover"
                  sizes="(max-width:640px) 100vw, 50vw"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Coverage table */}
        <section className="mb-16 border-t border-[var(--color-border)] pt-16">
          <ScrollReveal className="mb-8">
            <EyebrowTag>Cobertura</EyebrowTag>
            <h2
              className="font-editorial text-3xl font-light text-[var(--color-star-white)] mt-4 mb-8"
              style={{ letterSpacing: "-0.01em" }}
            >
              Qué cubre la garantía.
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {WARRANTY_ITEMS.map((item) => (
              <ScrollReveal key={item.component}>
                <div className="h-full p-6 rounded-2xl border border-white/[0.14] bg-[var(--color-observatory-navy)] flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <h3
                      className="font-editorial text-xl font-light"
                      style={{ color: item.accent ? "var(--color-supernova-gold)" : "var(--color-star-white)" }}
                    >
                      {item.component}
                    </h3>
                    <span
                      className="text-sm font-medium px-3 py-1 rounded-full border"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: item.accent ? "var(--color-supernova-gold)" : "var(--color-lunar-silver)",
                        borderColor: item.accent ? "rgba(216,168,79,0.3)" : "rgba(255,255,255,0.14)",
                      }}
                    >
                      {item.coverage}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--color-lunar-silver)] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Exclusions */}
        <section className="mb-16 border-t border-[var(--color-border)] pt-16">
          <ScrollReveal>
            <EyebrowTag className="mb-4">Exclusiones</EyebrowTag>
            <h2
              className="font-editorial text-3xl font-light text-[var(--color-star-white)] mt-4 mb-4"
              style={{ letterSpacing: "-0.01em" }}
            >
              Qué no cubre la garantía.
            </h2>
            <ul className="text-sm text-[var(--color-lunar-silver)] space-y-2 max-w-2xl leading-relaxed list-disc list-inside">
              <li>Daños por caída o impacto después de la instalación.</li>
              <li>Daños causados por humedad, exposición directa al sol o temperaturas extremas.</li>
              <li>Uso en exteriores (los cuadros están diseñados para interiores).</li>
              <li>Modificaciones o reparaciones realizadas por terceros no autorizados.</li>
              <li>Desgaste estético normal (pequeñas marcas de uso).</li>
            </ul>
          </ScrollReveal>
        </section>

        {/* How to claim */}
        <section className="border-t border-[var(--color-border)] pt-16">
          <ScrollReveal>
            <EyebrowTag className="mb-4">Reclamaciones</EyebrowTag>
            <h2
              className="font-editorial text-3xl font-light text-[var(--color-star-white)] mt-4 mb-4"
              style={{ letterSpacing: "-0.01em" }}
            >
              Cómo ejercer la garantía.
            </h2>
            <p className="text-sm text-[var(--color-lunar-silver)] leading-relaxed max-w-2xl mb-6">
              Escríbenos a{" "}
              <a href="mailto:hola@auralis.studio" className="text-[var(--color-supernova-gold)] hover:underline">
                hola@auralis.studio
              </a>{" "}
              con tu número de pedido y fotos del defecto. Respondemos en 24–48
              h laborables y gestionamos la reparación o sustitución sin coste
              adicional dentro del período de garantía.
            </p>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] font-medium text-sm hover:bg-[#e8b85a] transition-colors duration-200"
            >
              Contactar soporte
            </Link>
          </ScrollReveal>
        </section>
      </div>
    </div>
  );
}
