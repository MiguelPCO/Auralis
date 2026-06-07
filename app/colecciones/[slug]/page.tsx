// app/colecciones/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import { ProductGrid } from "@/components/sections/ProductGrid";
import type { ShopifyCollection } from "@/lib/shopify/types";

export const revalidate = 60;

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
  return {
    title: collection ? `${collection.title} — Colección AURALIS` : "Colección",
    description: collection?.description ?? "Colección de cuadros luminosos AURALIS.",
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = await getCollection(slug);

  if (!process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN) {
    return (
      <div style={{ minHeight: "100dvh" }} className="flex items-center justify-center">
        <p className="text-[var(--color-lunar-silver)] text-sm" style={{ fontFamily: "var(--font-mono)", opacity: 0.5 }}>
          Conecta Shopify para ver esta colección.
        </p>
      </div>
    );
  }

  if (!collection) {
    notFound();
  }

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
