// app/arte-mural-luminoso-[city]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const CITIES: Record<
  string,
  { name: string; region: string; description: string }
> = {
  madrid: {
    name: "Madrid",
    region: "Comunidad de Madrid",
    description:
      "En Madrid, donde el arte forma parte del ADN de la ciudad, los cuadros retroiluminados AURALIS encuentran su hogar natural: galerías, apartamentos de diseño, lofts en Malasaña o salones en La Moraleja.",
  },
  barcelona: {
    name: "Barcelona",
    region: "Cataluña",
    description:
      "Barcelona combina arquitectura modernista y diseño contemporáneo. Los cuadros AURALIS encajan con la estética de los pisos del Eixample, las villas de Pedralbes y los espacios contract de la ciudad.",
  },
  valencia: {
    name: "Valencia",
    region: "Comunitat Valenciana",
    description:
      "La luz mediterránea de Valencia es el contexto perfecto para el arte retroiluminado. En una ciudad de arquitectura blanca y espacios abiertos, la calidez de los paneles AURALIS añade profundidad y carácter.",
  },
  sevilla: {
    name: "Sevilla",
    region: "Andalucía",
    description:
      "El arte siempre ha formado parte de la identidad de Sevilla. Los cuadros AURALIS traen una dimensión contemporánea a los patios andaluces, las casas palaciegas restauradas y los apartamentos del casco histórico.",
  },
  bilbao: {
    name: "Bilbao",
    region: "País Vasco",
    description:
      "Bilbao, la ciudad que se reinventó gracias al arte y el diseño, es el escenario ideal para AURALIS. Desde los pisos modernistas del Ensanche hasta los espacios industriales reconvertidos de la Ría.",
  },
  malaga: {
    name: "Málaga",
    region: "Andalucía",
    description:
      "Málaga ha emergido como uno de los centros culturales más dinámicos de España. Los cuadros AURALIS se integran con naturalidad en los estudios del Soho, los apartamentos de lujo y las villas de la Costa del Sol.",
  },
};

const BENEFITS = [
  "Mapas estelares personalizados",
  "Fabricación artesanal en Europa",
  "Envío a domicilio en 10-15 días hábiles",
];

export function generateStaticParams() {
  return Object.keys(CITIES).map((city) => ({ city }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const cityData = CITIES[city];

  if (!cityData) {
    return {};
  }

  return {
    title: `Arte mural luminoso en ${cityData.name} — AURALIS`,
    description: `Cuadros retroiluminados personalizados en ${cityData.name}. Mapas estelares y arte mural con luz LED integrada. Envío a domicilio.`,
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const cityData = CITIES[city];

  if (!cityData) {
    notFound();
  }

  return (
    <div style={{ minHeight: "100dvh" }}>
      {/* ─── Hero ──────────────────────────────────────────── */}
      <section className="pt-28 pb-20 max-w-7xl mx-auto px-6">
        <ScrollReveal className="mb-4">
          <EyebrowTag accent>{cityData.region}</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1
            className="font-editorial text-5xl md:text-7xl font-light text-[var(--color-star-white)] leading-tight mt-4 max-w-3xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            Arte mural luminoso en{" "}
            <em className="italic text-[var(--color-supernova-gold)]">
              {cityData.name}
            </em>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-[var(--color-lunar-silver)] text-lg mt-6 max-w-2xl leading-relaxed">
            {cityData.description}
          </p>
        </ScrollReveal>
      </section>

      {/* ─── Benefits ──────────────────────────────────────── */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 border-t border-[var(--color-border)]">
        <ScrollReveal className="mb-4">
          <EyebrowTag>Beneficios AURALIS</EyebrowTag>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h2
            className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] leading-tight mt-4 mb-14 max-w-2xl"
            style={{ letterSpacing: "-0.01em" }}
          >
            Por qué elegir{" "}
            <em className="italic text-[var(--color-supernova-gold)]">
              AURALIS
            </em>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, idx) => (
            <ScrollReveal key={benefit} delay={0.1 * (idx + 1)}>
              <div className="flex flex-col gap-4 p-8 rounded-lg border border-[var(--color-border)] bg-[var(--color-space-black)]">
                <div className="w-12 h-12 rounded-full bg-[var(--color-supernova-gold)] flex items-center justify-center text-[var(--color-space-black)] font-bold text-lg">
                  {idx + 1}
                </div>
                <p className="text-[var(--color-star-white)] text-lg font-medium leading-relaxed">
                  {benefit}
                </p>
              </div>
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
            <em className="italic text-[var(--color-supernova-gold)]">
              cuadro personalizado.
            </em>
          </h2>
          <p className="text-[var(--color-lunar-silver)] text-base mb-10 max-w-md mx-auto">
            Diseña un mapa estelar único con la fecha y lugar que más importan.
            Tu historia, convertida en luz.
          </p>
          <Link
            href="/personaliza-tu-cielo"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] font-medium hover:bg-[#e8b85a] transition-colors duration-200"
          >
            Crea tu cuadro personalizado
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
