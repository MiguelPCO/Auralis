// app/productos/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { EyebrowTag } from "@/components/ui/EyebrowTag";
import type { ShopifyProduct } from "@/lib/shopify/types";

export const revalidate = 60;

async function getProduct(handle: string): Promise<ShopifyProduct | null> {
  if (!process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN) {
    return null;
  }
  try {
    const { shopifyFetch } = await import("@/lib/shopify/client");
    const { GET_PRODUCT_QUERY } = await import("@/lib/shopify/queries");
    const res = await shopifyFetch<{ product: ShopifyProduct | null }>({
      query: GET_PRODUCT_QUERY,
      variables: { handle },
      tags: [`product-${handle}`],
    });
    return res.data.product;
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
  const product = await getProduct(slug);
  return {
    title: product ? product.title : "Producto",
    description: product?.description ?? "Arte mural luminoso AURALIS.",
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN) {
    return (
      <div style={{ minHeight: "100dvh" }} className="flex items-center justify-center">
        <p
          className="text-[var(--color-lunar-silver)] text-sm"
          style={{ fontFamily: "var(--font-mono)", opacity: 0.5 }}
        >
          Conecta Shopify para ver este producto.
        </p>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  const images = product.images.edges.map((e) => e.node);
  const variants = product.variants.edges.map((e) => e.node);
  const primaryImage = images[0];
  const minPrice = parseFloat(product.priceRange.minVariantPrice.amount).toFixed(0);
  const currency = product.priceRange.minVariantPrice.currencyCode;

  return (
    <div style={{ minHeight: "100dvh" }}>
      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Gallery */}
          <div className="space-y-4">
            {primaryImage && (
              <div className="card-shell">
                <div className="card-inner aspect-[3/4] relative">
                  <Image
                    src={primaryImage.url}
                    alt={primaryImage.altText ?? product.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </div>
              </div>
            )}
            {images.slice(1, 4).length > 0 && (
              <div className="grid grid-cols-3 gap-3">
                {images.slice(1, 4).map((img, i) => (
                  <div key={i} className="card-shell">
                    <div className="card-inner aspect-square relative">
                      <Image
                        src={img.url}
                        alt={img.altText ?? `${product.title} ${i + 2}`}
                        fill
                        className="object-cover"
                        sizes="20vw"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div className="lg:pt-4">
            {product.tags.length > 0 && (
              <div className="mb-4">
                <EyebrowTag>{product.tags[0]}</EyebrowTag>
              </div>
            )}

            <h1
              className="font-editorial text-4xl md:text-5xl font-light text-[var(--color-star-white)] mb-4"
              style={{ letterSpacing: "-0.01em" }}
            >
              {product.title}
            </h1>

            <p className="text-2xl text-[var(--color-star-white)] font-light mb-8">
              Desde{" "}
              <span className="text-[var(--color-supernova-gold)]">
                {minPrice} {currency}
              </span>
            </p>

            {product.description && (
              <p className="text-[var(--color-lunar-silver)] text-base leading-relaxed mb-8 max-w-lg">
                {product.description}
              </p>
            )}

            {/* Variants summary */}
            {variants.length > 0 && (
              <div className="mb-8">
                <p
                  className="text-xs uppercase tracking-[0.15em] text-[var(--color-lunar-silver)] mb-3"
                  style={{ fontFamily: "var(--font-mono)", opacity: 0.7 }}
                >
                  Opciones disponibles
                </p>
                <div className="flex flex-wrap gap-2">
                  {variants.slice(0, 6).map((v) => (
                    <span
                      key={v.id}
                      className="px-3 py-1.5 rounded-full border border-[var(--color-border)] text-xs text-[var(--color-lunar-silver)]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {v.title}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <button
              className="w-full md:w-auto px-10 py-4 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] font-medium text-sm hover:bg-[#e8b85a] transition-colors duration-200"
              style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
            >
              Añadir al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
