"use client";
import type { CustomSkyConfig } from "@/types/configurator";

interface StepProps {
  config: CustomSkyConfig;
  onChange: (updates: Partial<CustomSkyConfig>) => void;
}

export function Step4Text({ config, onChange }: StepProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="showText"
          checked={config.showText}
          onChange={(e) => onChange({ showText: e.target.checked })}
          className="w-4 h-4 accent-[var(--color-supernova-gold)]"
        />
        <label htmlFor="showText" className="text-sm text-[var(--color-star-white)]">
          Añadir texto al mapa
        </label>
      </div>
      {config.showText && (
        <>
          <div>
            <label
              className="block text-xs uppercase tracking-[0.18em] text-[var(--color-lunar-silver)] mb-2"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Línea 1 (ej: ciudad · fecha)
            </label>
            <input
              type="text"
              value={config.textLine1}
              onChange={(e) => onChange({ textLine1: e.target.value })}
              maxLength={40}
              placeholder="Madrid · 14.02.2024"
              className="w-full bg-[var(--color-graphite-matter)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-[var(--color-star-white)] text-sm placeholder:text-[var(--color-lunar-silver)] placeholder:opacity-40 focus:outline-none focus:border-[var(--color-supernova-gold)] transition-colors"
            />
          </div>
          <div>
            <label
              className="block text-xs uppercase tracking-[0.18em] text-[var(--color-lunar-silver)] mb-2"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Línea 2 (ej: coordenadas)
            </label>
            <input
              type="text"
              value={config.textLine2}
              onChange={(e) => onChange({ textLine2: e.target.value })}
              maxLength={40}
              placeholder="40.4168° N · 3.7038° O"
              className="w-full bg-[var(--color-graphite-matter)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-[var(--color-star-white)] text-sm placeholder:text-[var(--color-lunar-silver)] placeholder:opacity-40 focus:outline-none focus:border-[var(--color-supernova-gold)] transition-colors"
            />
          </div>
        </>
      )}
    </div>
  );
}
