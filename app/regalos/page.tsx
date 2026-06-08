// app/regalos/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BRAND } from "@/lib/images";

export const metadata: Metadata = {
  title: "Regalos únicos — AURALIS",
  description:
    "Regala una pieza de arte mural personalizada. El mapa del cielo de una noche especial.",
};

const OCCASIONS = [
  {
    title: "Boda",
    desc: "El cielo exacto de la noche en que todo cambió. Una pieza que cuelga para siempre en su hogar.",
    image: BRAND.campanaOffOn,
    imageAlt: "Mapa estelar AURALIS para regalo de boda",
  },
  {
    title: "Nacimiento",
    desc: "Las estrellas que brillaban el primer día de su vida. Un regalo que crece con quien lo recibe.",
    image: BRAND.habitacionInfantil,
    imageAlt: "Cuadro AURALIS en habitación infantil",
  },
  {
    title: "Aniversario",
    desc: "Revive la noche del primer beso o la primera cita. Arte que recuerda por qué importa.",
    image: BRAND.campanaNightChose,
    imageAlt: "Mapa del cielo de una noche importante — AURALIS",
  },
  {
    title: "Cumpleaños",
    desc: "El cielo de su noche favorita, elegida por quien mejor lo conoce. Personal e irrepetible.",
    image: BRAND.productoEncendido,
    imageAlt: "Pieza AURALIS encendida — regalo de cumpleaños",
  },
] as const;

export default function RegalosPage() {
  return (
    <div style={{ minHeight: "100dvh" }}>
      {/* ─── Hero ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-20 max-w-7xl mx-auto px-6">
        <div className="pointer-events-none absolute -top-20 -left-32 w-[600px] h-[500px]" style={{ background: 'radial-gradient(circle at center, rgba(166,77,120,0.07) 0%, transparent 65%)' }} />
        <ScrollReveal className="mb-4">
          <EyebrowTag accent>Regalos</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1
            className="font-editorial text-5xl md:text-7xl font-light text-[var(--color-star-white)] leading-tight mt-4 max-w-3xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            El regalo que no{" "}
            <em className="italic text-[var(--color-supernova-gold)]">
              olvidarán.
            </em>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-[var(--color-lunar-silver)] text-lg mt-6 max-w-xl leading-relaxed">
            Un mapa estelar personalizado captura el cielo exacto de un momento
            único. No hay otro regalo igual porque no hay otra noche igual.
          </p>
        </ScrollReveal>
      </section>

      {/* ─── Packaging visual ──────────────────────────────── */}
      <section className="py-8 max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="relative w-full rounded-2xl overflow-hidden aspect-[21/9]">
            <Image
              src={BRAND.packagingRegalo}
              alt="Embalaje especial AURALIS para regalo"
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-8">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-lunar-silver)] opacity-60" style={{ fontFamily: "var(--font-mono)" }}>
                Embalaje especial incluido
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ─── Occasions ─────────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal className="mb-4">
          <EyebrowTag>Ocasiones</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] leading-tight mt-4 mb-14 max-w-xl"
            style={{ letterSpacing: "-0.01em" }}
          >
            Cada momento merece{" "}
            <em className="italic text-[var(--color-lunar-silver)]">
              su cielo.
            </em>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {OCCASIONS.map((occasion) => (
            <ScrollReveal key={occasion.title}>
              <div className="rounded-2xl border border-white/[0.14] bg-[var(--color-observatory-navy)] overflow-hidden flex flex-col">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={occasion.image}
                    alt={occasion.imageAlt}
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
                    {occasion.title}
                  </h3>
                  <p className="text-sm text-[var(--color-lunar-silver)] leading-relaxed">
                    {occasion.desc}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─── Gift card ─────────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            <EyebrowTag className="mb-6">Tarjeta regalo</EyebrowTag>
            <h2
              className="font-editorial text-3xl md:text-4xl font-light text-[var(--color-star-white)] leading-tight mt-4 mb-6"
              style={{ letterSpacing: "-0.01em" }}
            >
              ¿No sabes qué noche elegir?
            </h2>
            <p className="text-[var(--color-lunar-silver)] text-base leading-relaxed">
              También disponemos de tarjetas regalo para que sea el destinatario
              quien elija su cielo favorito. Válidas por 12 meses, en importes
              desde 149 €. Consúltanos por el formulario de contacto.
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
            Crea tu{" "}
            <em className="italic text-[var(--color-supernova-gold)]">regalo.</em>
          </h2>
          <p className="text-[var(--color-lunar-silver)] text-base mb-10 max-w-md mx-auto">
            Elige la fecha, el lugar y el acabado. Embalaje especial para regalo
            incluido sin coste adicional.
          </p>
          <Link
            href="/personaliza-tu-cielo"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] font-medium hover:bg-[#e8b85a] transition-colors duration-200"
          >
            Crear mi regalo
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
