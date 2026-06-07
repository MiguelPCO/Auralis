"use client";
import { StarMapPreview } from "@/components/configurator/StarMapPreview";
import type { CustomSkyConfig } from "@/types/configurator";

interface StepProps {
  config: CustomSkyConfig;
  onChange: (updates: Partial<CustomSkyConfig>) => void;
}

export function Step7Preview({ config }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="flex justify-center">
        <div className="w-64 h-64 rounded-full overflow-hidden">
          <StarMapPreview config={config} />
        </div>
      </div>
      <div className="space-y-2 text-center">
        <p className="font-editorial text-xl text-[var(--color-star-white)]">
          {config.cityName}
        </p>
        <p
          className="text-xs text-[var(--color-lunar-silver)]"
          style={{ fontFamily: "var(--font-mono)", letterSpacing: "0.12em", opacity: 0.6 }}
        >
          {config.date} · {config.time} · {config.size.toUpperCase()}
        </p>
      </div>
      <button
        className="w-full py-4 rounded-full bg-[var(--color-supernova-gold)] text-[var(--color-space-black)] font-medium text-sm hover:bg-[#e8b85a] transition-colors duration-200"
        onClick={() => alert("Funcionalidad disponible al conectar Shopify")}
      >
        Añadir al carrito — Personalizar pedido
      </button>
    </div>
  );
}
