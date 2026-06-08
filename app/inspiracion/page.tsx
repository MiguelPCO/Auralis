// app/inspiracion/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BRAND } from "@/lib/images";

export const metadata: Metadata = {
  title: "Inspiración — AURALIS en espacios reales",
  description:
    "Galería de inspiración: cuadros AURALIS en salones, dormitorios, estudios y espacios contract.",
};

const SPACES = [
  {
    title: "Salón",
    desc: "La pieza central que define el espacio",
    detail:
      "Una obra retroiluminada sobre el sofá convierte el salón en el punto de atención natural de toda la vivienda.",
    image: BRAND.salonPremium,
    imageAlt: "Cuadro AURALIS en salón premium",
  },
  {
    title: "Dormitorio",
    desc: "Una constelación sobre la cabecera",
    detail:
      "La luz ambiental tenue de un AURALIS sustituye a la mesita de noche. Despiertas bajo el mismo cielo todas las noches.",
    image: BRAND.dormitorio,
    imageAlt: "Cuadro AURALIS sobre cabecera de dormitorio",
  },
  {
    title: "Estudio / despacho",
    desc: "Concentración y serenidad",
    detail:
      "El arte con luz propia rompe la monotonía de la pantalla sin distraer. Un horizonte astronómico que acompañia el trabajo.",
    image: BRAND.oficinaEstudio,
    imageAlt: "Cuadro AURALIS en estudio u oficina",
  },
  {
    title: "Contract / hotel",
    desc: "Experiencias únicas para tus huéspedes",
    detail:
      "Cada habitación con su propio cielo. Los huéspedes recuerdan el espacio por la obra, no solo por la cama.",
    image: BRAND.hotelBoutique,
    imageAlt: "Cuadro AURALIS en hotel boutique",
  },
] as const;

export default function InspiracionPage() {
  return (
    <div style={{ minHeight: "100dvh" }}>
      {/* ─── Hero ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-20 max-w-7xl mx-auto px-6">
        <div className="pointer-events-none absolute -top-20 -left-32 w-[600px] h-[500px]" style={{ background: 'radial-gradient(circle at center, rgba(216,168,79,0.07) 0%, transparent 65%)' }} />
        <ScrollReveal className="mb-4">
          <EyebrowTag accent>Inspiración</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1
            className="font-editorial text-5xl md:text-7xl font-light text-[var(--color-star-white)] leading-tight mt-4 max-w-3xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            Tu espacio,{" "}
            <em className="italic text-[var(--color-supernova-gold)]">
              transformado.
            </em>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-[var(--color-lunar-silver)] text-lg mt-6 max-w-xl leading-relaxed">
            Un AURALIS no decora una habitación: la redefine. Cada espacio
            tiene su escala, su temperatura de luz, su momento.
          </p>
        </ScrollReveal>
      </section>

      {/* ─── Space categories ──────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal className="mb-4">
          <EyebrowTag>Espacios</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] leading-tight mt-4 mb-14 max-w-xl"
            style={{ letterSpacing: "-0.01em" }}
          >
            Arte que encaja en{" "}
            <em className="italic text-[var(--color-lunar-silver)]">
              cualquier contexto.
            </em>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {SPACES.map((space) => (
            <ScrollReveal key={space.title}>
              <div className="rounded-2xl border border-white/[0.14] bg-[var(--color-observatory-navy)] overflow-hidden flex flex-col">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={space.image}
                    alt={space.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width:640px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <h3
                    className="font-editorial text-2xl font-light text-[var(--color-star-white)]"
                    style={{ letterSpacing: "-0.01em" }}
                  >
                    {space.title}
                  </h3>
                  <p
                    className="text-xs uppercase tracking-widest"
                    style={{
                      color: "var(--color-supernova-gold)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {space.desc}
                  </p>
                  <p className="text-sm text-[var(--color-lunar-silver)] leading-relaxed">
                    {space.detail}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─── Quote block ───────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center">
            <blockquote
              className="font-editorial text-3xl md:text-4xl font-light italic text-[var(--color-star-white)] leading-snug mb-6"
              style={{ letterSpacing: "-0.01em" }}
            >
              &ldquo;La luz no ilumina el arte. La luz es el arte.&rdquo;
            </blockquote>
            <p
              className="text-xs uppercase tracking-widest text-[var(--color-lunar-silver)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              — AURALIS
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
            Imagina el tuyo{" "}
            <em className="italic text-[var(--color-supernova-gold)]">ahora.</em>
          </h2>
          <p className="text-[var(--color-lunar-silver)] text-base mb-10 max-w-md mx-auto">
            Elige el espacio, el tamaño y la temperatura de luz. Nosotros
            hacemos el resto.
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
