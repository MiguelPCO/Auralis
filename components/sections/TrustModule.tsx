// components/sections/TrustModule.tsx
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { fadeInUp } from "@/lib/animations";

const TRUST_ITEMS = [
  { label: "Fabricado bajo pedido", sub: "Cada pieza, única" },
  { label: "Garantía 2–3 años", sub: "LED + electrónica certificada" },
  { label: "Envío protegido", sub: "Embalaje rígido con seguro" },
  { label: "Certificado de autenticidad", sub: "Numerado y firmado" },
  { label: "Fuente de alimentación CE", sub: "24V DC certificado UE" },
  { label: "Instalación incluida", sub: "Guía + plantilla + accesorios" },
];

export function TrustModule() {
  return (
    <section className="py-32 border-t border-[var(--color-border)]">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <EyebrowTag className="mb-4">Confianza</EyebrowTag>
          <h2
            className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] mt-4"
            style={{ letterSpacing: "-0.01em" }}
          >
            Arte con garantías.
          </h2>
        </ScrollReveal>

        <StaggerContainer
          staggerChildren={0.06}
          className="grid grid-cols-2 md:grid-cols-3 gap-px bg-[var(--color-border)]"
        >
          {TRUST_ITEMS.map((item) => (
            <ScrollReveal
              key={item.label}
              variants={fadeInUp}
              className="bg-[var(--color-space-black)] p-6 md:p-8"
            >
              <p className="text-sm font-medium text-[var(--color-star-white)] mb-1">
                {item.label}
              </p>
              <p
                className="text-xs text-[var(--color-lunar-silver)]"
                style={{ opacity: 0.6 }}
              >
                {item.sub}
              </p>
            </ScrollReveal>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
