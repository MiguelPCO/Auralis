// components/ui/ProductCard.tsx
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/cn";

interface ProductCardProps {
  handle: string;
  title: string;
  collection: string;
  priceFrom: string;
  currency: string;
  sizes?: string[];
  tags?: string[];
  imageOn: string;
  imageOff?: string;
  className?: string;
}

export function ProductCard({
  handle,
  title,
  collection,
  priceFrom,
  currency,
  sizes = [],
  tags = [],
  imageOn,
  imageOff,
  className,
}: ProductCardProps) {
  return (
    <Link
      href={`/productos/${handle}`}
      className={cn("group block", className)}
    >
      {/* Double-bezel image card */}
      <div className="card-shell mb-4">
        <div className="card-inner aspect-[3/4] relative overflow-hidden">
          {/* ON image — visible by default, fades out on hover */}
          <Image
            src={imageOn}
            alt={`${title} encendido`}
            fill
            className="object-cover transition-opacity duration-700 group-hover:opacity-0"
            style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* OFF image — hidden by default, appears on hover */}
          {imageOff && (
            <Image
              src={imageOff}
              alt={`${title} apagado`}
              fill
              className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
          {/* Tag badge */}
          {tags.length > 0 && (
            <div className="absolute top-3 left-3 z-10">
              <span
                className="inline-flex items-center rounded-full px-2.5 py-1 text-[9px] uppercase tracking-[0.15em] bg-[rgba(216,168,79,0.15)] text-[var(--color-supernova-gold)] border border-[rgba(216,168,79,0.2)]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {tags[0]}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Metadata — below card, gallery-style */}
      <div className="px-1">
        <p
          className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-lunar-silver)] mb-1"
          style={{ fontFamily: "var(--font-mono)", opacity: 0.6 }}
        >
          {collection}
        </p>
        <h3 className="font-editorial text-xl font-light text-[var(--color-star-white)] mb-2 group-hover:text-[var(--color-supernova-gold)] transition-colors duration-300">
          {title}
        </h3>
        <div className="flex items-center justify-between">
          <p className="text-sm text-[var(--color-lunar-silver)]">
            Desde{" "}
            <span className="text-[var(--color-star-white)] font-medium">
              {priceFrom} {currency}
            </span>
          </p>
          {sizes.length > 0 && (
            <p
              className="text-[10px] text-[var(--color-lunar-silver)] opacity-50"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {sizes.join(" · ")}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
