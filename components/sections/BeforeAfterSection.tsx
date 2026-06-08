// components/sections/BeforeAfterSection.tsx
import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { BRAND } from "@/lib/images";

export function BeforeAfterSection() {
  return (
    <section className="py-32 bg-[var(--color-observatory-navy)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <ScrollReveal className="mb-4">
            <EyebrowTag>Dos estados</EyebrowTag>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="font-editorial text-5xl md:text-6xl font-light text-[var(--color-star-white)] leading-tight"
              style={{ letterSpacing: "-0.01em" }}
            >
              Una misma obra.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="text-[var(--color-lunar-silver)] mt-4 text-base max-w-md mx-auto">
              De día, una pieza mural elegante. De noche, una fuente de luz emocional.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2} className="max-w-3xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)]">
            <Image
              src={BRAND.arteDespiertaLuz}
              alt="Pieza AURALIS apagada vs encendida — comparativa OFF/ON"
              width={1200}
              height={800}
              className="w-full h-auto object-cover"
              sizes="(max-width:768px) 100vw, 896px"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
