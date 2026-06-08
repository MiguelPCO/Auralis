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

const PLACEHOLDER_PRODUCTS = [
  { name: "Andromeda Drift", collection: "Deep Space", price: "349", rgb: "103,199,212", accent: "#67c7d4" },
  { name: "Mare Imbrium", collection: "Lunar", price: "299", rgb: "185,189,198", accent: "#b9bdc6" },
  { name: "Orión Sur", collection: "Constellation", price: "329", rgb: "216,168,79", accent: "#d8a84f" },
  { name: "Biolux I", collection: "Ocean Light", price: "319", rgb: "103,199,212", accent: "#67c7d4" },
  { name: "Noche de Reyes", collection: "Custom Sky", price: "399", rgb: "166,77,120", accent: "#a64d78" },
  { name: "Perseid Storm", collection: "Deep Space", price: "379", rgb: "103,199,212", accent: "#67c7d4" },
];

export function ProductGrid({ products, emptyMessage = "No hay productos disponibles." }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {PLACEHOLDER_PRODUCTS.map((p) => (
            <div key={p.name} className="card-shell">
              <div
                className="card-inner relative aspect-[3/4] flex flex-col justify-end p-6"
                style={{
                  background: `radial-gradient(ellipse 75% 75% at 65% 30%, rgba(${p.rgb},0.2) 0%, #080d1a 55%), linear-gradient(160deg, #090e1e 0%, #050608 100%)`,
                }}
              >
                <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse 50% 45% at 70% 25%, ${p.accent} 0%, transparent 55%)`, opacity: 0.32 }} />
                <div className="absolute inset-0 overflow-hidden">
                  {[...Array(16)].map((_, j) => (
                    <div key={j} className="absolute rounded-full bg-[var(--color-star-white)]" style={{ width: j%5===0?"2px":"1px", height: j%5===0?"2px":"1px", left:`${((j*17+11)%88)+6}%`, top:`${((j*23+7)%65)+5}%`, opacity: 0.2+(j%4)*0.1 }} />
                  ))}
                </div>
                <div className="absolute top-4 right-4">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[var(--color-lunar-silver)] opacity-40" style={{ fontFamily: "var(--font-mono)" }}>Próximamente</span>
                </div>
                <div className="relative z-10">
                  <p className="text-[9px] uppercase tracking-[0.2em] opacity-50 mb-1" style={{ fontFamily: "var(--font-mono)", color: p.accent }}>{p.collection}</p>
                  <h3 className="font-editorial text-xl font-medium text-[var(--color-star-white)] mb-2">{p.name}</h3>
                  <p className="text-sm text-[var(--color-lunar-silver)] opacity-60" style={{ fontFamily: "var(--font-mono)" }}>Desde {p.price} €</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-10 text-xs text-[var(--color-lunar-silver)] opacity-30" style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.2em" }}>
          TIENDA NO CONFIGURADA · CONECTA SHOPIFY PARA VER PRODUCTOS REALES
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
