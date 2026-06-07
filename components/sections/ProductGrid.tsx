// components/sections/ProductGrid.tsx
import { ProductCard } from "@/components/ui/ProductCard";
import type { ShopifyProduct } from "@/lib/shopify/types";

interface ProductGridProps {
  products: ShopifyProduct[];
  emptyMessage?: string;
}

function productToCardProps(product: ShopifyProduct) {
  const images = product.images.edges.map((e) => e.node);
  return {
    handle: product.handle,
    title: product.title,
    collection: product.tags.find((t) => t.startsWith("collection:"))?.replace("collection:", "") ?? "",
    priceFrom: parseFloat(product.priceRange.minVariantPrice.amount).toFixed(0),
    currency: product.priceRange.minVariantPrice.currencyCode,
    tags: product.tags.filter((t) => !t.startsWith("collection:")),
    imageOn: images[0]?.url ?? "/images/placeholder-on.jpg",
    imageOff: images[1]?.url,
  };
}

export function ProductGrid({ products, emptyMessage = "No hay productos disponibles." }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="py-32 text-center">
        <p className="text-[var(--color-lunar-silver)] text-sm" style={{ fontFamily: "var(--font-mono)", opacity: 0.5 }}>
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} {...productToCardProps(product)} />
      ))}
    </div>
  );
}
