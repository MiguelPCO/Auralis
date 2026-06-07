"use client";
import type { CustomSkyConfig, StarMapStyle } from "@/types/configurator";
import { cn } from "@/lib/cn";

interface StepProps {
  config: CustomSkyConfig;
  onChange: (updates: Partial<CustomSkyConfig>) => void;
}

const STYLES: { id: StarMapStyle; label: string; desc: string }[] = [
  { id: "minimal", label: "Minimal", desc: "Oscuro, limpio, sólo estrellas" },
  { id: "deep", label: "Deep Space", desc: "Colores fríos, cuadrícula cian" },
  { id: "lunar", label: "Lunar", desc: "Tonos marfil, atmósfera lunar" },
  { id: "constellation", label: "Constellation", desc: "Dorado, nombres de estrellas" },
];

export function Step3Style({ config, onChange }: StepProps) {
  return (
    <div className="space-y-3">
      {STYLES.map((s) => (
        <button
          key={s.id}
          onClick={() => onChange({ style: s.id })}
          className={cn(
            "w-full text-left px-4 py-3 rounded-xl border transition-all duration-200",
            config.style === s.id
              ? "border-[var(--color-supernova-gold)] bg-[rgba(216,168,79,0.08)]"
              : "border-[var(--color-border)] hover:border-[var(--color-lunar-silver)]"
          )}
        >
          <p
            className={cn(
              "text-sm font-medium",
              config.style === s.id
                ? "text-[var(--color-supernova-gold)]"
                : "text-[var(--color-star-white)]"
            )}
          >
            {s.label}
          </p>
          <p className="text-xs text-[var(--color-lunar-silver)] mt-0.5" style={{ opacity: 0.6 }}>
            {s.desc}
          </p>
        </button>
      ))}
    </div>
  );
}
