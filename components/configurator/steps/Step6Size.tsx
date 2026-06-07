"use client";
import type { CustomSkyConfig, SizeType } from "@/types/configurator";
import { cn } from "@/lib/cn";

interface StepProps {
  config: CustomSkyConfig;
  onChange: (updates: Partial<CustomSkyConfig>) => void;
}

const SIZES: { id: SizeType; label: string; dims: string; desc: string }[] = [
  { id: "table", label: "Mesa", dims: "20×30 cm", desc: "Para escritorio" },
  { id: "s", label: "S", dims: "30×40 cm", desc: "Dormitorio / estudio" },
  { id: "m", label: "M", dims: "50×70 cm", desc: "Salón / comedor" },
  { id: "l", label: "L", dims: "70×100 cm", desc: "Pared protagonista" },
  { id: "xl", label: "XL", dims: "100×140 cm", desc: "Gran formato" },
];

export function Step6Size({ config, onChange }: StepProps) {
  return (
    <div className="space-y-2">
      {SIZES.map((size) => (
        <button
          key={size.id}
          onClick={() => onChange({ size: size.id })}
          className={cn(
            "w-full flex items-center justify-between px-4 py-3 rounded-xl border text-left transition-all duration-200",
            config.size === size.id
              ? "border-[var(--color-supernova-gold)] bg-[rgba(216,168,79,0.08)]"
              : "border-[var(--color-border)] hover:border-[var(--color-lunar-silver)]"
          )}
        >
          <div>
            <span
              className={cn(
                "text-sm font-medium",
                config.size === size.id
                  ? "text-[var(--color-supernova-gold)]"
                  : "text-[var(--color-star-white)]"
              )}
            >
              {size.label}
            </span>
            <span className="text-xs text-[var(--color-lunar-silver)] ml-2" style={{ opacity: 0.6 }}>
              {size.desc}
            </span>
          </div>
          <span
            className="text-xs text-[var(--color-lunar-silver)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {size.dims}
          </span>
        </button>
      ))}
    </div>
  );
}
