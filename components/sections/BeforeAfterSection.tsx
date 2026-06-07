// components/sections/BeforeAfterSection.tsx
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";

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
              De día, una pieza mural elegante. De noche, una fuente de luz
              emocional.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2} className="max-w-3xl mx-auto">
          <BeforeAfterSlider
            beforeSrc="/images/placeholder-off.jpg"
            afterSrc="/images/placeholder-on.jpg"
            beforeAlt="Andromeda Drift apagado — obra mural elegante"
            afterAlt="Andromeda Drift encendido — atmósfera luminosa"
            aspectRatio="3/2"
            className="shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.3} className="text-center mt-8">
          <p
            className="text-xs text-[var(--color-lunar-silver)] opacity-50"
            style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.15em" }}
          >
            Arrastra para comparar · Andromeda Drift · Deep Space Collection
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
