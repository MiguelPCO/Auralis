// app/como-funciona/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { LayersDiagram } from "@/components/ui/LayersDiagram";
import { BRAND } from "@/lib/images";

export const metadata: Metadata = {
  title: "Cómo funciona — AURALIS",
  description:
    "Descubre la tecnología detrás de los cuadros retroiluminados AURALIS: capas, materiales y proceso de fabricación.",
};

const PROCESS_STEPS = [
  {
    n: "01",
    title: "Elige tu cielo",
    desc: "Selecciona una colección o crea tu mapa estelar personalizado: fecha, lugar, temperatura de luz y tamaño de marco.",
    image: BRAND.configuradorDesktop,
    imageAlt: "Configurador Custom Sky AURALIS — escritorio",
  },
  {
    n: "02",
    title: "Fabricamos tu pieza",
    desc: "Imprimimos, ensamblamos y calibramos cada cuadro a mano en nuestro taller. Tiempo de producción: 5–8 días hábiles.",
    image: BRAND.cajaAbierta,
    imageAlt: "Pieza AURALIS en proceso de embalaje",
  },
  {
    n: "03",
    title: "Instala y disfruta",
    desc: "Llega listo para colgar con sistema de montaje incluido. Conecta, regula la intensidad y transforma tu espacio.",
    image: BRAND.productoInstalado,
    imageAlt: "Cuadro AURALIS instalado en pared",
  },
] as const;

const LIGHT_TEMPS = [
  {
    kelvin: "2700K",
    name: "Cálido",
    desc: "Tonos ámbar suaves. Ideal para dormitorios, salones y ambientes íntimos donde la luz crea calidez y calma.",
    swatch: "var(--color-supernova-gold)",
    swatchOpacity: 0.7,
  },
  {
    kelvin: "3000K",
    name: "Natural",
    desc: "Equilibrio entre calidez y claridad. El más versátil — acompaña tanto espacios de descanso como de trabajo.",
    swatch: "var(--color-warm-ivory)",
    swatchOpacity: 0.6,
  },
  {
    kelvin: "4000K",
    name: "Frío",
    desc: "Luz nítida y neutra. Potencia los detalles del arte, ideal para estudios, galerías y espacios con luz natural.",
    swatch: "var(--color-galaxy-cyan)",
    swatchOpacity: 0.55,
  },
] as const;

const LAYER_DESCRIPTIONS = [
  {
    label: "Marco",
    detail: "Aluminio anodizado o madera de nogal natural. 35–55 mm de profundidad, acabado mate.",
    accent: true,
  },
  {
    label: "Vidrio",
    detail: "Cristal templado de 4 mm con tratamiento antirreflejos. Protege sin distorsionar.",
    accent: false,
  },
  {
    label: "Impresión",
    detail: "Fine art o backlit film de alta resolución. Colores calibrados para retroiluminación.",
    accent: false,
  },
  {
    label: "Difusor",
    detail: "Panel acrílico mate que distribuye la luz de forma uniforme, eliminando puntos calientes.",
    accent: false,
  },
  {
    label: "Panel LED",
    detail: "LEDs CRI 90+ regulables. Sin parpadeo, eficiencia A++, vida útil superior a 50 000 h.",
    accent: true,
  },
] as const;

