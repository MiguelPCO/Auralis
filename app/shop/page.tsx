// app/shop/page.tsx
import type { Metadata } from "next";
import { ProductGrid } from "@/components/sections/ProductGrid";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import type { ShopifyProduct } from "@/lib/shopify/types";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Tienda — Todos los cuadros luminosos",
  description:
    "Explora toda la colección AURALIS. Cuadros físicos retroiluminados para cada espacio.",
};

async function getProducts(): Promise<ShopifyProduct[]> {
  if (!process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN) {
    return [];
  }
  try {
    const { shopifyFetch } = await import("@/lib/shopify/client");
    const { GET_PRODUCTS_QUERY } = await import("@/lib/shopify/queries");
    const res = await shopifyFetch<{
      products: { edges: { node: ShopifyProduct }[] };
    }>({
      query: GET_PRODUCTS_QUERY,
      variables: { first: 24 },
      tags: ["products"],
    });
    return res.data.products.edges.map((e) => e.node);
  } catch {
    return [];
  }
}

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <div style={{ minHeight: "100dvh" }}>
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="mb-12">
          <EyebrowTag className="mb-4">Tienda</EyebrowTag>
          <h1
            className="font-editorial text-5xl md:text-6xl font-light text-[var(--color-star-white)] mt-4"
            style={{ letterSpacing: "-0.01em" }}
          >
            Todos los cuadros.
          </h1>
        </div>
        <ProductGrid
          products={products}
          emptyMessage={
            process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
              ? "No hay productos disponibles."
              : "Tienda no configurada — conecta Shopify para ver productos."
          }
        />
      </div>
    </div>
  );
}
