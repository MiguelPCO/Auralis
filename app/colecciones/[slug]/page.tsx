// app/colecciones/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ProductGrid } from "@/components/sections/ProductGrid";
import type { ShopifyCollection } from "@/lib/shopify/types";
import { COLLECTIONS } from "@/lib/images";

export const revalidate = 60;

const COLLECTION_DATA = {
  "deep-space": {
    name: "Deep Space",
    tagline: "Donde el universo no tiene fondo.",
    desc: "Una inmersión en el cosmos más lejano. Nebulosas en colapso, galaxias espirales y campos de estrellas captados por telescopios de última generación. Cada pieza Deep Space es un fragmento de cosmos que transforma la pared en una ventana al infinito.",
    palette: "Azules profundos, violetas cósmicos y destellos de gas ionizado.",
    mood: ["Expansivo", "Misterioso", "Hipnótico", "Profundo"],
    spaces: "Salones, estudios, dormitorios oscuros",
    sizes: "60×90 · 90×120 · 120×160 cm",
    pieces: 10,
    accent: "#4fc3f7",
  },
  "lunar": {
    name: "Lunar",
    tagline: "La superficie más fotografiada del sistema solar.",
    desc: "Cráteres, mares de basalto y la textura perfecta de la luna vista desde cerca. La colección Lunar captura la belleza geológica del satélite en toda su escala: desde vistas panorámicas hasta detalles macroscópicos de su superficie.",
    palette: "Grises plateados, blancos lunares y sombras profundas.",
    mood: ["Sereno", "Mineral", "Atemporal", "Contemplativo"],
    spaces: "Dormitorios, baños de diseño, recibidores",
    sizes: "50×70 · 70×100 · 100×140 cm",
    pieces: 10,
    accent: "#cfd8dc",
  },
  "constellation": {
    name: "Constellation",
    tagline: "El cielo ordenado por quienes miraron antes que tú.",
    desc: "Mapas estelares de precisión astronómica que unen la tradición cartográfica con la estética contemporánea. Cada constelación trazada a mano sobre fondos de cosmos profundo: Orión, Casiopea, la Cruz del Sur y las 88 figuras que los navegantes usaron durante siglos.",
    palette: "Fondos negros absolutos, líneas doradas y estrellas en blanco frío.",
    mood: ["Científico", "Poético", "Cartográfico", "Narrativo"],
    spaces: "Bibliotecas, estudios, pasillos largos",
    sizes: "60×90 · 90×120 · 120×80 cm (apaisado)",
    pieces: 10,
    accent: "#ffd54f",
  },
  "ocean-light": {
    name: "Ocean Light",
    tagline: "Luz que nace en la oscuridad absoluta.",
    desc: "El océano profundo genera su propia luz. La bioluminiscencia de medusas, dinoflagelados y peces de aguas abisales convertida en arte mural retroiluminado. Ocean Light es la colección más etérea de AURALIS: la luz de las criaturas que nunca han visto el sol.",
    palette: "Cianes eléctricos, índigos profundos y destellos bioluminiscentes.",
    mood: ["Etéreo", "Fluido", "Bioluminiscente", "Hipnótico"],
    spaces: "Salones, spas, zonas de descanso, zonas infantiles",
    sizes: "60×90 · 90×120 · 120×160 cm",
    pieces: 10,
    accent: "#26c6da",
  },
  "forest-glow": {
    name: "Forest Glow",
    tagline: "La luz que se filtra entre las ramas.",
    desc: "Bosques boreales y tropicales capturados al amanecer y al anochecer, cuando la luz se convierte en protagonista. Luciérnagas en verano, rayos entre hayas centenarias y el resplandor dorado de un bosque en otoño. Forest Glow es la colección más cálida de AURALIS.",
    palette: "Verdes profundos, ámbar dorado y luz orgánica filtrada.",
    mood: ["Cálido", "Orgánico", "Vivo", "Reconfortante"],
    spaces: "Salones familiares, comedores, dormitorios infantiles",
    sizes: "50×70 · 70×100 · 100×140 cm",
    pieces: 10,
    accent: "#aed581",
  },
  "earth-at-night": {
    name: "Earth at Night",
    tagline: "La civilización vista desde fuera.",
    desc: "Las imágenes nocturnas de la Tierra desde la ISS revelan algo inesperado: la belleza de la actividad humana. Redes de ciudades, puertos iluminados, carreteras que dibujan arterias de luz. Earth at Night es la única colección que pone al ser humano en el centro del cosmos.",
    palette: "Negro espacial, luces ámbar de sodio y destellos de metrópolis.",
    mood: ["Urbano", "Global", "Poderoso", "Perspectiva"],
    spaces: "Oficinas, estudios, salas de reunión, lobbies",
    sizes: "90×60 · 120×80 · 160×100 cm (apaisado)",
    pieces: 10,
    accent: "#ffb300",
  },
  "observatory": {
    name: "Observatory Series",
    tagline: "Arte astronómico de precisión máxima.",
    desc: "Colaboración con observatorios europeos y archivos de la NASA para crear obras de una definición sin precedentes. Planetas con sus sistemas de lunas, nubes de Magallanes y el horizonte de eventos de un agujero negro. Observatory Series es la colección más técnica y editorial de AURALIS.",
    palette: "Paleta astronómica calibrada: los colores reales de los objetos celestes.",
    mood: ["Editorial", "Preciso", "Científico", "Imponente"],
    spaces: "Estudios, despachos profesionales, salas de conferencias",
    sizes: "60×90 · 90×120 · 120×160 cm",
    pieces: 10,
    accent: "#b0bec5",
  },
  "custom-sky": {
    name: "Custom Sky",
    tagline: "Tu historia, convertida en luz.",
    desc: "No es una colección: es un servicio. Elige una fecha y un lugar, y AURALIS genera el mapa estelar exacto de ese momento. El cielo de tu boda, del nacimiento de tu hijo, de la noche que cambió tu vida. Cada Custom Sky es único e irrepetible porque no hay otra noche igual.",
    palette: "Personalizable: fondo oscuro o claro, líneas doradas, plata o blanco.",
    mood: ["Personal", "Emocional", "Único", "Atemporal"],
    spaces: "Cualquier espacio donde vivan recuerdos importantes",
    sizes: "50×70 · 60×90 · 90×120 cm",
    pieces: 10,
    accent: "#ce93d8",
  },
} as const;

