// app/sobre-auralis/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BRAND } from "@/lib/images";

export const metadata: Metadata = {
  title: "Sobre AURALIS — Arte mural luminoso premium",
  description:
    "Conoce la historia y filosofía detrás de AURALIS, la firma de arte mural retroiluminado.",
};

const VALUES = [
  {
    name: "Precisión",
    desc: "Cada capa, cada junta, cada LED calibrado con tolerancias de taller.",
  },
  {
    name: "Emoción",
    desc: "Arte que activa recuerdos, marca momentos y transforma espacios en experiencias.",
  },
  {
    name: "Permanencia",
    desc: "Materiales y pigmentos diseñados para durar más que cualquier tendencia.",
  },
] as const;

export default function SobreAuralisPage() {
  return (
    <div style={{ minHeight: "100dvh" }}>
      {/* ─── Hero ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-20 max-w-7xl mx-auto px-6">
        <div className="pointer-events-none absolute -top-20 -left-32 w-[600px] h-[500px]" style={{ background: 'radial-gradient(circle at center, rgba(216,168,79,0.07) 0%, transparent 65%)' }} />
        <ScrollReveal className="mb-4">
          <EyebrowTag accent>Sobre AURALIS</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1
            className="font-editorial text-5xl md:text-7xl font-light text-[var(--color-star-white)] leading-tight mt-4 max-w-3xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            La luz como{" "}
            <em className="italic text-[var(--color-supernova-gold)]">
              lenguaje.
            </em>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-[var(--color-lunar-silver)] text-lg mt-6 max-w-xl leading-relaxed">
            AURALIS nació de la convicción de que el arte y la arquitectura no
            son categorías separadas. Cuando la luz forma parte de la obra, el
            espacio entero cobra vida.
          </p>
        </ScrollReveal>
      </section>

      {/* ─── Story ─────────────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 border-t border-[var(--color-border)]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <ScrollReveal>
            <EyebrowTag className="mb-6">Nuestro origen</EyebrowTag>
            <h2
              className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] leading-tight mb-8"
              style={{ letterSpacing: "-0.01em" }}
            >
              Arte hecho con{" "}
              <em className="italic text-[var(--color-lunar-silver)]">
                precisión de ingeniería.
              </em>
            </h2>
            <div className="card-shell">
              <div className="card-inner aspect-[4/3] relative overflow-hidden bg-[#080d1a]">
                <Image
                  src={BRAND.campanaEditorial}
                  alt="Campaña editorial AURALIS — obra retroiluminada"
                  fill
                  className="object-cover"
                  sizes="(max-width:1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="flex flex-col gap-6 text-[var(--color-lunar-silver)] text-base leading-relaxed">
              <p>
                AURALIS surgió en 2021 de la confluencia entre dos disciplinas:
                el amor por el arte fine art y la ingeniería de iluminación
                arquitectónica. Sus fundadores, frustrados por el gap entre la
                obra gráfica y el contexto espacial donde vive, empezaron a
                experimentar con retroiluminación en talleres de Madrid.
              </p>
              <p>
                El resultado fue un sistema de cinco capas —marco, vidrio,
                impresión, difusor y panel LED— que convierte cualquier imagen
                astronómica o artística en una fuente de luz propia. No un
                cuadro con iluminación encima: una obra que emite.
              </p>
              <p>
                Hoy fabricamos cada pieza a mano en Europa, con materiales
                certificados y procesos de control de calidad heredados de la
                industria museística. Cada AURALIS es numerado y lleva la firma
                del artesano que lo ensamblό.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ─── Values ────────────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal className="mb-4">
          <EyebrowTag>Valores</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] leading-tight mt-4 mb-14 max-w-xl"
            style={{ letterSpacing: "-0.01em" }}
          >
            Lo que nos{" "}
            <em className="italic text-[var(--color-supernova-gold)]">guía.</em>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--color-border)]">
          {VALUES.map((value) => (
            <ScrollReveal key={value.name} className="bg-[var(--color-space-black)] p-8">
              <h3
                className="font-editorial text-2xl font-light text-[var(--color-star-white)] mb-3"
                style={{ letterSpacing: "-0.01em" }}
              >
                {value.name}
              </h3>
              <p className="text-sm text-[var(--color-lunar-silver)] leading-relaxed">
                {value.desc}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─── CTA ───────────────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 text-center border-t border-[var(--color-border)]">
        <ScrollReveal>
          <h2
            className="font-editorial text-4xl md:text-6xl font-light text-[var(--color-star-white)] leading-tight mb-6"
            style={{ letterSpacing: "-0.01em" }}
          >
            Crea tu{" "}
            <em className="italic text-[var(--color-supernova-gold)]">pieza.</em>
          </h2>
          <p className="text-[var(--color-lunar-silver)] text-base mb-10 max-w-md mx-auto">
            Diseña un mapa estelar único con la fecha y lugar que más importan.
            Tu historia, convertida en luz.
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
