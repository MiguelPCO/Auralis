// app/envios/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { BRAND } from "@/lib/images";

export const metadata: Metadata = {
  title: "Envíos y devoluciones — AURALIS",
  description:
    "Información sobre plazos de envío, zonas de entrega, embalaje especializado y política de devoluciones de AURALIS.",
};

const SHIPPING_ZONES = [
  { zone: "España peninsular", time: "3–5 días laborables", cost: "Desde 12 €" },
  { zone: "Baleares", time: "5–7 días laborables", cost: "Desde 18 €" },
  { zone: "Canarias", time: "7–12 días laborables", cost: "Desde 25 €" },
  { zone: "Portugal", time: "5–7 días laborables", cost: "Desde 15 €" },
  { zone: "Europa (UE)", time: "7–10 días laborables", cost: "Desde 28 €" },
  { zone: "Europa (fuera UE)", time: "10–15 días laborables", cost: "Consultar" },
] as const;

export default function EnviosPage() {
  return (
    <div style={{ minHeight: "100dvh" }}>
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <ScrollReveal className="mb-4">
          <EyebrowTag accent>Envíos</EyebrowTag>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h1
            className="font-editorial text-5xl md:text-6xl font-light text-[var(--color-star-white)] mt-4 mb-4"
            style={{ letterSpacing: "-0.01em" }}
          >
            Tu pieza llega{" "}
            <em className="italic text-[var(--color-supernova-gold)]">protegida.</em>
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="text-[var(--color-lunar-silver)] text-base leading-relaxed max-w-xl mb-16">
            Cada cuadro AURALIS se envía en embalaje de doble caja con espuma de
            alta densidad diseñada específicamente para proteger los marcos y el
            cristal durante el transporte.
          </p>
        </ScrollReveal>

        {/* Packaging visual */}
        <ScrollReveal className="mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="card-shell">
              <div className="card-inner aspect-[4/3] relative overflow-hidden bg-[#080d1a]">
                <Image
                  src={BRAND.cajaCerrada}
                  alt="Embalaje cerrado AURALIS"
                  fill
                  className="object-cover"
                  sizes="(max-width:640px) 100vw, 50vw"
                />
              </div>
            </div>
            <div className="card-shell">
              <div className="card-inner aspect-[4/3] relative overflow-hidden bg-[#080d1a]">
                <Image
                  src={BRAND.cajaAbierta}
                  alt="Embalaje abierto AURALIS — interior protegido"
                  fill
                  className="object-cover"
                  sizes="(max-width:640px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Production time */}
        <section className="mb-16 border-t border-[var(--color-border)] pt-16">
          <ScrollReveal className="mb-8">
            <EyebrowTag>Producción</EyebrowTag>
            <h2
              className="font-editorial text-3xl font-light text-[var(--color-star-white)] mt-4"
              style={{ letterSpacing: "-0.01em" }}
            >
              Fabricamos antes de enviar.
            </h2>
            <p className="text-[var(--color-lunar-silver)] text-sm mt-3 max-w-lg leading-relaxed">
              Al ser productos fabricados bajo pedido, el plazo total incluye
              producción (5–8 días hábiles) más el tiempo de tránsito del
              transportista. Recibirás un email cuando tu pieza salga del taller
              con número de seguimiento.
            </p>
          </ScrollReveal>
        </section>

        {/* Shipping zones table */}
        <section className="mb-16 border-t border-[var(--color-border)] pt-16">
          <ScrollReveal className="mb-8">
            <EyebrowTag>Zonas y tarifas</EyebrowTag>
            <h2
              className="font-editorial text-3xl font-light text-[var(--color-star-white)] mt-4 mb-8"
              style={{ letterSpacing: "-0.01em" }}
            >
              Enviamos a toda Europa.
            </h2>
          </ScrollReveal>
          <div className="rounded-2xl border border-white/[0.14] overflow-hidden">
            <div className="grid grid-cols-3 bg-[var(--color-observatory-navy)] px-6 py-3 border-b border-white/[0.08]">
              {["Zona", "Tiempo de tránsito", "Coste de envío"].map((h) => (
                <p
                  key={h}
                  className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-lunar-silver)] opacity-50"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {h}
                </p>
              ))}
            </div>
            {SHIPPING_ZONES.map((z, i) => (
              <div
                key={z.zone}
                className={`grid grid-cols-3 px-6 py-4 ${i < SHIPPING_ZONES.length - 1 ? "border-b border-white/[0.06]" : ""}`}
              >
                <p className="text-sm text-[var(--color-star-white)]">{z.zone}</p>
                <p className="text-sm text-[var(--color-lunar-silver)]">{z.time}</p>
                <p
                  className="text-sm text-[var(--color-supernova-gold)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {z.cost}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[var(--color-lunar-silver)] opacity-50 mt-3" style={{ fontFamily: "var(--font-mono)" }}>
            * Envío gratuito en pedidos superiores a 500 € en España peninsular.
          </p>
        </section>

        {/* Returns */}
        <section className="border-t border-[var(--color-border)] pt-16">
          <ScrollReveal>
            <EyebrowTag className="mb-4">Devoluciones</EyebrowTag>
            <h2
              className="font-editorial text-3xl font-light text-[var(--color-star-white)] mt-4 mb-6"
              style={{ letterSpacing: "-0.01em" }}
            >
              Garantía de satisfacción.
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
              <div className="p-6 rounded-2xl border border-white/[0.14] bg-[var(--color-observatory-navy)]">
                <h3 className="font-editorial text-lg text-[var(--color-star-white)] mb-3">Producto estándar</h3>
                <p className="text-sm text-[var(--color-lunar-silver)] leading-relaxed">
                  14 días naturales desde la recepción para devolver un producto
                  en perfecto estado. El coste de devolución corre a cargo del
                  cliente salvo defecto de fabricación.
                </p>
              </div>
              <div className="p-6 rounded-2xl border border-white/[0.14] bg-[var(--color-observatory-navy)]">
                <h3 className="font-editorial text-lg text-[var(--color-star-white)] mb-3">Producto personalizado</h3>
                <p className="text-sm text-[var(--color-lunar-silver)] leading-relaxed">
                  Los pedidos personalizados (Custom Sky) no admiten devolución
                  salvo defecto de fabricación demostrado. Si tu pieza llega
                  dañada, contáctanos con fotos en 48 h.
                </p>
              </div>
            </div>
            <p className="text-sm text-[var(--color-lunar-silver)] mt-6">
              Para iniciar una devolución:{" "}
              <Link href="/contacto" className="text-[var(--color-supernova-gold)] hover:underline">
                contacta con nosotros
              </Link>
              .
            </p>
          </ScrollReveal>
        </section>
      </div>
    </div>
  );
}
