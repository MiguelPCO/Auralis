// app/colecciones/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import type { ShopifyCollection } from "@/lib/shopify/types";
import { COLLECTIONS, BRAND } from "@/lib/images";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Colecciones — Universos de luz",
  description: "Explora las colecciones AURALIS: Deep Space, Lunar, Constellation, Ocean Light y Custom Sky.",
};

async function getCollections(): Promise<Omit<ShopifyCollection, "products">[]> {
  if (!process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN) {
    return [];
  }
  try {
    const { shopifyFetch } = await import("@/lib/shopify/client");
    const { GET_COLLECTIONS_QUERY } = await import("@/lib/shopify/queries");
    const res = await shopifyFetch<{
      collections: { edges: { node: Omit<ShopifyCollection, "products"> }[] };
    }>({
      query: GET_COLLECTIONS_QUERY,
      variables: { first: 20 },
      tags: ["collections"],
    });
    return res.data.collections.edges.map((e) => e.node);
  } catch {
    return [];
  }
}

export default async function CollectionsPage() {
  const collections = await getCollections();

  return (
    <div style={{ minHeight: "100dvh" }}>
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="mb-16">
          <EyebrowTag className="mb-4">Colecciones</EyebrowTag>
          <h1
            className="font-editorial text-5xl md:text-7xl font-light text-[var(--color-star-white)] mt-4"
            style={{ letterSpacing: "-0.01em" }}
          >
            Universos de luz.
          </h1>
        </div>

        {collections.length === 0 ? (
          <>
            {/* Hero gallery image */}
            <div className="relative w-full rounded-2xl overflow-hidden mb-12 aspect-[16/9]">
              <Image
                src={BRAND.galeriaAuralis}
                alt="Galería AURALIS — ocho colecciones de arte mural luminoso"
                fill
                priority
                className="object-cover object-center"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-8">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-lunar-silver)] opacity-60" style={{ fontFamily: "var(--font-mono)" }}>
                  Ocho formas de habitar la luz.
                </p>
              </div>
            </div>

            {/* All 8 collections grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {(
                [
                  { slug: "deep-space",    name: "Deep Space",        desc: "Galaxias, nebulosas y estrellas profundas." },
                  { slug: "lunar",         name: "Lunar",             desc: "Superficies lunares, fases y eclipses." },
                  { slug: "constellation", name: "Constellation",     desc: "Mapas estelares y constelaciones." },
                  { slug: "ocean-light",   name: "Ocean Light",       desc: "Bioluminiscencia y océano profundo." },
                  { slug: "forest-glow",   name: "Forest Glow",       desc: "Bosques, luciérnagas y luz dorada." },
                  { slug: "earth-at-night",name: "Earth at Night",    desc: "Ciudades nocturnas desde el espacio." },
                  { slug: "observatory",   name: "Observatory Series",desc: "Arte astronómico de precisión." },
                  { slug: "custom-sky",    name: "Custom Sky",        desc: "El cielo de una noche importante." },
                ] as const
              ).map((col) => (
                <Link key={col.slug} href={`/colecciones/${col.slug}`} className="group block">
                  <div className="card-shell">
                    <div className="card-inner overflow-hidden bg-[#080d1a]">
                      {/* Image — natural ratio, no crop */}
                      <div className="overflow-hidden">
                        <Image
                          src={COLLECTIONS[col.slug].hero}
                          alt={col.name}
                          width={800}
                          height={600}
                          className="w-full h-auto block group-hover:scale-105 transition-transform duration-700"
                          style={{ transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
                          sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 25vw"
                        />
                      </div>
                      {/* Text below image */}
                      <div className="p-4">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-lunar-silver)] mb-1 opacity-60" style={{ fontFamily: "var(--font-mono)" }}>Colección</p>
                        <h3 className="font-editorial text-lg font-medium text-[var(--color-star-white)] mb-1">{col.name}</h3>
                        <p className="text-xs text-[var(--color-lunar-silver)] opacity-70">{col.desc}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((col) => (
              <Link
                key={col.id}
                href={`/colecciones/${col.handle}`}
                className="group block"
              >
                <div className="card-shell">
                  <div className="card-inner aspect-[4/3] relative">
                    {col.image ? (
                      <Image
                        src={col.image.url}
                        alt={col.image.altText ?? col.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-observatory-navy)] to-[var(--color-graphite-matter)]" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <h2 className="font-editorial text-2xl font-light text-[var(--color-star-white)]">
                        {col.title}
                      </h2>
                      {col.description && (
                        <p className="text-xs text-[var(--color-lunar-silver)] mt-1 line-clamp-2">
                          {col.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