type CollectionSlug = keyof typeof COLLECTION_DATA;

async function getCollection(handle: string): Promise<ShopifyCollection | null> {
  if (!process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN) {
    return null;
  }
  try {
    const { shopifyFetch } = await import("@/lib/shopify/client");
    const { GET_COLLECTION_QUERY } = await import("@/lib/shopify/queries");
    const res = await shopifyFetch<{ collection: ShopifyCollection | null }>({
      query: GET_COLLECTION_QUERY,
      variables: { handle, first: 24 },
      tags: [`collection-${handle}`],
    });
    return res.data.collection;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (collection) {
    return {
      title: `${collection.title} — Colección AURALIS`,
      description: collection.description ?? "Colección de cuadros luminosos AURALIS.",
    };
  }
  const data = COLLECTION_DATA[slug as CollectionSlug];
  if (!data) return { title: "Colección" };
  return {
    title: `${data.name} — Colección AURALIS`,
    description: data.desc,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Try Shopify first; fall back to local images if unavailable or not configured
  const collection = await getCollection(slug);

  // ── Shopify path (real data available) ──────────────────────────────
  if (collection) {
    const products = collection.products.edges.map((e) => e.node);
    return (
      <div style={{ minHeight: "100dvh" }}>
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
          <div className="mb-12">
            <EyebrowTag className="mb-4">Colección</EyebrowTag>
            <h1
              className="font-editorial text-5xl md:text-6xl font-light text-[var(--color-star-white)] mt-4"
              style={{ letterSpacing: "-0.01em" }}
            >
              {collection.title}
            </h1>
            {collection.description && (
              <p className="text-[var(--color-lunar-silver)] text-base mt-4 max-w-xl">
                {collection.description}
              </p>
            )}
          </div>
          <ProductGrid products={products} />
        </div>
      </div>
    );
  }

  // ── Local image fallback (Shopify not configured or failed) ─────────
  if (!(slug in COLLECTION_DATA)) notFound();
  const data = COLLECTION_DATA[slug as CollectionSlug];
  const col = COLLECTIONS[slug as keyof typeof COLLECTIONS];

    return (
      <div style={{ minHeight: "100dvh" }}>
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
          {/* Back link */}
          <Link
            href="/colecciones"
            className="inline-flex items-center gap-1.5 text-xs text-[var(--color-lunar-silver)] hover:text-[var(--color-star-white)] transition-colors mb-12 opacity-60 hover:opacity-100"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            ← Todas las colecciones
          </Link>

          {/* Hero banner */}
          <div className="relative w-full rounded-2xl overflow-hidden mb-12 aspect-[21/9]">
            <Image
              src={col.hero}
              alt={`${data.name} — AURALIS`}
              fill
              priority
              className="object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-space-black)] via-black/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-8 left-8">
              <p
                className="text-xs uppercase tracking-[0.2em] opacity-60 mb-2"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
              >
                Colección
              </p>
              <h1
                className="font-editorial text-4xl md:text-6xl font-light text-[var(--color-star-white)]"
                style={{ letterSpacing: "-0.01em" }}
              >
                {data.name}
              </h1>
            </div>
          </div>

          {/* Description + specs */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
            {/* Description */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <EyebrowTag className="mb-6">Sobre la colección</EyebrowTag>
                <p
                  className="font-editorial text-2xl md:text-3xl font-light text-[var(--color-star-white)] leading-snug mb-6 italic"
                  style={{ letterSpacing: "-0.01em" }}
                >
                  &ldquo;{data.tagline}&rdquo;
                </p>
                <p className="text-[var(--color-lunar-silver)] text-base leading-relaxed max-w-2xl">
                  {data.desc}
                </p>
              </ScrollReveal>
            </div>

            {/* Specs card */}
            <ScrollReveal delay={0.15}>
              <div
                className="rounded-2xl border border-white/[0.14] p-6 flex flex-col gap-5"
                style={{ background: "var(--color-observatory-navy)" }}
              >
                {/* Palette */}
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.2em] mb-2 opacity-50"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
                  >
                    Paleta
                  </p>
                  <p className="text-sm text-[var(--color-lunar-silver)]">{data.palette}</p>
                </div>
                <div className="border-t border-white/[0.08]" />

                {/* Mood tags */}
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.2em] mb-3 opacity-50"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
                  >
                    Atmósfera
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {data.mood.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs border border-white/[0.14] text-[var(--color-lunar-silver)]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="border-t border-white/[0.08]" />

                {/* Spaces */}
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.2em] mb-2 opacity-50"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
                  >
                    Espacios ideales
                  </p>
                  <p className="text-sm text-[var(--color-lunar-silver)]">{data.spaces}</p>
                </div>
                <div className="border-t border-white/[0.08]" />

                {/* Sizes */}
                <div>
                  <p
                    className="text-[10px] uppercase tracking-[0.2em] mb-2 opacity-50"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
                  >
                    Formatos
                  </p>
                  <p
                    className="text-sm text-[var(--color-star-white)]"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {data.sizes}
                  </p>
                </div>
                <div className="border-t border-white/[0.08]" />

                {/* Piece count */}
                <div className="flex items-center justify-between">
                  <p
                    className="text-[10px] uppercase tracking-[0.2em] opacity-50"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-lunar-silver)" }}
                  >
                    Obras en colección
                  </p>
                  <p
                    className="text-2xl font-light"
                    style={{ fontFamily: "var(--font-mono)", color: data.accent }}
                  >
                    {data.pieces}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Gallery */}
          <EyebrowTag className="mb-8">Galería completa</EyebrowTag>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {col.all.map((src, i) => (
              <ScrollReveal key={src}>
                <div className="card-shell group">
                  <div className="card-inner aspect-[4/3] relative overflow-hidden bg-[#080d1a]">
                    <Image
                      src={src}
                      alt={`${data.name} — obra ${String(i + 1).padStart(2, "0")}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
                      sizes="(max-width:768px) 50vw, (max-width:1024px) 33vw, 25vw"
                    />
                    {/* Hover overlay with piece number */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end p-3 pointer-events-none">
                      <span
                        className="text-[10px] opacity-0 group-hover:opacity-60 transition-opacity duration-300 text-[var(--color-star-white)]"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {String(i + 1).padStart(2, "0")} / {String(data.pieces).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-24 py-16 border-t border-[var(--color-border)] text-center">
            <EyebrowTag className="mb-6">Tu pieza</EyebrowTag>
            <h2
              className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] mb-4 leading-tight"
              style={{ letterSpacing: "-0.01em" }}
            >
              ¿Te quedas con{" "}
              <em className="italic" style={{ color: data.accent }}>
                {data.name}
              </em>
              ?
            </h2>
            <p className="text-[var(--color-lunar-silver)] text-base mb-10 max-w-md mx-auto leading-relaxed">
              Configura tu cuadro: elige el tamaño, la temperatura de luz y el
              acabado del marco. Fabricado a mano en 5–8 días hábiles.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/personaliza-tu-cielo"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] font-medium hover:bg-[#e8b85a] transition-colors duration-200"
              >
                Personaliza tu pieza
              </Link>
              <Link
                href="/colecciones"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[var(--color-border)] text-[var(--color-star-white)] text-sm hover:border-white/40 transition-colors duration-200"
              >
                Ver otras colecciones
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
}