export default function ComoFuncionaPage() {
  return (
    <div style={{ minHeight: "100dvh" }}>
      {/* ─── Hero ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-20 max-w-7xl mx-auto px-6">
        <div className="pointer-events-none absolute -top-20 -left-32 w-[600px] h-[500px]" style={{ background: 'radial-gradient(circle at center, rgba(216,168,79,0.07) 0%, transparent 65%)' }} />
        <ScrollReveal className="mb-4">
          <EyebrowTag accent>Cómo funciona</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1
            className="font-editorial text-5xl md:text-7xl font-light text-[var(--color-star-white)] leading-tight mt-4 max-w-3xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            Arte que respira{" "}
            <em className="italic text-[var(--color-supernova-gold)]">luz.</em>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-[var(--color-lunar-silver)] text-lg mt-6 max-w-xl leading-relaxed">
            Cada cuadro AURALIS es una obra física retroiluminada — cinco capas
            de materiales de precisión que convierten una imagen en una fuente
            de luz atmosférica.
          </p>
        </ScrollReveal>
      </section>

      {/* ─── Layers Diagram ────────────────────────────────── */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: diagram */}
          <ScrollReveal>
            <div className="flex flex-col items-center gap-6">
              <EyebrowTag className="self-start">Tecnología en capas</EyebrowTag>
              <LayersDiagram />
            </div>
          </ScrollReveal>

          {/* Right: layer descriptions */}
          <ScrollReveal delay={0.15}>
            <div className="flex flex-col gap-5">
              {LAYER_DESCRIPTIONS.map((layer) => (
                <div
                  key={layer.label}
                  className="flex gap-4 p-4 rounded-xl border border-white/[0.14] bg-[var(--color-observatory-navy)]"
                >
                  <div className="shrink-0 mt-0.5">
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full mt-1"
                      style={{
                        backgroundColor: layer.accent
                          ? "var(--color-supernova-gold)"
                          : "var(--color-lunar-silver)",
                        opacity: layer.accent ? 1 : 0.5,
                      }}
                    />
                  </div>
                  <div>
                    <p
                      className="text-sm font-medium mb-1"
                      style={{
                        color: layer.accent
                          ? "var(--color-supernova-gold)"
                          : "var(--color-star-white)",
                        fontFamily: "var(--font-sans)",
                      }}
                    >
                      {layer.label}
                    </p>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: "var(--color-lunar-silver)" }}
                    >
                      {layer.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── 3-step process ────────────────────────────────── */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal className="mb-4">
          <EyebrowTag>El proceso</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] leading-tight mt-4 mb-14 max-w-xl"
            style={{ letterSpacing: "-0.01em" }}
          >
            De tu idea a la{" "}
            <span className="italic text-[var(--color-lunar-silver)]">pared</span>.
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--color-border)]">
          {PROCESS_STEPS.map((step) => (
            <ScrollReveal key={step.n} className="bg-[var(--color-space-black)] flex flex-col">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={step.image}
                  alt={step.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width:640px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-space-black)] opacity-60 pointer-events-none" />
              </div>
              <div className="p-8">
                <p
                  className="text-5xl font-light mb-6"
                  style={{ fontFamily: "var(--font-mono)", color: "rgba(216,168,79,0.35)" }}
                >
                  {step.n}
                </p>
                <h3 className="font-editorial text-xl font-medium text-[var(--color-star-white)] mb-3">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--color-lunar-silver)] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─── Light temperatures ────────────────────────────── */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal className="mb-4">
          <EyebrowTag>Temperatura de luz</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] leading-tight mt-4 mb-14 max-w-xl"
            style={{ letterSpacing: "-0.01em" }}
          >
            La luz que{" "}
            <em className="italic text-[var(--color-supernova-gold)]">decides</em>.
          </h2>
        </ScrollReveal>

        <ScrollReveal className="mb-10">
          <div className="relative w-full rounded-2xl overflow-hidden aspect-[21/9]">
            <Image
              src={BRAND.temperaturasLuz}
              alt="Temperaturas de luz AURALIS — 2700K, 3000K y 4000K"
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LIGHT_TEMPS.map((temp) => (
            <ScrollReveal key={temp.kelvin}>
              <div className="h-full p-6 rounded-2xl border border-white/[0.14] bg-[var(--color-observatory-navy)] flex flex-col gap-4">
                {/* Swatch */}
                <div
                  className="w-10 h-10 rounded-full"
                  style={{
                    backgroundColor: temp.swatch,
                    opacity: temp.swatchOpacity,
                    boxShadow: `0 0 20px 4px ${temp.swatch}`,
                  }}
                />
                {/* Kelvin label */}
                <p
                  className="text-2xl font-medium"
                  style={{
                    color: "var(--color-star-white)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {temp.kelvin}
                </p>
                {/* Name */}
                <p
                  className="text-sm font-medium -mt-2"
                  style={{ color: "var(--color-lunar-silver)" }}
                >
                  {temp.name}
                </p>
                {/* Description */}
                <p
                  className="text-sm leading-relaxed flex-1"
                  style={{ color: "var(--color-lunar-silver)", opacity: 0.75 }}
                >
                  {temp.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─── CTA ───────────────────────────────────────────── */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6 text-center border-t border-[var(--color-border)]">
        <ScrollReveal>
          <h2
            className="font-editorial text-4xl md:text-6xl font-light text-[var(--color-star-white)] leading-tight mb-6"
            style={{ letterSpacing: "-0.01em" }}
          >
            ¿Listo para crear
            <br />
            <em className="italic text-[var(--color-supernova-gold)]">
              tu pieza?
            </em>
          </h2>
          <p className="text-[var(--color-lunar-silver)] text-base mb-10 max-w-md mx-auto">
            Configura tu cuadro personalizado: elige el cielo, el tamaño y la
            temperatura de luz perfecta para tu espacio.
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
