// app/colecciones/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import type { ShopifyCollection } from "@/lib/shopify/types";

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
          <p className="text-[var(--color-lunar-silver)] text-sm" style={{ fontFamily: "var(--font-mono)", opacity: 0.5 }}>
            {process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
              ? "No hay colecciones disponibles."
              : "Conecta Shopify para ver colecciones."}
          </p>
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
