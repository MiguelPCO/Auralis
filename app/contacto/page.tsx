// app/contacto/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ContactForm } from "@/components/ui/ContactForm";
import { BRAND } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contacto — AURALIS",
  description:
    "¿Tienes preguntas sobre una pieza, un pedido o un proyecto a medida? Escríbenos y respondemos en menos de 24 h.",
};

export default function ContactoPage() {
  return (
    <div style={{ minHeight: "100dvh" }}>
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: form */}
          <div>
            <ScrollReveal className="mb-4">
              <EyebrowTag accent>Contacto</EyebrowTag>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1
                className="font-editorial text-5xl md:text-6xl font-light text-[var(--color-star-white)] mt-4 mb-4"
                style={{ letterSpacing: "-0.01em" }}
              >
                Hablemos de{" "}
                <em className="italic text-[var(--color-supernova-gold)]">tu luz.</em>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="text-[var(--color-lunar-silver)] text-base leading-relaxed mb-10 max-w-md">
                Dudas sobre colecciones, presupuestos para proyectos contract,
                pedidos personalizados o cualquier consulta. Respondemos en
                menos de 24 h en días laborables.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <ContactForm />
            </ScrollReveal>
          </div>

          {/* Right: image + info */}
          <div className="flex flex-col gap-8 lg:pt-20">
            <ScrollReveal delay={0.1}>
              <div className="card-shell">
                <div className="card-inner aspect-[4/3] relative overflow-hidden bg-[#080d1a]">
                  <Image
                    src={BRAND.salonPremium}
                    alt="AURALIS en salón premium"
                    fill
                    className="object-cover"
                    sizes="(max-width:1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="rounded-2xl border border-white/[0.14] p-6 flex flex-col gap-5 bg-[var(--color-observatory-navy)]">
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.2em] mb-1 opacity-50"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
                  >
                    Email
                  </p>
                  <p className="text-sm text-[var(--color-star-white)]">hola@auralis.studio</p>
                </div>
                <div className="border-t border-white/[0.08]" />
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.2em] mb-1 opacity-50"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
                  >
                    Tiempo de respuesta
                  </p>
                  <p className="text-sm text-[var(--color-lunar-silver)]">Menos de 24 h · Lunes a viernes</p>
                </div>
                <div className="border-t border-white/[0.08]" />
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.2em] mb-1 opacity-50"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
                  >
                    Taller
                  </p>
                  <p className="text-sm text-[var(--color-lunar-silver)]">Madrid, España · Fabricación bajo pedido</p>
                </div>
                <div className="border-t border-white/[0.08]" />
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.2em] mb-1 opacity-50"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
                  >
                    Envío
                  </p>
                  <p className="text-sm text-[var(--color-lunar-silver)]">España y toda Europa · Embalaje especializado</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
