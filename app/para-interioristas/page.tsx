// app/para-interioristas/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BRAND } from "@/lib/images";

export const metadata: Metadata = {
  title: "Para interioristas — AURALIS Trade Program",
  description:
    "Programa trade de AURALIS para interioristas, arquitectos y prescriptores. Descuentos exclusivos y muestras.",
};

const BENEFITS = [
  {
    title: "Descuentos trade",
    detail:
      "20–30% sobre tarifa pública según volumen. Condiciones fijas para proyectos en curso, sin sorpresas en cotización.",
    accent: true,
  },
  {
    title: "Kit de muestras",
    detail:
      "Recibirás físicamente fragmentos de cada acabado de marco, muestra de vidrio antirreflejos y swatches de temperatura de luz.",
    accent: false,
  },
  {
    title: "Atención dedicada",
    detail:
      "Acceso directo a nuestro equipo de proyectos. Presupuesto express en 24 h, visualizaciones en 3D bajo petición.",
    accent: false,
  },
] as const;

const PROCESS_STEPS = [
  {
    n: "01",
    title: "Solicita acceso",
    desc: "Rellena el formulario con tus datos profesionales. Revisamos cada solicitud en menos de 48 horas.",
  },
  {
    n: "02",
    title: "Recibe tu kit de muestras",
    desc: "Enviamos a tu estudio el kit físico con materiales y acabados para que puedas presentarlos a clientes.",
  },
  {
    n: "03",
    title: "Diseña con AURALIS",
    desc: "Integra nuestras piezas en tus proyectos con precios trade, plazos prioritarios y soporte técnico.",
  },
] as const;

export default function ParaInterioristasPage() {
  return (
    <div style={{ minHeight: "100dvh" }}>
      {/* ─── Hero ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-28 pb-20 max-w-7xl mx-auto px-6">
        <div className="pointer-events-none absolute -top-20 -left-32 w-[600px] h-[500px]" style={{ background: 'radial-gradient(circle at center, rgba(216,168,79,0.07) 0%, transparent 65%)' }} />
        <ScrollReveal className="mb-4">
          <EyebrowTag accent>Para interioristas</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1
            className="font-editorial text-5xl md:text-7xl font-light text-[var(--color-star-white)] leading-tight mt-4 max-w-3xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            Diseña con{" "}
            <em className="italic text-[var(--color-supernova-gold)]">luz.</em>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-[var(--color-lunar-silver)] text-lg mt-6 max-w-xl leading-relaxed">
            El programa AURALIS Trade está pensado para interioristas,
            arquitectos y prescriptores que quieren incorporar arte retroiluminado
            de alto nivel en sus proyectos.
          </p>
        </ScrollReveal>
      </section>

      {/* ─── Hero visual ───────────────────────────────────── */}
      <section className="pb-8 max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="relative w-full rounded-2xl overflow-hidden aspect-[21/9]">
            <Image
              src={BRAND.tripticoLobby}
              alt="Tríptico AURALIS instalado en lobby profesional"
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent pointer-events-none" />
          </div>
        </ScrollReveal>
      </section>

      {/* ─── Benefits ──────────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal className="mb-4">
          <EyebrowTag>Ventajas trade</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] leading-tight mt-4 mb-14 max-w-xl"
            style={{ letterSpacing: "-0.01em" }}
          >
            Condiciones exclusivas para{" "}
            <em className="italic text-[var(--color-lunar-silver)]">profesionales.</em>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BENEFITS.map((benefit) => (
            <ScrollReveal key={benefit.title}>
              <div className="h-full p-6 rounded-2xl border border-white/[0.14] bg-[var(--color-observatory-navy)] flex flex-col gap-4">
                <div
                  className="w-1 h-8 rounded-full"
                  style={{
                    backgroundColor: benefit.accent
                      ? "var(--color-supernova-gold)"
                      : "var(--color-lunar-silver)",
                    opacity: benefit.accent ? 1 : 0.4,
                  }}
                />
                <h3
                  className="font-editorial text-xl font-light"
                  style={{
                    color: benefit.accent
                      ? "var(--color-supernova-gold)"
                      : "var(--color-star-white)",
                  }}
                >
                  {benefit.title}
                </h3>
                <p className="text-sm text-[var(--color-lunar-silver)] leading-relaxed flex-1">
                  {benefit.detail}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─── B2B image grid ────────────────────────────────── */}
      <section className="py-8 max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <div className="card-shell col-span-2 md:col-span-1">
              <div className="card-inner aspect-[4/3] relative overflow-hidden bg-[#080d1a]">
                <Image src={BRAND.paginaInterioristas} alt="Programa trade AURALIS para interioristas" fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />
              </div>
            </div>
            <div className="card-shell">
              <div className="card-inner aspect-[4/3] relative overflow-hidden bg-[#080d1a]">
                <Image src={BRAND.proyectoHospitality} alt="Proyecto hospitality AURALIS" fill className="object-cover" sizes="(max-width:768px) 50vw, 33vw" />
              </div>
            </div>
            <div className="card-shell">
              <div className="card-inner aspect-[4/3] relative overflow-hidden bg-[#080d1a]">
                <Image src={BRAND.instalacionProfesional} alt="Instalación profesional AURALIS" fill className="object-cover" sizes="(max-width:768px) 50vw, 33vw" />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ─── Process ───────────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal className="mb-4">
          <EyebrowTag>Cómo unirse</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] leading-tight mt-4 mb-14 max-w-xl"
            style={{ letterSpacing: "-0.01em" }}
          >
            Tres pasos para{" "}
            <em className="italic text-[var(--color-supernova-gold)]">
              empezar.
            </em>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--color-border)]">
          {PROCESS_STEPS.map((step) => (
            <ScrollReveal key={step.n} className="bg-[var(--color-space-black)] p-8">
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
            ¿Listo para{" "}
            <em className="italic text-[var(--color-supernova-gold)]">
              colaborar?
            </em>
          </h2>
          <p className="text-[var(--color-lunar-silver)] text-base mb-10 max-w-md mx-auto">
            Solicita tu acceso al programa trade y recibe tu kit de muestras en
            menos de una semana.
          </p>
          <Link
            href="/preguntas-frecuentes"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] font-medium hover:bg-[#e8b85a] transition-colors duration-200"
          >
            Solicitar acceso trade
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
