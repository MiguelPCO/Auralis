// app/materiales/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BRAND } from "@/lib/images";

export const metadata: Metadata = {
  title: "Materiales y calidad — AURALIS",
  description:
    "Descubre los materiales premium que componen cada pieza AURALIS: marcos, vidrios, paneles LED y papeles de alta resolución.",
};

const MATERIALS = [
  {
    name: "Marco de aluminio anodizado",
    detail:
      "Perfil de 30 mm en negro mate o acabado metálico cepillado. Anodizado en autoclave para resistencia a la corrosión, sin astillas ni deformaciones con el tiempo.",
    accent: false,
  },
  {
    name: "Vidrio antirreflejos",
    detail:
      "Tratamiento sol-gel de baja reflexión. Transmitancia del 99 %, protección UV hasta 380 nm. El arte se ve exactamente igual con luz encendida o apagada.",
    accent: true,
  },
  {
    name: "Impresión giclée",
    detail:
      "Resolución 300 dpi sobre papel fine art o backlit film de 200 g/m². Pigmentos de archivo con una vida útil estimada superior a 100 años en condiciones de interior.",
    accent: false,
  },
  {
    name: "Panel LED uniforme",
    detail:
      "Distribución homogénea de luz sin puntos calientes ni sombras. Disponible en tres temperaturas (2700 K, 3000 K, 4000 K), regulable desde 10 % hasta 100 %, CRI ≥ 92.",
    accent: true,
  },
] as const;

export default function MaterialesPage() {
  return (
    <div style={{ minHeight: "100dvh" }}>
      {/* ─── Hero ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-20 max-w-7xl mx-auto px-6">
        <div className="pointer-events-none absolute -top-20 -left-32 w-[600px] h-[500px]" style={{ background: 'radial-gradient(circle at center, rgba(103,199,212,0.06) 0%, transparent 65%)' }} />
        <ScrollReveal className="mb-4">
          <EyebrowTag accent>Materiales</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1
            className="font-editorial text-5xl md:text-7xl font-light text-[var(--color-star-white)] leading-tight mt-4 max-w-3xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            Cada detalle{" "}
            <em className="italic text-[var(--color-supernova-gold)]">importa.</em>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-[var(--color-lunar-silver)] text-lg mt-6 max-w-xl leading-relaxed">
            Un cuadro AURALIS es la suma de cinco capas de materiales
            seleccionados con criterio museístico. Sin compromisos en ninguno
            de ellos.
          </p>
        </ScrollReveal>
      </section>

      {/* ─── Material board visual ─────────────────────────── */}
      <section className="py-8 max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="card-shell col-span-2">
              <div className="card-inner aspect-[16/9] relative overflow-hidden bg-[#080d1a]">
                <Image src={BRAND.materialBoard} alt="Material board AURALIS — muestras de acabado" fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
              </div>
            </div>
            <div className="card-shell">
              <div className="card-inner aspect-square relative overflow-hidden bg-[#080d1a]">
                <Image src={BRAND.macroMicroperf} alt="Macro microperforaciones AURALIS" fill className="object-cover" sizes="(max-width:768px) 50vw, 25vw" />
              </div>
            </div>
            <div className="card-shell">
              <div className="card-inner aspect-square relative overflow-hidden bg-[#080d1a]">
                <Image src={BRAND.detalleEsquina} alt="Detalle esquina marco AURALIS" fill className="object-cover" sizes="(max-width:768px) 50vw, 25vw" />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ─── Materials grid ────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal className="mb-4">
          <EyebrowTag>Componentes</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] leading-tight mt-4 mb-14 max-w-xl"
            style={{ letterSpacing: "-0.01em" }}
          >
            Cuatro materiales,{" "}
            <em className="italic text-[var(--color-lunar-silver)]">
              una obra.
            </em>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MATERIALS.map((mat) => (
            <ScrollReveal key={mat.name}>
              <div className="h-full p-8 rounded-2xl border border-white/[0.14] bg-[var(--color-observatory-navy)] flex flex-col gap-4">
                <div
                  className="w-8 h-0.5 rounded-full"
                  style={{
                    backgroundColor: mat.accent
                      ? "var(--color-supernova-gold)"
                      : "var(--color-lunar-silver)",
                    opacity: mat.accent ? 1 : 0.4,
                  }}
                />
                <h3
                  className="font-editorial text-xl font-light leading-snug"
                  style={{
                    color: mat.accent
                      ? "var(--color-supernova-gold)"
                      : "var(--color-star-white)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {mat.name}
                </h3>
                <p className="text-sm text-[var(--color-lunar-silver)] leading-relaxed flex-1">
                  {mat.detail}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─── Process visual ────────────────────────────────── */}
      <section className="py-8 max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="relative w-full rounded-2xl overflow-hidden aspect-[21/9]">
            <Image
              src={BRAND.carruselMateriales}
              alt="Materiales y proceso de fabricación AURALIS"
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </ScrollReveal>
      </section>

      {/* ─── Certifications ────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal>
          <div className="max-w-2xl">
            <EyebrowTag className="mb-6">Calidad</EyebrowTag>
            <h2
              className="font-editorial text-3xl md:text-4xl font-light text-[var(--color-star-white)] leading-tight mt-4 mb-6"
              style={{ letterSpacing: "-0.01em" }}
            >
              Fabricación artesanal en Europa.
            </h2>
            <p className="text-[var(--color-lunar-silver)] text-base leading-relaxed">
              Cada pieza AURALIS se ensambla a mano en nuestro taller. El
              proceso de control de calidad incluye verificación de uniformidad
              lumínica, revisión de impresión en cámara UV y prueba de sellado
              del marco. Cada cuadro es único y lleva un número de serie grabado
              en el reverso, junto a la firma del artesano responsable.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* ─── CTA ───────────────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 text-center border-t border-[var(--color-border)]">
        <ScrollReveal>
          <h2
            className="font-editorial text-4xl md:text-6xl font-light text-[var(--color-star-white)] leading-tight mb-6"
            style={{ letterSpacing: "-0.01em" }}
          >
            Siente la{" "}
            <em className="italic text-[var(--color-supernova-gold)]">diferencia.</em>
          </h2>
          <p className="text-[var(--color-lunar-silver)] text-base mb-10 max-w-md mx-auto">
            Elige tu tamaño, acabado y temperatura de luz. Cada detalle que has
            leído aquí estará en tu pieza.
          </p>
          <Link
            href="/personaliza-tu-cielo"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] font-medium hover:bg-[#e8b85a] transition-colors duration-200"
          >
            Personaliza tu cielo
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
